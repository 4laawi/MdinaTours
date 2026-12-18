import { Resend } from 'resend';
import { renderMdinaEmail } from '@/lib/emailTemplate';

const FROM = 'Mdina Tours <booking@mdinatours.com>';
const TEAM = 'booking@mdinatours.com';

/** The parts of a YouCan Pay webhook event these emails use. */
export interface PaymentEvent {
    id: string;
    event_name: string;
    sandbox?: boolean;
    payload?: {
        customer?: { name?: string | null; email?: string | null; phone?: string | null } | null;
        metadata?: Record<string, string> | [] | null;
        transaction?: { id: string; amount: string; currency: string; order_id?: string | null } | null;
        payment_method?: { card?: { brand?: string | null; last_digits?: string | null } | null } | null;
    };
}

const TEAM_TITLES: Record<string, string> = {
    'transaction.paid': 'Payment received',
    'transaction.failed': 'Payment failed',
    'transaction.refunded': 'Payment refunded',
};

const clientCopy = {
    en: {
        title: 'We’ve received your payment',
        section: 'Payment details',
        amount: 'Amount', trip: 'Trip', reference: 'Reference', date: 'Date', card: 'Card',
        next: 'What happens next',
        text: 'We’ll contact you to confirm your booking. If you have a question, reply to this email or message us on WhatsApp at +212 724 114 775.',
    },
    fr: {
        title: 'Nous avons reçu votre paiement',
        section: 'Détails du paiement',
        amount: 'Montant', trip: 'Voyage', reference: 'Référence', date: 'Date', card: 'Carte',
        next: 'Et maintenant ?',
        text: 'Nous vous contacterons pour confirmer votre réservation. Pour toute question, répondez à cet e-mail ou écrivez-nous sur WhatsApp au +212 724 114 775.',
    },
    es: {
        title: 'Hemos recibido su pago',
        section: 'Detalles del pago',
        amount: 'Importe', trip: 'Viaje', reference: 'Referencia', date: 'Fecha', card: 'Tarjeta',
        next: 'Qué ocurre ahora',
        text: 'Nos pondremos en contacto para confirmar su reserva. Si tiene alguna pregunta, responda a este correo o escríbanos por WhatsApp al +212 724 114 775.',
    },
};

/** Build the emails for an event: one for the team, and one for the client when a live payment succeeds. */
export function buildPaymentEmails(event: PaymentEvent, now = new Date()) {
    const { transaction: tx, customer, metadata, payment_method } = event.payload ?? {};
    const teamTitle = TEAM_TITLES[event.event_name];
    if (!tx || !teamTitle) return [];

    const meta = metadata && !Array.isArray(metadata) ? metadata : {};
    const lang = meta.lang === 'fr' || meta.lang === 'es' ? meta.lang : 'en';
    const c = clientCopy[lang];
    const locale = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' }[lang];
    const money = (loc: string) => `${new Intl.NumberFormat(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(tx.amount) / 100)} ${tx.currency}`;
    const date = (loc: string) => new Intl.DateTimeFormat(loc, { dateStyle: 'long', timeStyle: 'short', timeZone: 'Africa/Casablanca' }).format(now);
    const reference = tx.order_id || tx.id;
    const card = payment_method?.card?.last_digits ? `${payment_method.card.brand || ''} •••• ${payment_method.card.last_digits}`.trim() : '';
    const email = customer?.email && /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(customer.email) ? customer.email : '';

    const team = renderMdinaEmail({
        language: 'en',
        title: teamTitle,
        customerDetailsTitle: 'Payment',
        customerDetails: [
            { label: 'Amount', value: money('en-GB') },
            { label: 'Reference', value: reference },
            ...(meta.title ? [{ label: 'Trip', value: meta.title }] : []),
            { label: 'Date', value: date('en-GB') },
            ...(card ? [{ label: 'Card', value: card }] : []),
            { label: 'Transaction', value: tx.id },
        ],
        sections: [
            {
                title: 'Client',
                fields: [
                    { label: 'Name', value: customer?.name || 'Not given' },
                    { label: 'Email', value: email || 'Not given', type: email ? 'email' : 'text' },
                ],
            },
        ],
    });

    const emails = [
        {
            key: `team-${event.id}`,
            message: {
                from: FROM,
                to: TEAM,
                ...(email ? { replyTo: email } : {}),
                subject: `${event.sandbox ? '[TEST] ' : ''}${teamTitle}: ${money('en-GB')}, ${reference}`,
                html: team.html,
                text: team.text,
            },
        },
    ];

    if (event.event_name === 'transaction.paid' && email && !event.sandbox) {
        const client = renderMdinaEmail({
            language: lang,
            title: c.title,
            customerDetailsTitle: c.section,
            customerDetails: [
                { label: c.amount, value: money(locale) },
                ...(meta.title ? [{ label: c.trip, value: meta.title }] : []),
                { label: c.reference, value: reference },
                { label: c.date, value: date(locale) },
                ...(card ? [{ label: c.card, value: card }] : []),
            ],
            message: { title: c.next, text: c.text },
        });
        emails.push({
            key: `client-${event.id}`,
            message: { from: FROM, to: email, replyTo: TEAM, subject: `${c.title} (${reference})`, html: client.html, text: client.text },
        });
    }
    return emails;
}

/** Returns false when an email could not be sent, so the webhook can ask for a retry. */
export async function sendPaymentEmails(event: PaymentEvent): Promise<boolean> {
    const emails = buildPaymentEmails(event);
    if (!emails.length) return true;
    if (!process.env.RESEND_API_KEY) {
        console.error('[youcanpay] RESEND_API_KEY is not set, payment email not sent');
        return false;
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const results = await Promise.all(
        // The key stops a retried webhook from sending the same email twice.
        emails.map(({ key, message }) => resend.emails.send(message, { idempotencyKey: key }).catch((error) => ({ error })))
    );
    results.forEach((r, i) => r.error && console.error('[youcanpay] email failed', emails[i].key, r.error));
    return results.every((r) => !r.error);
}
