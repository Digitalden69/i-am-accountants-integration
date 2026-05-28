import { NextResponse } from 'next/server';
import { getIntegration } from '@/lib/integration-state';
import { getConnection as getXeroConnection } from '@/lib/xero-state';

const keys = ['xero', 'quickbooks', 'freeagent', 'sage', 'iris', 'dext'] as const;

export async function GET() {
  const xero = getXeroConnection();
  const payload = keys.map((key) => {
    if (key === 'xero') {
      return {
        key,
        connected: Boolean(xero),
        accountName: xero?.tenantName,
        accountId: xero?.tenantId,
        connectedAt: xero?.connectedAt,
        detail: xero ? 'Connected via OAuth2' : 'Not connected'
      };
    }
    const s = getIntegration(key);
    return { key, ...s, detail: s.detail ?? (s.connected ? 'Connected' : 'Not connected') };
  });

  return NextResponse.json({ ok: true, integrations: payload });
}
