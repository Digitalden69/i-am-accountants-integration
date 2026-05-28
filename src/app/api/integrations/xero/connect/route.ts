import { NextResponse } from 'next/server';
import { createOAuthState } from '@/lib/xero-state';

const XERO_AUTH_URL = 'https://login.xero.com/identity/connect/authorize';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET() {
  try {
    const clientId = requiredEnv('XERO_CLIENT_ID');
    const redirectUri = requiredEnv('XERO_REDIRECT_URI');
    const scope = process.env.XERO_SCOPE ?? 'openid profile email accounting.transactions accounting.contacts offline_access';

    const state = createOAuthState();
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: clientId,
      redirect_uri: redirectUri,
      scope,
      state
    });

    const authUrl = `${XERO_AUTH_URL}?${params.toString()}`;
    return NextResponse.redirect(authUrl);
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        step: 'xero-connect-init',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
