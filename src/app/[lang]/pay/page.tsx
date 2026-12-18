import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { randomUUID } from 'crypto';
import { getKeys, getLinkStatus, isExpired, linkId, tokenize, verifyLink, type PaymentLinkData } from '@/lib/youcanpay';
import { payCopy, type PayCopy, type PayLang } from './copy';
import PayForm from './PayForm';
import PaymentCheck from './PaymentCheck';
import TrustStrip from './TrustStrip';
import styles from './Pay.module.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Secure payment | Mdina Tours',
    robots: { index: false, follow: false },
};

const LANGS: PayLang[] = ['en', 'fr', 'es'];
const LOCALES: Record<PayLang, string> = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' };

function formatAmount(data: PaymentLinkData, lang: PayLang) {
    const n = new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });
    // Non-breaking space keeps the currency next to the number on narrow screens.
    return `${n.format(data.a / 100)}\u00a0${data.c}`;
}

function formatDate(date: Date, lang: PayLang) {
    return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Casablanca' }).format(date);
}

function whatsappUrl(reference?: string) {
    return `https://wa.me/212724114775${reference ? `?text=${encodeURIComponent(`Mdina Tours, ref. ${reference}: `)}` : ''}`;
}

function Logo() {
    return (
        <svg viewBox="18 14 140 52" width="140" height="52" aria-hidden="true">
            <g transform="translate(10, 15)">
                <path d="M25 5 C15 5 10 15 10 25 L10 45 L40 45 L40 25 C40 15 35 5 25 5 Z" fill="none" stroke="#dc834e" strokeWidth="2.5" />
                <polygon points="25,20 28,26 34,26 29,30 31,36 25,32 19,36 21,30 16,26 22,26" fill="#dc834e" />
            </g>
            <text x="65" y="40" style={{ fontFamily: 'var(--font-cormorant), serif' }} fontSize="28" fontWeight="700" fill="#fff" letterSpacing="1">Mdina</text>
            <text x="65" y="58" style={{ fontFamily: 'var(--font-outfit), sans-serif' }} fontSize="12" fontWeight="600" fill="#eda87f" letterSpacing="4.5">TOURS</text>
        </svg>
    );
}

