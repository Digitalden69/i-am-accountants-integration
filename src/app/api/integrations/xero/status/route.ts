import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/xero-state';

export async function GET() {
  const connection = getConnection();
  return NextResponse.json({
    ok: true,
    connected: Boolean(connection),
    connection: connection ?? null
  });
}
