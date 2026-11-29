import React from 'react';
import Image from 'next/image';
import { Camera } from '@phosphor-icons/react/dist/ssr';
import styles from './DesertTripGallery.module.css';

export interface DesertGalleryItem {
    id: string;
    src?: string;
    alt: string;
    caption: string;
    slotLabel: string;
}

interface DesertTripGalleryProps {
    lang: string;
    items?: DesertGalleryItem[];
}

export const DEFAULT_DESERT_GALLERY_ITEMS_EN: DesertGalleryItem[] = [
    {
        id: 'ait-benhaddou',
        src: '/img/Ait Benhaddou.jpg',
        slotLabel: 'Aït Benhaddou stop',
        alt: 'Aït Benhaddou earthen kasbah along the Marrakech to Merzouga private driver route',
        caption: 'Stop at Aït Benhaddou on the road from Marrakech toward Skoura.',
    },
    {
        id: 'skoura-overnight',
        src: undefined,
        slotLabel: 'Photo slot: Skoura overnight (Riad Aman Skoura)',
        alt: 'Riad Aman Skoura overnight stop in Skoura',
        caption: 'Overnight stay in Skoura, including Riad Aman Skoura for a recent late holiday booking.',
    },
    {
        id: 'dades-gorges',
        src: '/a-mdiinatours/Dades Gorges.webp',
        slotLabel: 'Dadès Gorges photo stop',
        alt: 'Winding mountain road at Dadès Gorges between Skoura and Merzouga',
        caption: 'Photo stop overlooking the switchbacks at Dadès Gorges on the drive toward Merzouga.',
    },
    {
        id: 'erg-chebbi-handoff',
        src: '/a-mdiinatours/camp/Prado handoff le désert au coucher du soleil.webp',
        slotLabel: 'Erg Chebbi 4x4 Toyota Prado handoff',
        alt: 'White 4x4 Toyota Prado on the Erg Chebbi dunes in Merzouga at sunset',
        caption: "The camp's 4x4 Toyota Prado on the Erg Chebbi dunes after taking over from our Mercedes Vito.",
    },
    {
        id: 'camp-courtyard',
        src: '/a-mdiinatours/camp/camp7.jpg',
        slotLabel: 'Desert camp courtyard facing Erg Chebbi',
        alt: 'Desert camp courtyard and lounge tents facing the Erg Chebbi dunes in Merzouga',
        caption: 'Outdoor lounge and walkway looking directly toward the Erg Chebbi dunes.',
    },
    {
        id: 'imperial-glory-tent',
        src: '/a-mdiinatours/camp/camp-011.jpg',
        slotLabel: 'Imperial Glory Lodges tent bedroom',
        alt: 'Private bedroom tent inside Imperial Glory Lodges at Erg Chebbi, Merzouga',
        caption: 'Private tent bedroom at Imperial Glory Lodges in Erg Chebbi.',
    },
    {
        id: 'camp-suite',
        src: '/a-mdiinatours/camp/CAMP_RROOM.webp',
        slotLabel: 'Luxury desert tent suite',
        alt: 'Spacious desert camp tent suite with bed, seating area, rugs, and bathroom entrance',
        caption: 'Tent suite interior with seating area and private bathroom access.',
    },
    {
        id: 'camp-bathroom',
        src: '/a-mdiinatours/camp/CAMP-tent-toilet.webp',
        slotLabel: 'En-suite desert tent bathroom',
        alt: 'Private en-suite desert tent bathroom with soaking tub, sink, and robes',
        caption: 'En-suite bathroom inside the desert camp.',
    },
];

