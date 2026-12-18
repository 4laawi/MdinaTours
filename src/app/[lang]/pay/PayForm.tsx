'use client';

import { useEffect, useRef, useState } from 'react';
import type { PayCopy } from './copy';
import styles from './Pay.module.css';

interface YpElement {
    mount(): Promise<void>;    confirm(): Promise<{ status: 'succeeded' | 'failed'; error?: { code: string; message: string } }>;
    destroy(): void;
}
declare global {
    interface Window {
        yp?: (key: string, opts?: { locale?: string }) => { elements(o: { token: string; container: string | HTMLElement; appearance?: { variables?: Record<string, string>; rules?: string } }): YpElement };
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
    t: PayCopy;
    successHref: string;
}) {
    const { t } = props;
    const box = useRef<HTMLDivElement>(null);
    const el = useRef<YpElement | null>(null);
    const [ready, setReady] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        const start = () => {
            if (cancelled || !window.yp || !box.current) return;
            el.current = window.yp(props.publicKey, { locale: props.locale }).elements({
                token: props.token,
                container: box.current,
                appearance: {
                    variables: {
                        primary: '#202f59',
                        'primary-hover': '#121d39',
                        radius: '10px',
                        font: 'var(--font-outfit), Outfit, sans-serif',
                    },
                    rules: '[part="help"] { display: none; }',
                },
            });
            el.current.mount().then(() => !cancelled && setReady(true)).catch((e: unknown) => setError(String((e as Error)?.message || e)));
        };
        if (window.yp) start();
        else {
            const s = document.createElement('script');
            s.src = 'https://youcanpay.com/yp.js';
            s.onload = start;
            s.onerror = () => setError(t.loadError);
            document.body.appendChild(s);
        }
        return () => {
            cancelled = true;
            el.current?.destroy();
        };
    }, [props.token, props.publicKey, props.locale, t.loadError]);

    async function pay() {
        if (!el.current) return;
        setBusy(true);
        setError('');
        const r = await el.current.confirm();
        if (r.status === 'succeeded') {
            // Same page the 3-D Secure redirect lands on, so the client always sees one thank-you screen.
            window.location.assign(props.successHref);
            return;
        }
        setBusy(false);
        setError(r.error?.message || t.failed);
    }

    return (
        <div className={styles.card}>
            <div className={styles.eyebrow}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                {t.title}
            </div>

            <div className={styles.summary}>
                <div className={styles.merchant}>{t.merchant}</div>
                {props.description && <div className={styles.desc}>{props.description}</div>}
                <div className={styles.row}><span>{t.reference}</span><strong>{props.reference}</strong></div>
                <div className={`${styles.row} ${styles.total}`}>
                    <span>{t.amount}</span>
                    <span className={styles.totalAmount}>{props.amountLabel}</span>
                </div>
            </div>

            {props.sandbox && <div className={styles.test}>{t.test}</div>}
            <div ref={box} className={styles.formBox} />
            {error && <p role="alert" className={styles.error}>{error}</p>}
            <button onClick={pay} disabled={!ready || busy} className={styles.button}>
                {busy ? t.processing : `${t.pay} ${props.amountLabel}`}
            </button>

            <div className={styles.brands} aria-label="Visa, Mastercard, 3-D Secure">
                <span>VISA</span>
                <span>Mastercard</span>
                <span>3-D Secure</span>
            </div>

            <div className={styles.secure}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ flex: 'none', marginTop: 2 }}>
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                </svg>
                <span>{t.secure}</span>
            </div>
        </div>
    );
}
