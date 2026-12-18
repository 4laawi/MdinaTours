'use client';

import { useEffect, useRef, useState } from 'react';

interface YpElement {
    mount(): Promise<void>;
    confirm(): Promise<{ status: 'succeeded' | 'failed'; error?: { code: string; message: string } }>;
    destroy(): void;
}
declare global {
    interface Window {
        yp?: (key: string, opts?: { locale?: string }) => { elements(o: { token: string; container: string | HTMLElement }): YpElement };
    }
}

export default function PayForm(props: {
    token: string;
    publicKey: string;
    locale: string;
    amountLabel: string;
    reference: string;
    description?: string;
    sandbox: boolean;
}) {
    const box = useRef<HTMLDivElement>(null);
    const el = useRef<YpElement | null>(null);
    const [ready, setReady] = useState(false);
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState<'succeeded' | 'failed' | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        const start = () => {
            if (cancelled || !window.yp || !box.current) return;
            el.current = window.yp(props.publicKey, { locale: props.locale }).elements({ token: props.token, container: box.current });
            el.current.mount().then(() => !cancelled && setReady(true)).catch((e: unknown) => setError(String((e as Error)?.message || e)));
        };
        if (window.yp) start();
        else {
            const s = document.createElement('script');
            s.src = 'https://youcanpay.com/yp.js';
            s.onload = start;
            s.onerror = () => setError('Could not load the payment form.');
            document.body.appendChild(s);
        }
        return () => {
            cancelled = true;
            el.current?.destroy();
        };
    }, [props.token, props.publicKey, props.locale]);

    async function pay() {
        if (!el.current) return;
        setBusy(true);
        setError('');
        const r = await el.current.confirm();
        setBusy(false);
        if (r.status === 'succeeded') setResult('succeeded');
        else setError(r.error?.message || 'Payment failed.');
    }

    if (result === 'succeeded') {
        return (
            <div>
                <h1>Payment received</h1>
                <p>Thank you. Your payment of {props.amountLabel} (ref. {props.reference}) went through. You will get a confirmation from us shortly.</p>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginBottom: 8 }}>Pay {props.amountLabel}</h1>
            <p style={{ marginBottom: 4 }}>Mdina Tours · ref. {props.reference}</p>
            {props.description && <p style={{ marginBottom: 20, opacity: 0.8 }}>{props.description}</p>}
            {props.sandbox && <p style={{ color: '#b45309' }}>Test mode: no real money is charged.</p>}
            <div ref={box} style={{ margin: '20px 0' }} />
            {error && <p role="alert" style={{ color: '#b91c1c' }}>{error}</p>}
            <button
                onClick={pay}
                disabled={!ready || busy}
                style={{ padding: '14px 28px', borderRadius: 8, border: 0, background: '#111', color: '#fff', fontSize: 16, cursor: 'pointer', opacity: !ready || busy ? 0.5 : 1 }}
            >
                {busy ? 'Processing…' : `Pay ${props.amountLabel}`}
            </button>
        </div>
    );
}
