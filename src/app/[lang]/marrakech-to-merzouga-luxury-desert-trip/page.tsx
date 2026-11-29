import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';
import { ImageSliderCard, type LodgeSlide } from '@/components/ui/image-slider-card-shadcnui';
import { getAlternates, SCHEMA_ORGANIZATION_ID } from '@/lib/seo';
import { Language } from '@/lib/translations';
import RevealOnScroll from './RevealOnScroll';
import styles from './page.module.css';

const PAGE_PATH = '/marrakech-to-merzouga-luxury-desert-trip';

export async function generateStaticParams() {
    return [{ lang: 'en' }, { lang: 'fr' }];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;

    if (lang === 'es') {
        return { title: 'Not Found - Mdina Tours' };
    }

    const isEn = lang !== 'fr';
    const title = isEn
        ? 'Marrakech to Merzouga Luxury Desert Trip | Private Driver'
        : 'Voyage Désert de Luxe Marrakech à Merzouga | Chauffeur Privé';
    const description = isEn
        ? 'Private driver from Marrakech to Merzouga via Aït Benhaddou, Skoura and Dadès Gorges, ending at a luxury Erg Chebbi camp. Fixed price, WhatsApp quote.'
        : 'Chauffeur privé de Marrakech à Merzouga via Aït Benhaddou, Skoura et Dadès Gorges jusqu’à un camp de luxe à Erg Chebbi. Tarif fixe sur WhatsApp.';
    const url = `https://mdinatours.com/${lang}${PAGE_PATH}`;

    return {
        title,
        description,
        alternates: getAlternates(lang, PAGE_PATH),
        openGraph: {
            title,
            description,
            url,
            siteName: 'MdinaTours',
            images: [
                {
                    url: 'https://mdinatours.com/a-mdiinatours/camp/Prado%20handoff%20le%20d%C3%A9sert%20au%20coucher%20du%20soleil.webp',
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: isEn ? 'en_US' : 'fr_FR',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [
                'https://mdinatours.com/a-mdiinatours/camp/Prado%20handoff%20le%20d%C3%A9sert%20au%20coucher%20du%20soleil.webp',
            ],
        },
    };
}

interface JourneyStop {
    id: string;
    meta: string;
    title: string;
    body: string;
    photo?: string;
    alt?: string;
}

export default async function MarrakechToMerzougaDesertTripPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    if (lang !== 'en' && lang !== 'fr') {
        notFound();
    }

    const language = lang as Language;
    const isEn = language === 'en';
    const getPath = (path: string) =>
        language === 'en' && path === '/' ? '/' : `/${language}${path === '/' ? '' : path}`;

    const whatsappMsg = isEn
        ? 'Hello MdinaTours, I would like a fixed quote for the Marrakech to Merzouga Luxury Desert Trip with private driver via Aït Benhaddou, Skoura and Dadès Gorges.'
        : 'Bonjour MdinaTours, je souhaite un devis fixe pour le trajet privé Marrakech vers Merzouga via Aït Benhaddou, Skoura et Dadès Gorges.';
    const whatsappHref = `https://wa.me/212724114775?text=${encodeURIComponent(whatsappMsg)}`;

    const h1Text = isEn
        ? 'Marrakech to Merzouga Luxury Desert Trip with Private Driver'
        : 'Voyage Désert de Luxe Marrakech à Merzouga avec Chauffeur Privé';

    const tripSchemaName = isEn
        ? 'Marrakech to Merzouga Luxury Desert Trip with Private Driver (via Aït Benhaddou, Skoura & Dadès Gorges)'
        : 'Voyage Désert de Luxe Marrakech à Merzouga avec Chauffeur Privé (via Aït Benhaddou, Skoura & Dadès Gorges)';

    const tripDescription = isEn
        ? 'Private driver from Marrakech to Merzouga via Aït Benhaddou, Skoura and Dadès Gorges, ending at a luxury Erg Chebbi camp. Fixed price, WhatsApp quote.'
        : 'Chauffeur privé de Marrakech à Merzouga via Aït Benhaddou, Skoura et Dadès Gorges jusqu’à un camp de luxe à Erg Chebbi. Tarif fixe sur WhatsApp.';

    const journeyStops: JourneyStop[] = isEn
        ? [
              {
                  id: 'ait-benhaddou',
                  meta: 'Stop 01 · About 3.5–4 h from Marrakech · 180–190 km',
                  title: 'Aït Benhaddou',
                  body: 'Your driver collects you at your Marrakech hotel or closest car-accessible riad gate with luggage assistance and crosses the High Atlas to Aït Benhaddou. Walk the earthen kasbah before continuing east.',
                  photo: '/img/Ait Benhaddou.jpg',
                  alt: 'Aït Benhaddou earthen kasbah along the Marrakech to Merzouga private driver route',
              },
              {
                  id: 'skoura',
                  meta: 'Stop 02 · About 1–1.5 h from Aït Benhaddou · 70–80 km · Overnight',
                  title: 'Skoura (Riad Aman Skoura)',
                  body: 'We stay overnight in the Skoura palm oasis—such as Riad Aman Skoura—rather than sleeping in Dadès Gorges. Your driver pulls over at safe scenic viewpoints along the road whenever you wish.',
                  photo: '/a-mdiinatours/camp/riad-aman-skoura.webp',
                  alt: 'Riad Aman Skoura courtyard pool surrounded by palm trees in Skoura',
              },
              {
                  id: 'dades-gorges',
                  meta: 'Stop 03 · About 1–1.5 h from Skoura · 70–90 km',
                  title: 'Dadès Gorges',
                  body: 'The next day, pause overlooking the Dadès Gorges switchbacks for photos before heading east. Share your own saved spots or photo references and your driver shapes the stops around them.',
                  photo: '/a-mdiinatours/Dades Gorges.webp',
                  alt: 'Winding mountain road at Dadès Gorges between Skoura and Merzouga',
              },
              {
                  id: 'merzouga',
                  meta: 'Stop 04 · About 4–4.5 h from Dadès Gorges · 250–270 km',
                  title: 'Merzouga & Erg Chebbi',
                  body: 'Continue across the desert plains to the edge of the Erg Chebbi dunes in Merzouga. You arrive before sunset to meet your camp transfer.',
                  photo: '/b-roll/merzouga.webp',
                  alt: 'Golden sand dunes of Erg Chebbi in Merzouga at the end of the Marrakech desert route',
              },
          ]
        : [
              {
                  id: 'ait-benhaddou',
                  meta: 'Étape 01 · Environ 3h30–4h de Marrakech · 180–190 km',
                  title: 'Aït Benhaddou',
                  body: 'Votre chauffeur vous retrouve à votre hôtel ou au point carrossable le plus proche de votre riad à Marrakech avec aide aux bagages, puis traverse le Haut Atlas vers Aït Benhaddou. Visitez le ksar avant de poursuivre vers l’est.',
                  photo: '/img/Ait Benhaddou.jpg',
                  alt: 'Ksar d’Aït Benhaddou sur la route Marrakech vers Merzouga avec chauffeur privé',
              },
              {
                  id: 'skoura',
                  meta: 'Étape 02 · Environ 1h–1h30 d’Aït Benhaddou · 70–80 km · Nuit sur place',
                  title: 'Skoura (Riad Aman Skoura)',
                  body: 'Nous passons la nuit dans la palmeraie de Skoura, notamment au Riad Aman Skoura, plutôt qu’aux Dadès Gorges. Le chauffeur marque des arrêts photo aux points de vue sûrs tout au long du trajet.',
                  photo: '/a-mdiinatours/camp/riad-aman-skoura.webp',
                  alt: 'Piscine et jardin de palmiers au Riad Aman Skoura',
              },
              {
                  id: 'dades-gorges',
                  meta: 'Étape 03 · Environ 1h–1h30 de Skoura · 70–90 km',
                  title: 'Dadès Gorges',
                  body: 'Le lendemain, faites une halte au-dessus des lacets des Dadès Gorges avant de prendre la route du désert. Montrez vos propres références photo et nous adaptons les arrêts.',
                  photo: '/a-mdiinatours/Dades Gorges.webp',
                  alt: 'Route en lacets aux Dadès Gorges entre Skoura et Merzouga',
              },
              {
                  id: 'merzouga',
                  meta: 'Étape 04 · Environ 4h–4h30 des Dadès Gorges · 250–270 km',
                  title: 'Merzouga & Erg Chebbi',
                  body: 'Poursuivez à travers les plaines désertiques jusqu’au pied des dunes d’Erg Chebbi à Merzouga. Vous arrivez avant le coucher du soleil pour le transfert vers le camp.',
                  photo: '/b-roll/merzouga.webp',
                  alt: 'Dunes d’Erg Chebbi à Merzouga en fin de journée',
              },
          ];

    const handoffSteps = isEn
        ? [
              {
                  num: '01',
                  title: 'Our Vito stops before the dunes',
                  desc: 'A regular road van does not drive onto Erg Chebbi sand.',
              },
              {
                  num: '02',
                  title: "The camp's Toyota Prado meets you",
                  desc: 'Your group and luggage transfer into the camp’s 4x4.',
              },
              {
                  num: '03',
                  title: 'You arrive at camp',
                  desc: 'Reach Imperial Glory Lodges among the dunes.',
              },
          ]
        : [
              {
                  num: '01',
                  title: 'Notre Vito s’arrête avant les dunes',
                  desc: 'Un van routier ne circule pas sur le sable d’Erg Chebbi.',
              },
              {
                  num: '02',
                  title: 'Le Toyota Prado du camp vous rejoint',
                  desc: 'Votre groupe et vos bagages passent dans le 4x4 du campement.',
              },
              {
                  num: '03',
                  title: 'Vous arrivez au campement',
                  desc: 'Rejoignez Imperial Glory Lodges au cœur des dunes.',
              },
          ];

    const campSlides: LodgeSlide[] = isEn
        ? [
              {
                  id: 1,
                  image: '/a-mdiinatours/camp/camp_tent01.jpg',
                  alt: 'Luxury lodge tent entrance at Imperial Glory Lodges in Erg Chebbi, Merzouga',
                  title: 'Private Lodge Entrance',
                  description: 'Private lodge tent set directly on the Erg Chebbi dunes.',
              },
              {
                  id: 2,
                  image: '/a-mdiinatours/camp/camp-011.jpg',
                  alt: 'Private tent bedroom inside Imperial Glory Lodges at Erg Chebbi, Merzouga',
                  title: 'Private Tent Bedroom',
                  description: 'Private bedroom tent at Imperial Glory Lodges with Berber textiles.',
              },
              {
                  id: 3,
                  image: '/a-mdiinatours/camp/CAMP-tent-toilet.webp',
                  alt: 'Private en-suite desert tent bathroom with soaking tub, sink, and robes',
                  title: 'En-Suite Bathroom',
                  description: 'Private en-suite bathroom with soaking tub and robes.',
              },
              {
                  id: 4,
                  image: '/a-mdiinatours/camp/CAMP_RROOM.webp',
                  alt: 'Desert camp tent suite lounge with seating cushions, tea table, and Berber rugs',
                  title: 'Tent Suite Lounge',
                  description: 'Tent suite interior with floor seating area, rugs, and bathroom access.',
              },
          ]
        : [
              {
                  id: 1,
                  image: '/a-mdiinatours/camp/camp_tent01.jpg',
                  alt: 'Entrée de tente privée à Imperial Glory Lodges à Erg Chebbi, Merzouga',
                  title: 'Entrée du Lodge',
                  description: 'Tente privée installée au pied des dunes d’Erg Chebbi.',
              },
              {
                  id: 2,
                  image: '/a-mdiinatours/camp/camp-011.jpg',
                  alt: 'Chambre sous tente privée à Imperial Glory Lodges à Erg Chebbi, Merzouga',
                  title: 'Chambre sous Tente',
                  description: 'Chambre privée à Imperial Glory Lodges avec textiles berbères.',
              },
              {
                  id: 3,
                  image: '/a-mdiinatours/camp/CAMP-tent-toilet.webp',
                  alt: 'Salle de bain privée sous tente avec baignoire, vasque et peignoirs',
                  title: 'Salle de Bain Privée',
                  description: 'Salle de bain privée avec baignoire et peignoirs.',
              },
              {
                  id: 4,
                  image: '/a-mdiinatours/camp/CAMP_RROOM.webp',
                  alt: 'Salon sous tente avec coussins, table basse et tapis berbères',
                  title: 'Salon de la Suite',
                  description: 'Intérieur de la suite avec coin salon, tapis et accès salle de bain.',
              },
          ];

    const includedItems = isEn
        ? [
              'Private air-conditioned vehicle reserved for your group',
              'Licensed English, French, and Arabic-speaking driver',
              'Fuel, highway tolls, parking, and driver expenses',
              'Marrakech hotel or riad-gate pickup with luggage help',
              'Pay daily in cash or by card (EUR, USD, MAD) — no deposit',
              "Free cancellation with 24+ hours' notice appreciated",
          ]
        : [
              'Véhicule privé climatisé réservé à votre groupe',
              'Chauffeur agréé parlant français, anglais et arabe',
              'Carburant, péages d’autoroute, parkings et frais du chauffeur',
              'Prise en charge hôtel ou porte de riad à Marrakech avec bagages',
              'Paiement quotidien en espèces ou carte (EUR, USD, MAD) sans acompte',
              'Annulation gratuite avec préavis de 24h+ apprécié',
          ];

    const paidSeparatelyItems = isEn
        ? [
              'Lunches and drinks along the route',
              'Monument entrance tickets',
              'Optional local guides',
          ]
        : [
              'Déjeuners et boissons sur la route',
              'Billets d’entrée aux monuments',
              'Guides locaux optionnels',
          ];

    const faqItems = isEn
        ? [
              {
                  q: 'Can a normal car drive to the Merzouga camps?',
                  a: "No. A regular road van does not drive onto the Erg Chebbi sand in Merzouga, so our Mercedes Vito stops before the dunes and the camp's 4x4 Toyota Prado picks you up from there.",
              },
              {
                  q: 'How do I get to a luxury camp in Erg Chebbi?',
                  a: "Your private driver takes you from Marrakech via Aït Benhaddou, an overnight stay in Skoura, and a photo stop at Dadès Gorges to the edge of the dunes, where the camp's 4x4 Toyota Prado meets you.",
              },
              {
                  q: 'Can I book a Merzouga camp late in peak season?',
                  a: 'Yes, depending on availability. A recent client booked late in a peak holiday period when many hotels were full, and we secured Riad Aman Skoura and Imperial Glory Lodges.',
              },
              {
                  q: 'Do I pay in advance?',
                  a: 'No. There is no upfront deposit, and you pay after each travel day in cash or by card (EUR, USD, or MAD).',
              },
          ]
        : [
              {
                  q: 'Une voiture classique peut-elle rouler jusqu’aux campements de Merzouga ?',
                  a: 'Non. Un van routier ne circule pas sur le sable d’Erg Chebbi à Merzouga : notre Mercedes Vito s’arrête avant les dunes et le 4x4 Toyota Prado du campement prend le relais.',
              },
              {
                  q: 'Comment rejoindre un campement de luxe à Erg Chebbi ?',
                  a: 'Votre chauffeur privé vous conduit de Marrakech via Aït Benhaddou, une nuit à Skoura et un arrêt photo aux Dadès Gorges jusqu’à l’entrée des dunes, où le 4x4 Toyota Prado du camp vous rejoint.',
              },
              {
                  q: 'Peut-on réserver un campement à Merzouga tardivement en haute saison ?',
                  a: 'Oui, selon les disponibilités. Un client récent a réservé tardivement en période de vacances alors que de nombreux hôtels étaient complets, et nous avons obtenu des places au Riad Aman Skoura et à Imperial Glory Lodges.',
              },
              {
                  q: 'Faut-il payer à l’avance ?',
                  a: 'Non. Aucun acompte n’est demandé et vous réglez après chaque journée en espèces ou par carte (EUR, USD ou MAD).',
              },
          ];

    const tripJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TouristTrip',
        name: tripSchemaName,
        description: tripDescription,
        url: `https://mdinatours.com/${language}${PAGE_PATH}`,
        touristType: isEn
            ? 'Private travelers, couples, families, and small groups'
            : 'Voyageurs privés, couples, familles et petits groupes',
        provider: {
            '@type': 'TravelAgency',
            '@id': SCHEMA_ORGANIZATION_ID,
            name: 'MdinaTours',
            telephone: '+212724114775',
        },
        itinerary: {
            '@type': 'ItemList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    item: { '@type': 'Place', name: 'Marrakech' },
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    item: { '@type': 'Place', name: 'Aït Benhaddou' },
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    item: { '@type': 'Place', name: 'Skoura' },
                },
                {
                    '@type': 'ListItem',
                    position: 4,
                    item: { '@type': 'Place', name: 'Dadès Gorges' },
                },
                {
                    '@type': 'ListItem',
                    position: 5,
                    item: { '@type': 'Place', name: 'Erg Chebbi, Merzouga' },
                },
            ],
        },
    };

    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqItems.map((item) => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a,
            },
        })),
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: isEn ? 'Home' : 'Accueil',
                item: language === 'en' ? 'https://mdinatours.com/' : 'https://mdinatours.com/fr',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: isEn ? 'Private Driver Marrakech' : 'Chauffeur Privé Marrakech',
                item: `https://mdinatours.com/${language}/private-driver-marrakech`,
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: isEn ? 'Marrakech to Merzouga Luxury Desert Trip' : 'Voyage Désert Marrakech à Merzouga',
                item: `https://mdinatours.com/${language}${PAGE_PATH}`,
            },
        ],
    };

    return (
        <div className={styles.editorialPage}>
            <Header slim={true} />

            <main>
                <RevealOnScroll>
                    {/* 1. HERO */}
                    <section className={styles.hero}>
                        <Image
                            src="/Sahara.webp"
                            alt={
                                isEn
                                    ? 'Luxury desert camp tents and woven rugs facing the Erg Chebbi dunes in Merzouga'
                                    : 'Tentes de campement de luxe et tapis berbères face aux dunes d’Erg Chebbi à Merzouga'
                            }
                            fill
                            priority
                            sizes="100vw"
                            className={styles.heroImage}
                        />
                        <div className={styles.heroScrim} aria-hidden="true" />
                        <div className={styles.heroInner}>
                            <h1 className={styles.h1}>{h1Text}</h1>
                            <p className={styles.heroLead}>
                                {isEn
                                    ? 'Via Aït Benhaddou, Skoura and Dadès Gorges, ending at a luxury camp in Erg Chebbi.'
                                    : 'Via Aït Benhaddou, Skoura et Dadès Gorges, jusqu’à un campement de luxe à Erg Chebbi.'}
                            </p>
                            <div className={styles.heroActionGroup}>
                                <TrackedWhatsAppLink
                                    href={whatsappHref}
                                    source="marrakech_merzouga_hero_whatsapp"
                                    className={styles.ctaButton}
                                >
                                    {isEn ? 'Get a fixed quote on WhatsApp' : 'Devis fixe sur WhatsApp'}
                                </TrackedWhatsAppLink>
                                <p className={styles.heroQuietNote}>
                                    {isEn
                                        ? 'No deposit. Pay after each travel day.'
                                        : 'Sans acompte. Paiement après chaque journée.'}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 2. THE JOURNEY */}
                    <section className={styles.journeySection} aria-labelledby="journey-heading">
                        <div className={styles.container}>
                            <div className={styles.journeyIntro} data-reveal="">
                                <span className={styles.eyebrow}>{isEn ? 'The Journey' : 'L’Itinéraire'}</span>
                                <h2 id="journey-heading" className={styles.sectionHeading}>
                                    {isEn
                                        ? 'Marrakech to Erg Chebbi, privately'
                                        : 'De Marrakech à Erg Chebbi, en privé'}
                                </h2>
                                <p className={styles.prose}>
                                    {isEn
                                        ? 'Run privately for couples, families, and small groups in your own vehicle and at your own pace, from Marrakech to Erg Chebbi.'
                                        : 'Un trajet privé pour couples, familles et petits groupes avec votre propre véhicule et votre rythme, de Marrakech à Erg Chebbi.'}
                                </p>
                            </div>

                            <ol className={styles.timeline}>
                                {journeyStops.map((stop, index) => {
                                    const hasPhoto = Boolean(stop.photo);
                                    const isReversed = hasPhoto && index % 2 === 1;
                                    const itemClasses = [
                                        styles.timelineItem,
                                        isReversed ? styles.timelineItemReversed : '',
                                    ]
                                        .filter(Boolean)
                                        .join(' ');

                                    return (
                                        <li key={stop.id} className={itemClasses} data-reveal="">
                                            {hasPhoto && stop.photo && (
                                                <div className={styles.timelineMedia}>
                                                    <Image
                                                        src={stop.photo}
                                                        alt={stop.alt || stop.title}
                                                        fill
                                                        loading="lazy"
                                                        sizes="(max-width: 900px) 100vw, 560px"
                                                        className={styles.photo}
                                                    />
                                                </div>
                                            )}
                                            <div className={styles.timelineBody}>
                                                <span className={styles.stopMeta}>{stop.meta}</span>
                                                <h3 className={styles.stopTitle}>{stop.title}</h3>
                                                <p className={styles.prose}>{stop.body}</p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>
                    </section>

                    {/* 3. THE LAST PART OF THE ROAD */}
                    <section className={styles.handoffSection} aria-labelledby="handoff-heading">
                        <div className={styles.container}>
                            <div className={styles.handoffGrid} data-reveal="">
                                <div className={styles.handoffMedia}>
                                    <Image
                                        src="/a-mdiinatours/camp/Prado handoff le désert au coucher du soleil.webp"
                                        alt={
                                            isEn
                                                ? "The camp's white 4x4 Toyota Prado on the Erg Chebbi dunes at sunset after taking over from our Mercedes Vito"
                                                : 'Le 4x4 Toyota Prado blanc du campement sur les dunes d’Erg Chebbi après le relais avec notre Mercedes Vito'
                                        }
                                        fill
                                        loading="lazy"
                                        sizes="(max-width: 900px) 100vw, 620px"
                                        className={styles.photo}
                                    />
                                </div>

                                <div>
                                    <span className={styles.eyebrow}>
                                        {isEn ? 'The Last Part of the Road' : 'Les Derniers Kilomètres'}
                                    </span>
                                    <h2 id="handoff-heading" className={styles.sectionHeading}>
                                        {isEn ? 'From Mercedes Vito to 4x4' : 'Du Mercedes Vito au 4x4'}
                                    </h2>
                                    <p className={styles.mutedProse}>
                                        {isEn
                                            ? 'We use a Mercedes Vito for most groups (other vehicles on request).'
                                            : 'Nous utilisons un Mercedes Vito pour la majorité des groupes (autres véhicules sur demande).'}
                                    </p>

                                    <ol className={styles.handoffSteps}>
                                        {handoffSteps.map((step) => (
                                            <li key={step.num} className={styles.handoffStep}>
                                                <span className={styles.stepIndex} aria-hidden="true">
                                                    {step.num}
                                                </span>
                                                <div>
                                                    <span className={styles.stepTitle}>{step.title}</span>
                                                    <span className={styles.stepDesc}>{step.desc}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. THE CAMP */}
                    <section className={styles.campSection} aria-labelledby="camp-heading">
                        <div className={styles.container}>
                            <div className={styles.campHeader} data-reveal="">
                                <span className={styles.eyebrow}>{isEn ? 'The Camp' : 'Le Campement'}</span>
                                <h2 id="camp-heading" className={styles.sectionHeading}>
                                    Imperial Glory Lodges
                                </h2>
                            </div>

                            <div className={styles.campSliderWrap} data-reveal="">
                                <ImageSliderCard
                                    slides={campSlides}
                                    ariaLabel={
                                        isEn
                                            ? 'Imperial Glory Lodges tent gallery'
                                            : 'Galerie des tentes Imperial Glory Lodges'
                                    }
                                />
                            </div>

                            <blockquote className={styles.pullQuote} data-reveal="">
                                {isEn
                                    ? '“A recent client booked late in a peak holiday period when many hotels were full; we secured Riad Aman Skoura and Imperial Glory Lodges.”'
                                    : '« Un client récent a réservé tardivement en pleine période de vacances alors que de nombreux hôtels étaient complets ; nous avons obtenu des places au Riad Aman Skoura et à Imperial Glory Lodges. »'}
                            </blockquote>
                        </div>
                    </section>

                    {/* 5. GOOD TO KNOW */}
                    <section className={styles.goodToKnowSection} aria-labelledby="good-to-know-heading">
                        <div className={styles.container}>
                            <div data-reveal="">
                                <span className={styles.eyebrow}>{isEn ? 'Good to Know' : 'Bon à Savoir'}</span>
                                <h2 id="good-to-know-heading" className={styles.sectionHeading}>
                                    {isEn ? 'What your quote covers' : 'Ce que couvre votre tarif'}
                                </h2>
                            </div>

                            <div className={styles.goodToKnowGrid} data-reveal="">
                                <div>
                                    <h3 className={styles.listHeading}>{isEn ? 'Included' : 'Inclus'}</h3>
                                    <ul className={styles.cleanList}>
                                        {includedItems.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className={styles.listHeading}>
                                        {isEn ? 'Paid separately' : 'Réglé séparément'}
                                    </h3>
                                    <ul className={styles.cleanList}>
                                        {paidSeparatelyItems.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <p className={styles.notForYou} data-reveal="">
                                <strong>{isEn ? 'Not for you if ' : 'À noter : '}</strong>
                                {isEn
                                    ? 'you prefer short daily rides or get severe motion sickness on mountain curves—even with stops, these drives are long and require patience.'
                                    : 'ce voyage demande de la patience sur de longues routes et ne convient pas si vous souhaitez des trajets courts ou souffrez fortement du mal des transports en montagne.'}
                            </p>
                        </div>
                    </section>

                    {/* 6. CLOSING CTA */}
                    <section className={styles.closingSection} aria-labelledby="closing-cta-heading">
                        <div className={styles.container}>
                            <div className={styles.closingInner} data-reveal="">
                                <h2 id="closing-cta-heading" className={styles.sectionHeading}>
                                    {isEn
                                        ? 'Get a fixed quote for your dates'
                                        : 'Obtenez un tarif fixe pour vos dates'}
                                </h2>
                                <p className={styles.closingLead}>
                                    {isEn
                                        ? 'Message us on WhatsApp with your travel dates, Marrakech pickup address, group size, luggage count, and any photo stop references. Pay after each travel day with no deposit.'
                                        : 'Envoyez vos dates, lieu de prise en charge à Marrakech, nombre de voyageurs, bagages et références photo sur WhatsApp. Réglez après chaque journée sans acompte.'}
                                </p>
                                <TrackedWhatsAppLink
                                    href={whatsappHref}
                                    source="marrakech_merzouga_bottom_whatsapp"
                                    className={`${styles.ctaButton} ${styles.closingButton}`}
                                >
                                    {isEn ? 'Get a fixed quote on WhatsApp' : 'Devis fixe sur WhatsApp'}
                                </TrackedWhatsAppLink>

                                <nav
                                    className={styles.relatedNav}
                                    aria-label={isEn ? 'Related routes' : 'Trajets associés'}
                                >
                                    <Link
                                        href={getPath('/transfers/marrakech-airport-transfer')}
                                        className={styles.relatedLink}
                                    >
                                        {isEn ? 'Marrakech Airport Transfer (RAK)' : 'Transfert Aéroport Marrakech (RAK)'}
                                    </Link>
                                    <Link href={getPath('/private-driver-marrakech')} className={styles.relatedLink}>
                                        {isEn ? 'Private Driver Marrakech' : 'Chauffeur Privé Marrakech'}
                                    </Link>
                                    <Link
                                        href={getPath('/transfers/fes-to-merzouga-transfer')}
                                        className={styles.relatedLink}
                                    >
                                        {isEn ? 'Fes to Merzouga Private Transfer' : 'Transfert Privé Fès vers Merzouga'}
                                    </Link>
                                </nav>
                            </div>
                        </div>
                    </section>

                    {/* 7. SHORT FAQ */}
                    <section className={styles.faqSection} aria-labelledby="faq-heading">
                        <div className={styles.container}>
                            <div data-reveal="">
                                <span className={styles.eyebrow}>{isEn ? 'Questions' : 'Questions'}</span>
                                <h2 id="faq-heading" className={styles.sectionHeading}>
                                    {isEn ? 'Frequently asked' : 'Questions fréquentes'}
                                </h2>
                            </div>

                            <div className={styles.faqList} data-reveal="">
                                {faqItems.map((item) => (
                                    <details key={item.q} className={styles.faqItem}>
                                        <summary className={styles.faqSummary}>{item.q}</summary>
                                        <p className={styles.faqAnswer}>{item.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>
                </RevealOnScroll>
            </main>

            <Footer lang={language} waveFill="#faf7f2" />
            <FloatingElements mobileOnly={true} whatsappMessage={whatsappMsg} />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(tripJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
        </div>
    );
}
