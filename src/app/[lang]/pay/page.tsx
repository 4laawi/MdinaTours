import type { Metadata } from 'next';
import { getKeys, tokenize, verifyLink } from '@/lib/youcanpay';
import PayForm from './PayForm';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
    title: 'Secure payment | Mdina Tours',
    robots: { index: false, follow: false },
};

const text = {
    en: { invalid: 'This payment link is invalid or has expired. Please contact us for a new one.', error: 'We could not start the payment. Please try again or contact us.' },
    fr: { invalid: "Ce lien de paiement est invalide ou a expiré. Contactez-nous pour en obtenir un nouveau.", error: "Impossible de démarrer le paiement. Réessayez ou contactez-nous." },
    es: { invalid: 'Este enlace de pago no es válido o ha caducado. Contáctenos para recibir uno nuevo.', error: 'No pudimos iniciar el pago. Inténtelo de nuevo o contáctenos.' },
} as const;

export default async function PayPage({
    params,
    searchParams,
}: {
    params: Promise<{ lang: string }>;
    searchParams: Promise<{ d?: string; s?: string; status?: string }>;
}) {
    const { lang } = await params;
    const { d, s } = await searchParams;
    const l = (lang in text ? lang : 'en') as keyof typeof text;

    const data = d && s ? verifyLink(d, s) : null;
    const shell = (children: React.ReactNode) => (
        <main style={{ maxWidth: 520, margin: '0 auto', padding: '140px 20px 80px' }}>{children}</main>
    );
    if (!data) return shell(<p>{text[l].invalid}</p>);

    const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://mdinatours.com';
    const back = `${origin}/${l}/pay?d=${d}&s=${s}`;
    try {
        // Fresh token on every visit, so an old link never fails because a token expired.
        const { token } = await tokenize(data, `${back}&status=success`, `${back}&status=error`);
        const { publicKey, sandbox } = getKeys();
        return shell(
            <PayForm
                token={token}
                publicKey={publicKey || ''}
                locale={l === 'es' ? 'en' : l}
                amountLabel={`${(data.a / 100).toFixed(2)} ${data.c}`}
                reference={data.r}
                description={data.d}
                sandbox={sandbox}
            />
        );
    } catch (err) {
        console.error('[youcanpay] tokenize error', err);
        return shell(<p>{text[l].error}</p>);
    }
}
