import { NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

export async function GET() {
  setIntegration('sage', {
    connected: false,
    detail: 'Discovery needed: identify exact Sage product/edition before connector activation.'
  });

  return NextResponse.json({
    ok: true,
    connector: 'sage',
    status: 'discovery_required',
    message: 'Sage connector needs product-level mapping (e.g., Sage Accounting vs Sage 50/Intacct).'
  });
}
