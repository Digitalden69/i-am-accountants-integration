import { NextRequest, NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

const FREEAGENT_TOKEN_URL = 'https://api.freeagent.com/v2/token_endpoint';
const FREEAGENT_ME_URL = 'https://api.freeagent.com/v2/users/me';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET(req: NextRequest) {
  try {
    const clientId = requiredEnv('FREEAGENT_CLIENT_ID');
    const clientSecret = requiredEnv('FREEAGENT_CLIENT_SECRET');
    const redirectUri = requiredEnv('FREEAGENT_REDIRECT_URI');

    const code = req.nextUrl.searchParams.get('code');
    if (!code) return NextResponse.json({ ok: false, error: 'Missing code' }, { status: 400 });

    const tokenResp = await fetch(FREEAGENT_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        code
      })
    });

    const tokenJson = (await tokenResp.json()) as Record<string, unknown>;
    if (!tokenResp.ok || !tokenJson.access_token) {
      return NextResponse.json(
        { ok: false, step: 'freeagent-token-exchange', status: tokenResp.status, details: tokenJson },
        { status: 502 }
      );
    }

    const accessToken = String(tokenJson.access_token);
    const meResp = await fetch(FREEAGENT_ME_URL, {
      headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' }
    });
    const meJson = (await meResp.json()) as Record<string, any>;

    const accountName = String(meJson?.user?.email ?? 'FreeAgent account');
    const accountId = String(meJson?.user?.url ?? 'unknown');

    setIntegration('freeagent', {
      connected: true,
      connectedAt: new Date().toISOString(),
      accountId,
      accountName,
      detail: 'Connected via OAuth2'
    });

    return NextResponse.redirect(new URL('/dashboard?freeagent=connected', req.url));
  } catch (error) {
    return NextResponse.json(
      { ok: false, step: 'freeagent-connect-callback', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
