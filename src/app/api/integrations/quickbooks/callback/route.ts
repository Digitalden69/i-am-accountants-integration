import { NextRequest, NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

const QB_TOKEN_URL = 'https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer';
const QB_COMPANY_INFO_URL = 'https://sandbox-quickbooks.api.intuit.com/v3/company/{realmId}/companyinfo/{realmId}?minorversion=75';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET(req: NextRequest) {
  try {
    const clientId = requiredEnv('QBO_CLIENT_ID');
    const clientSecret = requiredEnv('QBO_CLIENT_SECRET');
    const redirectUri = requiredEnv('QBO_REDIRECT_URI');

    const code = req.nextUrl.searchParams.get('code');
    const realmId = req.nextUrl.searchParams.get('realmId');
    if (!code || !realmId) {
      return NextResponse.json({ ok: false, error: 'Missing code/realmId' }, { status: 400 });
    }

    const tokenResp = await fetch(QB_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri
      })
    });

    const tokenJson = (await tokenResp.json()) as Record<string, unknown>;
    if (!tokenResp.ok || !tokenJson.access_token) {
      return NextResponse.json(
        { ok: false, step: 'qbo-token-exchange', status: tokenResp.status, details: tokenJson },
        { status: 502 }
      );
    }

    const accessToken = String(tokenJson.access_token);
    const infoUrl = QB_COMPANY_INFO_URL.replaceAll('{realmId}', realmId);
    const infoResp = await fetch(infoUrl, {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' }
    });

    const infoJson = (await infoResp.json()) as Record<string, any>;
    const companyName = infoJson?.CompanyInfo?.CompanyName ?? `Realm ${realmId}`;

    setIntegration('quickbooks', {
      connected: true,
      connectedAt: new Date().toISOString(),
      accountId: realmId,
      accountName: String(companyName),
      detail: 'Connected via OAuth2'
    });

    return NextResponse.redirect(new URL('/dashboard?qbo=connected', req.url));
  } catch (error) {
    return NextResponse.json(
      { ok: false, step: 'qbo-connect-callback', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
