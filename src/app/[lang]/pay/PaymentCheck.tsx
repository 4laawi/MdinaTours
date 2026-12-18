'use client';

import { useEffect, useState } from 'react';
import type { PayCopy } from './copy';
import styles from './Pay.module.css';

/** Shown when the client returns from the bank before YouCan Pay reports the payment as paid. */
export default function PaymentCheck({ t, statusUrl, whatsapp }: { t: PayCopy; statusUrl: string; whatsapp: string }) {
    const [gaveUp, setGaveUp] = useState(false);

    useEffect(() => {
        let stopped = false;
        let tries = 0;
        let timer: ReturnType<typeof setTimeout>;
        const check = async () => {
            const state = await fetch(statusUrl, { cache: 'no-store' }).then((r) => r.json()).then((j) => j.state).catch(() => null);
            if (stopped) return;
            if (state === 'paid') return window.location.reload();
            if (++tries === 10) setGaveUp(true);
            // Keep looking quietly after the message changes, in case the bank is slow.
            if (tries < 60) timer = setTimeout(check, tries < 10 ? 2500 : 10000);
        };
        timer = setTimeout(check, 1500);
        return () => {
            stopped = true;
            clearTimeout(timer);
        };
    }, [statusUrl]);

    return (
        <div role="status">
            <h2 className={styles.title}>{gaveUp ? t.uncertainTitle : t.checkingTitle}</h2>
            <p className={styles.text}>{gaveUp ? t.uncertainBody : t.checkingBody}</p>
            {gaveUp && <a href={whatsapp} className={styles.button}>{t.whatsapp}</a>}
        </div>
    );
}
