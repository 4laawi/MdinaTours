import Link from 'next/link';
import type { PayCopy, PayLang } from './copy';
import styles from './Pay.module.css';

export default function Support({ t, lang }: { t: PayCopy; lang: PayLang }) {
    return (
        <div className={styles.help}>
            {t.support}
            <br />
            <a href="https://wa.me/212724114775">WhatsApp +212 724 114 775</a>
            {' · '}
            <a href="mailto:booking@mdinatours.com">booking@mdinatours.com</a>
            <br />
            <Link href={`/${lang}/terms`} prefetch={false}>{t.terms}</Link>
        </div>
    );
}
