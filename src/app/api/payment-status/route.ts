import { NextResponse } from 'next/server';
import { getLinkStatus, verifyLink } from '@/lib/youcanpay';

// GET /api/payment-status?d=…&s=…[&attempt=…]
// Only answers for a correctly signed payment link, and only with its state.
export async function GET(req: Request) {
    const q = new URL(req.url).searchParams;
    const d = q.get('d') || '';
    const data = verifyLink(d, q.get('s') || '');
    if (!data) return NextResponse.json({ error: 'Invalid link' }, { status: 400 });
    const { state } = await getLinkStatus(data, d, q.get('attempt') || undefined);
    return NextResponse.json({ state }, { headers: { 'Cache-Control': 'no-store' } });
}
