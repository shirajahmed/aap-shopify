import { NextRequest, NextResponse } from 'next/server';
import { getUsage } from '@/lib/usage';

export async function GET(req: NextRequest) {
  const shop = req.nextUrl.searchParams.get('shop');
  if (!shop) return NextResponse.json({ error: 'Missing shop' }, { status: 400 });
  const usage = await getUsage(shop);
  return NextResponse.json(usage);
}
