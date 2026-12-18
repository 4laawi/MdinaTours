'use client';

import { useEffect, useRef, useState } from 'react';
import type { PayCopy } from './copy';
import styles from './Pay.module.css';

interface YpElement {
    mount(): Promise<void>;
    confirm(): Promise<{ status: 'succeeded' | 'failed'; error?: { code: string; message: string } }>;
    destroy(): void;
}
interface YpElementOptions {
    token: string;
    container: string | HTMLElement;
    appearance?: { variables?: Record<string, string>; rules?: string };
}
declare global {
    interface Window {
        yp?: (key: string, opts?: { locale?: string }) => { elements(o: YpElementOptions): YpElement };
    }
}

// Each key becomes a --yp-* custom property inside YouCan Pay's form.
const FORM_VARIABLES = {
    primary: '#202f59',
    'primary-hover': '#121d39',
    ring: '#202f59',
    input: '#c5cdda',
    foreground: '#202f59',
    'muted-foreground': '#5b6880',
    'input-height': '50px',
    // 16px stops iOS Safari from zooming in when a field is focused.
    'text-base': '16px',
    'text-xs': '13px',
    'radius-sm': '8px',
    'shadow-sm': 'none',
    font: 'var(--font-outfit), sans-serif',
};

export default function PayForm(props: {
    token: string;
    publicKey: string;
    locale: string;
    amountLabel: string;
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
        const fail = (e: unknown) => {
            console.error('[youcanpay] form error', e);
            if (!cancelled) setError(t.loadError);
        };
        const start = () => {
            if (cancelled || !window.yp || !box.current) return;
            el.current = window.yp(props.publicKey, { locale: props.locale }).elements({
                token: props.token,
                container: box.current,
                appearance: { variables: FORM_VARIABLES },
            });
            el.current.mount().then(() => !cancelled && setReady(true)).catch(fail);
        };
        if (window.yp) start();
        else {
            const s = document.createElement('script');
            s.src = 'https://youcanpay.com/yp.js';
            s.onload = start;
            s.onerror = fail;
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
        setError(r.error?.code === 'validation' ? t.checkFields : r.error?.message || t.failed);
    }

    return (
        <>
            <div className={styles.formArea} aria-busy={!ready && !error}>
                {!ready && !error && (
                    <div className={styles.skeleton} aria-hidden="true">
                        <span /><span /><span /><span /><span />
                    </div>
                )}
                <div ref={box} />
            </div>
            {error && <p role="alert" className={styles.error}>{error}</p>}
            <button type="button" onClick={pay} disabled={!ready || busy} className={styles.button}>
                {busy ? t.processing : `${t.pay} ${props.amountLabel}`}
            </button>
        </>
    );
}
