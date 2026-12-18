import { NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/youcanpay';

// Register this URL in YouCan Pay > Developers > Webhooks:
//   https://mdinatours.com/api/youcanpay-webhook
export async function POST(req: Request) {
    const raw = await req.text();
    if (!verifyWebhookSignature(raw, req.headers.get('x-youcanpay-signature'))) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }
    const event = JSON.parse(raw);
    const t = event?.payload?.transaction;
    // TODO: notify the team (e.g. via Resend) when event_name === 'transaction.paid'
    console.log('[youcanpay]', event.event_name, { sandbox: event.sandbox, order: t?.order_id, amount: t?.amount, currency: t?.currency });
    return NextResponse.json({ ok: true });
}
