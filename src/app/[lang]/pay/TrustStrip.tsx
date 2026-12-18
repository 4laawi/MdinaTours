import type { PayCopy } from './copy';
import styles from './Pay.module.css';

/** Only the card brands our terms page says we accept. */
export default function TrustStrip({ t }: { t: PayCopy }) {
    return (
        <section className={styles.trust} aria-labelledby="pay-secure">
            <div className={styles.trustTop}>
                <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
                    <path d="M5 11V7a6 6 0 0 1 12 0v4" fill="none" stroke="#202f59" strokeWidth="3" />
                    <rect x="1" y="10.5" width="20" height="15" rx="3" fill="#202f59" />
                    <circle cx="11" cy="17" r="2" fill="#fff" />
                    <path d="M11 17.5V21" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <h3 id="pay-secure" className={styles.trustTitle}>{t.secureTitle}</h3>
                <span className={styles.processor}>{t.processedBy} <strong>YouCan Pay</strong></span>
            </div>
            <div className={styles.trustBottom}>
                <div className={styles.cards}>
                    <svg viewBox="0 0 56 36" width="56" height="36" role="img" aria-label="Visa">
                        <rect x=".5" y=".5" width="55" height="35" rx="5" fill="#fff" stroke="#d5dbe6" />
                        <path transform="translate(9.5 -.2) scale(1.54)" fill="#1434cb" d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z" />
                    </svg>
                    <svg viewBox="0 0 56 36" width="56" height="36" role="img" aria-label="Mastercard">
                        <rect x=".5" y=".5" width="55" height="35" rx="5" fill="#fff" stroke="#d5dbe6" />
                        <circle cx="22.5" cy="18" r="10" fill="#eb001b" />
                        <circle cx="33.5" cy="18" r="10" fill="#f79e1b" />
                        <path d="M28 9.65a10 10 0 0 1 0 16.7 10 10 0 0 1 0-16.7z" fill="#ff5f00" />
                    </svg>
                </div>
                <p>{t.secureBody}</p>
            </div>
        </section>
    );
}
