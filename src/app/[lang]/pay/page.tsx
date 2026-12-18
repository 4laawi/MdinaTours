import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getKeys, tokenize, verifyLink } from '@/lib/youcanpay';
import { payCopy, type PayLang } from './copy';
import PayForm from './PayForm';
import Support from './Support';
import styles from './Pay.module.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Secure payment | Mdina Tours',
    robots: { index: false, follow: false },
};

export default async function PayPage({
    params,
    searchParams,
}: {
    params: Promise<{ lang: string }>;
    searchParams: Promise<{ d?: string; s?: string; status?: string }>;
}) {
    const { lang } = await params;
    const { d, s, status } = await searchParams;
    const l: PayLang = lang === 'fr' || lang === 'es' ? lang : 'en';
    const t = payCopy[l];

    const shell = (children: React.ReactNode) => (
        <>
            <Header lightBg />
            <main className={styles.page}>
                <div className={styles.wrap}>
                    {children}
                    <Support t={t} lang={l} />
                </div>
            </main>
            <Footer lang={l} />
        </>
    );

    const data = d && s ? verifyLink(d, s) : null;
    if (!data) {
        return shell(
            <div className={`${styles.card} ${styles.center}`}>
                <div className={`${styles.icon} ${styles.bad}`}>!</div>
                <p className={styles.p}>{t.invalid}</p>
            </div>
        );
    }

    const numberLocale = l === 'fr' ? 'fr-FR' : l === 'es' ? 'es-ES' : 'en-US';
    const amountLabel = `${new Intl.NumberFormat(numberLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }).format(data.a / 100)} ${data.c}`;
    const home = l === 'en' ? '/' : `/${l}`;

    // Returned from card verification (3-D Secure) or after an in-page payment.
    if (status === 'success') {
        return shell(
            <div className={`${styles.card} ${styles.center}`}>
                <div className={`${styles.icon} ${styles.ok}`}>✓</div>
                <h1 className={styles.h1}>{t.thanksTitle}</h1>
                <p className={styles.p}>{t.thanksBody}</p>
                <div className={styles.ref}>{data.r}</div>
                <p className={styles.p}>{amountLabel}</p>
                <p className={styles.p}>{t.thanksNote}</p>
                <Link href={home} className={`${styles.button} ${styles.link}`}>{t.back}</Link>
            </div>
        );
    }

    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://mdinatours.com';
    const back = `${origin}/${l}/pay?d=${d}&s=${s}`;

    if (status === 'error') {
        return shell(
            <div className={`${styles.card} ${styles.center}`}>
                <div className={`${styles.icon} ${styles.bad}`}>!</div>
                <h1 className={styles.h1}>{t.failedTitle}</h1>
                <p className={styles.p}>{t.failedBody}</p>
                <a href={`/${l}/pay?d=${d}&s=${s}`} className={`${styles.button} ${styles.link}`}>{t.retry}</a>
            </div>
        );
    }

    try {
        // Fresh token on every visit, so an old link never fails because a token expired.
        const { token } = await tokenize(data, `${back}&status=success`, `${back}&status=error`);
        const { publicKey, sandbox } = getKeys();
        return shell(
            <PayForm
                token={token}
                publicKey={publicKey || ''}
                locale={l === 'es' ? 'en' : l}
                amountLabel={amountLabel}
                reference={data.r}
                description={data.d}
                sandbox={sandbox}
                t={t}
                successHref={`/${l}/pay?d=${d}&s=${s}&status=success`}
            />
        );
    } catch (err) {
        console.error('[youcanpay] tokenize error', err);
        return shell(
            <div className={`${styles.card} ${styles.center}`}>
                <p className={styles.p}>{t.error}</p>
            </div>
        );
    }
}
