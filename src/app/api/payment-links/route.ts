import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { signLink } from '@/lib/youcanpay';

// POST /api/payment-links
// Header: x-admin-key: <PAYMENT_ADMIN_KEY>
// Body: { "amount": 25.5, "currency": "MAD", "reference": "TRF-001", "description": "Airport transfer", "lang": "en", "validDays": 7 }
export async function POST(req: Request) {
    const adminKey = process.env.PAYMENT_ADMIN_KEY;
    const given = req.headers.get('x-admin-key') || '';
    if (!adminKey || given.length !== adminKey.length || !timingSafeEqual(Buffer.from(given), Buffer.from(adminKey))) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const amount = Number(body?.amount);
    const currency = String(body?.currency || 'MAD').toUpperCase();
    const reference = String(body?.reference || `MT-${Date.now()}`).slice(0, 60);
    const description = body?.description ? String(body.description).slice(0, 200) : undefined;
    const lang = ['en', 'fr', 'es'].includes(body?.lang) ? body.lang : 'en';
    const validDays = Math.min(Math.max(Number(body?.validDays) || 7, 1), 30);

    if (!Number.isFinite(amount) || amount <= 0) {
        return NextResponse.json({ error: 'amount must be a positive number' }, { status: 400 });
    }
    if (!/^[A-Z]{3}$/.test(currency)) {
        return NextResponse.json({ error: 'currency must be a 3-letter ISO code' }, { status: 400 });
    }

    const { d, s } = signLink({
        a: Math.round(amount * 100),
        c: currency,
        r: reference,
        d: description,
        e: Math.floor(Date.now() / 1000) + validDays * 86400,
    });

    const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
    return NextResponse.json({ url: `${origin}/${lang}/pay?d=${d}&s=${s}`, reference });
}
