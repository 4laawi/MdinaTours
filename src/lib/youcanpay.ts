import { createHmac, timingSafeEqual } from 'crypto';

// Server-only helpers for YouCan Pay. Never import this from a client component:
// it reads the private key.

export function isSandbox(): boolean {
    return process.env.YOUCANPAY_SANDBOX !== 'false';
}

export function getKeys() {
    const sandbox = isSandbox();
    return {
        sandbox,
        publicKey: sandbox ? process.env.YOUCANPAY_SANDBOX_PUBLIC_KEY : process.env.YOUCANPAY_PUBLIC_KEY,
        privateKey: sandbox ? process.env.YOUCANPAY_SANDBOX_PRIVATE_KEY : process.env.YOUCANPAY_PRIVATE_KEY,
    };
}

export interface PaymentLinkData {
    /** Amount in minor units (2500 = 25.00) */
    a: number;
    /** ISO-4217 currency */
    c: string;
    /** Reference shown to the client and stored as order_id */
    r: string;
    /** Optional description shown on the page */
    d?: string;
    /** Expiry, unix seconds */
    e: number;
}

function secret(): string {
    const s = process.env.PAYMENT_LINK_SECRET;
    if (!s) throw new Error('PAYMENT_LINK_SECRET is not set');
    return s;
}

export function signLink(data: PaymentLinkData): { d: string; s: string } {
    const d = Buffer.from(JSON.stringify(data)).toString('base64url');
    const s = createHmac('sha256', secret()).update(d).digest('base64url');
    return { d, s };
}

export function verifyLink(d: string, s: string): PaymentLinkData | null {
    try {
        const expected = createHmac('sha256', secret()).update(d).digest();
        const given = Buffer.from(s, 'base64url');
        if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
        const data = JSON.parse(Buffer.from(d, 'base64url').toString()) as PaymentLinkData;
        if (!Number.isInteger(data.a) || data.a <= 0 || !data.c || !data.r) return null;
        if (data.e < Math.floor(Date.now() / 1000)) return null;
        return data;
    } catch {
        return null;
    }
}

/** Ask YouCan Pay for a one-time token for this payment (server-side, uses the private key). */
export async function tokenize(data: Pick<PaymentLinkData, 'a' | 'c' | 'r'>, successUrl: string, errorUrl: string) {
    const { sandbox, privateKey } = getKeys();
    if (!privateKey) throw new Error('YouCan Pay private key is not configured');

    const form = new FormData();
    form.set('pri_key', privateKey);
    form.set('amount', String(data.a));
    form.set('currency', data.c);
    form.set('order_id', data.r);
    form.set('success_url', successUrl);
    form.set('error_url', errorUrl);

    const base = sandbox ? 'https://youcanpay.com/sandbox/api' : 'https://youcanpay.com/api';
    const res = await fetch(`${base}/tokenize`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: form,
        cache: 'no-store',
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json) {
        throw new Error(`tokenize failed (${res.status}): ${JSON.stringify(json)}`);
    }
    // Docs disagree: token is either a string or { id }.
    const token: string | undefined = typeof json.token === 'string' ? json.token : json.token?.id;
    if (!token) throw new Error(`tokenize: no token in response ${JSON.stringify(json)}`);
    return { token, transactionId: json.transaction_id as string | undefined };
}

export function verifyWebhookSignature(rawBody: string, signature: string | null): boolean {
    const { sandbox } = getKeys();
    // Docs only say "your private key"; try both so sandbox and live events verify.
    const keys = [process.env.YOUCANPAY_PRIVATE_KEY, process.env.YOUCANPAY_SANDBOX_PRIVATE_KEY].filter(Boolean) as string[];
    void sandbox;
    if (!signature) return false;
    return keys.some((k) => {
        const expected = createHmac('sha256', k).update(rawBody).digest('hex');
        const a = Buffer.from(expected);
        const b = Buffer.from(signature);
        return a.length === b.length && timingSafeEqual(a, b);
    });
}