export const DEFAULT_DESERT_GALLERY_ITEMS_FR: DesertGalleryItem[] = [
    {
        id: 'ait-benhaddou',
        src: '/img/Ait Benhaddou.jpg',
        slotLabel: 'Arrêt à Aït Benhaddou',
        alt: 'Ksar d’Aït Benhaddou sur la route Marrakech vers Merzouga avec chauffeur privé',
        caption: 'Arrêt à Aït Benhaddou sur la route entre Marrakech et Skoura.',
    },
    {
        id: 'skoura-overnight',
        src: undefined,
        slotLabel: 'Emplacement photo : Nuit à Skoura (Riad Aman Skoura)',
        alt: 'Étape de nuit à Riad Aman Skoura',
        caption: 'Nuit à Skoura, dont Riad Aman Skoura réservé lors d’une demande tardive en haute saison.',
    },
    {
        id: 'dades-gorges',
        src: '/a-mdiinatours/Dades Gorges.webp',
        slotLabel: 'Arrêt photo aux Dadès Gorges',
        alt: 'Route en lacets aux Dadès Gorges entre Skoura et Merzouga',
        caption: 'Arrêt photo au-dessus des lacets des Dadès Gorges en direction de Merzouga.',
    },
    {
        id: 'erg-chebbi-handoff',
        src: '/a-mdiinatours/camp/Prado handoff le désert au coucher du soleil.webp',
        slotLabel: 'Relais 4x4 Toyota Prado à Erg Chebbi',
        alt: '4x4 Toyota Prado blanc sur les dunes d’Erg Chebbi à Merzouga en fin de journée',
        caption: 'Le 4x4 Toyota Prado du campement sur les dunes d’Erg Chebbi après le relais avec notre Mercedes Vito.',
    },
    {
        id: 'camp-courtyard',
        src: '/a-mdiinatours/camp/camp7.jpg',
        slotLabel: 'Cour du campement face à Erg Chebbi',
        alt: 'Espace extérieur du campement face aux dunes d’Erg Chebbi à Merzouga',
        caption: 'Espace détente du campement tourné vers les dunes d’Erg Chebbi.',
    },
    {
        id: 'imperial-glory-tent',
        src: '/a-mdiinatours/camp/camp-011.jpg',
        slotLabel: 'Chambre sous tente à Imperial Glory Lodges',
        alt: 'Chambre sous tente privée à Imperial Glory Lodges à Erg Chebbi, Merzouga',
        caption: 'Chambre sous tente privée à Imperial Glory Lodges à Erg Chebbi.',
    },
    {
        id: 'camp-suite',
        src: '/a-mdiinatours/camp/CAMP_RROOM.webp',
        slotLabel: 'Suite sous tente dans le désert',
        alt: 'Suite sous tente avec lit, coin salon, tapis et accès salle de bain',
        caption: 'Intérieur de la suite avec coin salon et accès salle de bain privée.',
    },
    {
        id: 'camp-bathroom',
        src: '/a-mdiinatours/camp/CAMP-tent-toilet.webp',
        slotLabel: 'Salle de bain privée au campement',
        alt: 'Salle de bain privée sous tente avec baignoire, vasque et peignoirs',
        caption: 'Salle de bain privée à l’intérieur du campement.',
    },
];

export default function DesertTripGallery({ lang, items }: DesertTripGalleryProps) {
    const isEn = lang === 'en';
    const galleryItems = items ?? (isEn ? DEFAULT_DESERT_GALLERY_ITEMS_EN : DEFAULT_DESERT_GALLERY_ITEMS_FR);

    return (
        <section className={styles.gallerySection} aria-labelledby="desert-gallery-heading">
            <div className={styles.galleryInner}>
                <div className={styles.galleryHeader}>
                    <h2 id="desert-gallery-heading">
                        {isEn ? 'Photos from the Marrakech to Merzouga route and camp' : 'Photos de la route Marrakech à Merzouga et du campement'}
                    </h2>
                    <p>
                        {isEn
                            ? 'Stops along the road and views from the camp transfer and tents at Erg Chebbi.'
                            : 'Étapes sur la route et aperçu du transfert en 4x4 et des tentes à Erg Chebbi.'}
                    </p>
                </div>

                <div className={styles.galleryGrid}>
                    {galleryItems.map((item) => (
                        <figure key={item.id} className={styles.galleryFigure}>
                            <div className={styles.imageFrame}>
                                {item.src ? (
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 720px) 100vw, 480px"
                                        className={styles.photo}
                                    />
                                ) : (
                                    <div
                                        className={styles.placeholder}
                                        role="img"
                                        aria-label={item.alt}
                                        data-alt-slot={item.alt}
                                    >
                                        <span className={styles.placeholderIcon} aria-hidden="true">
                                            <Camera size={20} weight="regular" />
                                        </span>
                                        <span className={styles.slotTitle}>{item.slotLabel}</span>
                                    </div>
                                )}
                            </div>
                            <figcaption className={styles.caption}>{item.caption}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
