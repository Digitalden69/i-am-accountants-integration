import { NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

const QB_AUTH_URL = 'https://appcenter.intuit.com/connect/oauth2';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET() {
  try {
    const clientId = requiredEnv('QBO_CLIENT_ID');
    const redirectUri = requiredEnv('QBO_REDIRECT_URI');
    const scope = process.env.QBO_SCOPE ?? 'com.intuit.quickbooks.accounting';
    const state = Math.random().toString(36).slice(2);

    setIntegration('quickbooks', {
      connected: false,
      detail: 'OAuth started — awaiting callback'
    });

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope,
      state
    });

    return NextResponse.redirect(`${QB_AUTH_URL}?${params.toString()}`);
  } catch (error) {
    return NextResponse.json(
      { ok: false, step: 'qbo-connect-init', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
