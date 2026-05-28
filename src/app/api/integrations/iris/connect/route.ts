import { NextResponse } from 'next/server';
import { setIntegration } from '@/lib/integration-state';

export async function GET() {
  setIntegration('iris', {
    connected: false,
    detail: 'Discovery needed: identify IRIS modules in-use and available integration surfaces.'
  });

  return NextResponse.json({
    ok: true,
    connector: 'iris',
    status: 'discovery_required',
    message: 'IRIS connector requires module-level mapping and permission model before API/UI bridge build.'
  });
}