function Shell({ lang, t, query, data, paid = false, paidAt, children }: {
    lang: PayLang;
    t: PayCopy;
    query: string;
    data: PaymentLinkData | null;
    paid?: boolean;
    paidAt?: Date | null;
    children: React.ReactNode;
}) {
    const title = data?.d || t.fallbackTitle;

    return (
        <div className={styles.checkout}>
            <div className={styles.panel}>
                <div className={styles.panelInner}>
                    <Link href={lang === 'en' ? '/' : `/${lang}`} prefetch={false} className={styles.logo} aria-label={t.home}>
                        <Logo />
                    </Link>
                    {data && (
                        <div className={styles.summary}>
                            <h1 className={`${styles.trip} ${title.length > 70 ? styles.tripLong : ''}`}>{title}</h1>
                            <p className={styles.amount}>
                                <span>{paid ? t.amountPaid : t.amount}</span>
                                <strong>{formatAmount(data, lang)}</strong>
                            </p>
                            <dl className={styles.facts}>
                                <div><dt>{t.reference}</dt><dd>{data.r}</dd></div>
                                {!paid && <div><dt>{t.validUntil}</dt><dd>{formatDate(new Date(data.e * 1000), lang)}</dd></div>}
                                {paidAt && <div><dt>{t.paidOn}</dt><dd>{formatDate(paidAt, lang)}</dd></div>}
                            </dl>
                        </div>
                    )}
                    <div className={styles.arch}>
                        <Image src="/a-mdiinatours/fourgon-mercedes-entree-marocaine.webp" alt={t.photoAlt} fill sizes="640px" />
                    </div>
                </div>
            </div>

            <main className={styles.main}>
                <div className={styles.mainInner}>
                    <nav className={styles.langs} aria-label={t.language}>
                        {LANGS.map((code) => (
                            <a key={code} href={`/${code}/pay${query}`} hrefLang={code} aria-current={code === lang ? 'true' : undefined}>
                                {code.toUpperCase()}
                            </a>
                        ))}
                    </nav>
                    <div className={styles.content}>{children}</div>
                    <footer className={styles.footer}>
                        <p>{t.support}</p>
                        <ul className={styles.contact}>
                            <li><a href={whatsappUrl(data?.r)}>WhatsApp +212 724 114 775</a></li>
                            <li><a href="mailto:booking@mdinatours.com">booking@mdinatours.com</a></li>
                        </ul>
                        <ul className={styles.legal}>
                            <li><Link href={`/${lang}/terms`} prefetch={false}>{t.terms}</Link></li>
                            <li><Link href={`/${lang}/privacy`} prefetch={false}>{t.privacy}</Link></li>
                        </ul>
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default async function PayPage({
    params,
    searchParams,
}: {
    params: Promise<{ lang: string }>;
    searchParams: Promise<{ d?: string; s?: string; status?: string }>;
}) {
    const { lang } = await params;
    const { d: rawD, s: rawS, status } = await searchParams;
    // A link copied from a terminal or an email can pick up line breaks.
    const d = typeof rawD === 'string' ? rawD.replace(/\s+/g, '') : undefined;
    const s = typeof rawS === 'string' ? rawS.replace(/\s+/g, '') : undefined;
    const l: PayLang = lang === 'fr' || lang === 'es' ? lang : 'en';
    const t = payCopy[l];

    const data = d && s ? verifyLink(d, s) : null;
    if (!data) {
        return (
            <Shell lang={l} t={t} query="" data={null}>
                <h1 className={styles.title}>{t.invalidTitle}</h1>
                <p className={styles.text}>{t.invalidBody}</p>
                <a href={whatsappUrl()} className={styles.button}>{t.whatsapp}</a>
            </Shell>
        );
    }

    const linkQuery = `?d=${d}&s=${s}`;
    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://mdinatours.com';
    const back = `${origin}/${l}/pay${linkQuery}`;
    const { publicKey, sandbox } = getKeys();
    const expired = isExpired(data);

    // Fresh token on every visit, so an old link never fails because a token expired.
    const attempt = randomUUID();
    const startPayment = () =>
        tokenize(data, { link: linkId(d!), attempt, title: data.d || '', lang: l }, `${back}&status=success`, `${back}&status=error`).catch((err) => {
            console.error('[youcanpay] tokenize error', err);
            return null;
        });
    const [link, payment] = await Promise.all([getLinkStatus(data, d!), status || expired ? null : startPayment()]);

    // YouCan Pay's record decides this, not the address: a paid link always shows its receipt and can't be paid again.
    // Sandbox payments can't be looked up, so there the return address is trusted.
    if (link.state === 'paid' || (sandbox && status === 'success')) {
        return (
            <Shell lang={l} t={t} query={linkQuery + (sandbox ? '&status=success' : '')} data={data} paid paidAt={link.state === 'paid' ? link.paidAt : null}>
                <svg className={styles.tick} viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
                    <circle cx="32" cy="32" r="32" fill="#e3f4ea" />
                    <path d="M20 33l8.5 8.5L45 25" fill="none" stroke="#1b7a43" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h2 className={styles.title}>{t.thanksTitle}</h2>
                <p className={styles.text}>{t.thanksBody}</p>
                <p className={styles.ref}>{data.r}</p>
                <Link href={l === 'en' ? '/' : `/${l}`} prefetch={false} className={styles.button}>{t.home}</Link>
            </Shell>
        );
    }

    // Sent back as successful, but not confirmed yet.
    if (status === 'success') {
        return (
            <Shell lang={l} t={t} query={`${linkQuery}&status=success`} data={data}>
                <PaymentCheck t={t} statusUrl={`/api/payment-status${linkQuery}`} whatsapp={whatsappUrl(data.r)} />
            </Shell>
        );
    }

    if (expired) {
        return (
            <Shell lang={l} t={t} query={linkQuery} data={data}>
                <h2 className={styles.title}>{t.expiredTitle}</h2>
                <p className={styles.text}>{t.expiredBody}</p>
                <a href={whatsappUrl(data.r)} className={styles.button}>{t.whatsapp}</a>
            </Shell>
        );
    }

    if (status === 'error') {
        return (
            <Shell lang={l} t={t} query={`${linkQuery}&status=error`} data={data}>
                <h2 className={styles.title}>{t.failedTitle}</h2>
                <p className={styles.text}>{t.failedBody}</p>
                <a href={`/${l}/pay${linkQuery}`} className={styles.button}>{t.retry}</a>
            </Shell>
        );
    }

    if (!payment) {
        return (
            <Shell lang={l} t={t} query={linkQuery} data={data}>
                <h2 className={styles.title}>{t.startErrorTitle}</h2>
                <p className={styles.text}>{t.startErrorBody}</p>
                <a href={`/${l}/pay${linkQuery}`} className={styles.button}>{t.retry}</a>
            </Shell>
        );
    }

    return (
        <Shell lang={l} t={t} query={linkQuery} data={data}>
            <h2 className={styles.title}>{t.formTitle}</h2>
            {sandbox && <p className={styles.test}>{t.test}</p>}
            <PayForm
                token={payment.token}
                publicKey={publicKey || ''}
                // YouCan Pay's form has no Spanish translation.
                locale={l === 'es' ? 'en' : l}
                amountLabel={formatAmount(data, l)}
                t={t}
                payHref={`/${l}/pay${linkQuery}`}
                statusUrl={`/api/payment-status${linkQuery}&attempt=${attempt}`}
            />
            <p className={styles.accept}>
                {t.termsBefore} <Link href={`/${l}/terms`} prefetch={false} target="_blank">{t.termsLink}</Link>.
            </p>
            <TrustStrip t={t} />
        </Shell>
    );
}
