import { NextResponse } from 'next/server';
import { sendPaymentEmails, type PaymentEvent } from '@/lib/paymentEmails';
import { verifyWebhookSignature } from '@/lib/youcanpay';

// Registered in YouCan Pay > Developers > Webhooks:
//   https://mdinatours.com/api/youcanpay-webhook
export async function POST(req: Request) {
    const raw = await req.text();
    if (!verifyWebhookSignature(raw, req.headers.get('x-youcanpay-signature'))) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }
    let event: PaymentEvent;
    try {
        event = JSON.parse(raw);
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    const t = event.payload?.transaction;
    console.log('[youcanpay]', event.event_name, { sandbox: event.sandbox, order: t?.order_id, amount: t?.amount, currency: t?.currency });

    // Anything but a 2xx makes YouCan Pay deliver the event again.
    const sent = await sendPaymentEmails(event);
    return NextResponse.json({ ok: sent }, { status: sent ? 200 : 500 });
}
