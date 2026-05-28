import { NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

const FREEAGENT_AUTH_URL = 'https://api.freeagent.com/v2/approve_app';

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

export async function GET() {
  try {
    const clientId = requiredEnv('FREEAGENT_CLIENT_ID');
    const redirectUri = requiredEnv('FREEAGENT_REDIRECT_URI');
    const scope = process.env.FREEAGENT_SCOPE ?? 'read';

    setIntegration('freeagent', {
      connected: false,
      detail: 'OAuth started — awaiting callback'
    });

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope
    });

    return NextResponse.redirect(`${FREEAGENT_AUTH_URL}?${params.toString()}`);
  } catch (error) {
    return NextResponse.json(
      { ok: false, step: 'freeagent-connect-init', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
