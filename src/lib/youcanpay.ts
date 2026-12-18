import { createHash, createHmac, timingSafeEqual } from 'crypto';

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

/** Checks the signature only. Use isExpired() to decide whether the link can still be paid. */
export function verifyLink(d: string, s: string): PaymentLinkData | null {
    try {
        const expected = createHmac('sha256', secret()).update(d).digest();
        const given = Buffer.from(s, 'base64url');
        if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
        const data = JSON.parse(Buffer.from(d, 'base64url').toString()) as PaymentLinkData;
        if (!Number.isInteger(data.a) || data.a <= 0 || !data.c || !data.r) return null;
        return data;
    } catch {
        return null;
    }
}

export function isExpired(data: PaymentLinkData): boolean {
    return data.e < Math.floor(Date.now() / 1000);
}

/** Short stable id for a link, stored on the transaction so a payment can be traced back to it. */
export function linkId(d: string): string {
    return createHash('sha256').update(d).digest('hex').slice(0, 24);
}

/** Ask YouCan Pay for a one-time token for this payment (server-side, uses the private key). */
export async function tokenize(
    data: PaymentLinkData,
    metadata: Record<string, string>,
    successUrl: string,
    errorUrl: string
) {
    const { sandbox, privateKey } = getKeys();
    if (!privateKey) throw new Error('YouCan Pay private key is not configured');

    const form = new FormData();
    form.set('pri_key', privateKey);
    form.set('amount', String(data.a));
    form.set('currency', data.c);
    form.set('order_id', data.r);
    form.set('success_url', successUrl);
    form.set('error_url', errorUrl);
    for (const [key, value] of Object.entries(metadata)) form.set(`metadata[${key}]`, value);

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
    return { token };
}

interface Transaction {
    status: 'paid' | 'canceled' | 'pending' | 'refunded' | 'failed' | 'authorized';
    paid_at: string | null;
    created_at: string | null;
    amount: { amount: string; currency: string } | null;
    order_id: string | null;
    metadata: Record<string, string> | [];
}

export type LinkStatus =
    | { state: 'paid'; paidAt: Date | null }
    | { state: 'failed' }
    | { state: 'open' }
    /** The status could not be checked: sandbox mode, or YouCan Pay did not answer. */
    | { state: 'unknown' };

// The API returns UTC without a zone, e.g. "2026-12-18 18:26:45".
const parseDate = (v: string | null) => (v ? new Date(`${v.replace(' ', 'T')}Z`) : null);

async function listTransactions(privateKey: string, query: string) {
    const res = await fetch(`https://youcanpay.com/api/v2/transactions?limit=50${query}`, {
        headers: { Accept: 'application/json', Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}` },
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`transactions failed (${res.status})`);
    return (await res.json()) as { data: Transaction[]; pagination: { last_page: number } };
}

function belongsToLink(t: Transaction, data: PaymentLinkData, id: string): boolean {
    const link = Array.isArray(t.metadata) ? undefined : t.metadata?.link;
    if (link) return link === id;
    // Payments made before links were tagged: same reference, amount and currency.
    const minor = Math.round(Number(String(t.amount?.amount ?? '').replace(/,/g, '')) * 100);
    return t.order_id === data.r && minor === data.a && t.amount?.currency === data.c;
}

/**
 * Ask YouCan Pay what happened to a link. Never throws.
 * The API accepts live keys only, and silently ignores a filter on order_id, so matching happens here.
 */
export async function getLinkStatus(data: PaymentLinkData, d: string, attempt?: string): Promise<LinkStatus> {
    const { sandbox, privateKey } = getKeys();
    if (sandbox || !privateKey) return { state: 'unknown' };
    const id = linkId(d);
    // Links live 30 days at most, so older payments cannot belong to this one.
    const oldest = (data.e - 31 * 86400) * 1000;
    try {
        const recent = attempt ? listTransactions(privateKey, '') : null;
        recent?.catch(() => {});
        for (let page = 1; page <= 5; page++) {
            const { data: rows, pagination } = await listTransactions(privateKey, `&page=${page}&filters[0][field]=status&filters[0][value]=paid`);
            const paid = rows.find((t) => t.status === 'paid' && belongsToLink(t, data, id));
            if (paid) return { state: 'paid', paidAt: parseDate(paid.paid_at) };
            const last = parseDate(rows.at(-1)?.created_at ?? null);
            if (page >= pagination.last_page || !last || last.getTime() < oldest) break;
        }
        const current = (await recent)?.data.find((t) => !Array.isArray(t.metadata) && t.metadata?.attempt === attempt);
        return { state: current?.status === 'failed' || current?.status === 'canceled' ? 'failed' : 'open' };
    } catch (err) {
        console.error('[youcanpay] status check failed', err);
        return { state: 'unknown' };
    }
}

export function verifyWebhookSignature(rawBody: string, signature: string | null): boolean {
    // Docs only say "your private key"; try both so sandbox and live events verify.
    const keys = [process.env.YOUCANPAY_PRIVATE_KEY, process.env.YOUCANPAY_SANDBOX_PRIVATE_KEY].filter(Boolean) as string[];
    if (!signature) return false;
    return keys.some((k) => {
        const expected = createHmac('sha256', k).update(rawBody).digest('hex');
        const a = Buffer.from(expected);
        const b = Buffer.from(signature);
        return a.length === b.length && timingSafeEqual(a, b);
    });
}
