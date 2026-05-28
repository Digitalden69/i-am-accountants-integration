import { NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

export async function GET() {
  setIntegration('dext', {
    connected: false,
    detail: 'Connector planning: use Dext as document intake source; ledger write-backs done via accounting connector.'
  });

  return NextResponse.json({
    ok: true,
    connector: 'dext',
    status: 'planned',
    message: 'Dext intake connector planned; accounting actions should route through ledger APIs.'
  });
}
