import { NextRequest, NextResponse } from 'next/server';
import { consumeOAuthState, saveConnection } from '@/lib/xero-state';

const XERO_TOKEN_URL = 'https://identity.xero.com/connect/token';
const XERO_CONNECTIONS_URL = 'https://api.xero.com/connections';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET(req: NextRequest) {
  try {
    const clientId = requiredEnv('XERO_CLIENT_ID');
    const clientSecret = requiredEnv('XERO_CLIENT_SECRET');
    const redirectUri = requiredEnv('XERO_REDIRECT_URI');

    const code = req.nextUrl.searchParams.get('code');
    const state = req.nextUrl.searchParams.get('state');
    if (!code) return NextResponse.json({ ok: false, error: 'Missing code' }, { status: 400 });
    if (!consumeOAuthState(state)) {
      return NextResponse.json({ ok: false, error: 'Invalid OAuth state' }, { status: 400 });
    }

    const tokenResp = await fetch(XERO_TOKEN_URL, {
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
        { ok: false, step: 'token-exchange', status: tokenResp.status, details: tokenJson },
        { status: 502 }
      );
    }

    const accessToken = String(tokenJson.access_token);

    const connResp = await fetch(XERO_CONNECTIONS_URL, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const connJson = (await connResp.json()) as Array<Record<string, unknown>>;

    if (!connResp.ok || !Array.isArray(connJson) || connJson.length === 0) {
      return NextResponse.json(
        { ok: false, step: 'tenant-discovery', status: connResp.status, details: connJson },
        { status: 502 }
      );
    }

    const tenant = connJson[0];
    saveConnection({
      connectedAt: new Date().toISOString(),
      tenantId: String(tenant.tenantId ?? ''),
      tenantName: String(tenant.tenantName ?? 'Unknown tenant'),
      tenantType: tenant.tenantType ? String(tenant.tenantType) : undefined,
      expiresAt: tokenJson.expires_in ? new Date(Date.now() + Number(tokenJson.expires_in) * 1000).toISOString() : undefined
    });

    const target = new URL('/dashboard?xero=connected', req.url);
    return NextResponse.redirect(target);
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        step: 'xero-connect-callback',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
