"use client";

import Image from 'next/image';
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type Variants,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import styles from './image-slider-card-shadcnui.module.css';

export interface LodgeSlide {
    id: number | string;
    image: string;
    alt?: string;
    title: string;
    description: string;
}

interface ImageSliderCardProps {
    slides?: LodgeSlide[];
    ariaLabel?: string;
}

const DEFAULT_SLIDES: LodgeSlide[] = [
    {
        id: 1,
        image: '/a-mdiinatours/camp/camp_tent01.jpg',
        alt: 'Luxury lodge tent entrance at Imperial Glory Lodges in Erg Chebbi, Merzouga',
        title: 'Private Lodge Entrance',
        description: 'Thatched luxury lodge tent set directly on the Erg Chebbi sand.',
    },
    {
        id: 2,
        image: '/a-mdiinatours/camp/camp-011.jpg',
        alt: 'Private tent bedroom inside Imperial Glory Lodges at Erg Chebbi, Merzouga',
        title: 'Private Tent Bedroom',
        description: 'Private bedroom tent inside Imperial Glory Lodges with Berber textiles.',
    },
    {
        id: 3,
        image: '/a-mdiinatours/camp/CAMP-tent-toilet.webp',
        alt: 'Private en-suite desert tent bathroom with soaking tub, sink, and robes',
        title: 'En-Suite Bathroom',
        description: 'Private en-suite bathroom with soaking tub, sink, and robes.',
    },
    {
        id: 4,
        image: '/a-mdiinatours/camp/CAMP_RROOM.webp',
        alt: 'Desert camp tent suite lounge with seating cushions, tea table, and Berber rugs',
        title: 'Tent Suite Lounge',
        description: 'Spacious tent suite interior with floor seating, rugs, and bathroom access.',
    },
];

export function ImageSliderCard({
    slides = DEFAULT_SLIDES,
    ariaLabel = 'Imperial Glory Lodges photo gallery',
}: ImageSliderCardProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const shouldReduceMotion = useReducedMotion();

    const headingId = useId();
    const descriptionId = useId();
    const tablistId = useId();

    const slideCount = slides.length;
    const activeSlide = slides[currentIndex] ?? slides[0];

    const imageVariants = useMemo((): Variants => {
        if (shouldReduceMotion) {
            return {
                enter: { opacity: 0 },
                center: { opacity: 1 },
                exit: { opacity: 0 },
            };
        }
        return {
            enter: { opacity: 0, scale: 0.985 },
            center: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 1.015 },
        };
    }, [shouldReduceMotion]);

    const paginate = (newDirection: number) => {
        setCurrentIndex((prevIndex) => {
            const nextIndex = prevIndex + newDirection;
            if (nextIndex < 0) return slideCount - 1;
            if (nextIndex >= slideCount) return 0;
            return nextIndex;
        });
    };

    const goToSlide = (index: number) => {
        if (index === currentIndex) return;
        setCurrentIndex(index);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        switch (event.key) {
            case 'ArrowLeft': {
                event.preventDefault();
                paginate(-1);
                break;
            }
            case 'ArrowRight': {
                event.preventDefault();
                paginate(1);
                break;
            }
            case 'Home': {
                event.preventDefault();
                goToSlide(0);
                break;
            }
            case 'End': {
                event.preventDefault();
                goToSlide(slideCount - 1);
                break;
            }
            default:
                break;
        }
    };

    if (!activeSlide) return null;

    return (
        <div
            className={styles.card}
            role="group"
            aria-roledescription="carousel"
            aria-label={ariaLabel}
            aria-live="polite"
            aria-atomic="true"
            tabIndex={0}
            onKeyDown={handleKeyDown}
        >
            <div className={styles.viewport}>
                <AnimatePresence initial={false} mode="wait">
                    <motion.div
                        key={activeSlide.id}
                        variants={imageVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.35,
                            ease: 'easeInOut',
                        }}
                        className={styles.slideLayer}
                    >
                        <Image
                            src={activeSlide.image}
                            alt={activeSlide.alt || activeSlide.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 780px"
                            className={styles.slideImage}
                        />
                    </motion.div>
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => paginate(-1)}
                    className={`${styles.navButton} ${styles.prevButton}`}
                    aria-label="Previous slide"
                >
                    <ChevronLeft className={styles.navIcon} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    onClick={() => paginate(1)}
                    className={`${styles.navButton} ${styles.nextButton}`}
                    aria-label="Next slide"
                >
                    <ChevronRight className={styles.navIcon} aria-hidden="true" />
                </button>

                <span className={styles.srOnly} role="status">
                    Slide {currentIndex + 1} of {slideCount}
                </span>
            </div>

            <div
                className={styles.content}
                role="tablist"
                aria-label="Slide navigation"
                id={tablistId}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={activeSlide.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
                        role="tabpanel"
                        aria-labelledby={headingId}
                        id={`slide-panel-${activeSlide.id}`}
                    >
                        <h3 id={headingId} className={styles.title}>
                            {activeSlide.title}
                        </h3>
                        <p id={descriptionId} className={styles.description}>
                            {activeSlide.description}
                        </p>
                    </motion.div>
                </AnimatePresence>

                <div className={styles.dots}>
                    {slides.map((slide, index) => {
                        const isActive = index === currentIndex;
                        return (
                            <button
                                key={slide.id}
                                type="button"
                                onClick={() => goToSlide(index)}
                                className={`${styles.dotButton} ${isActive ? styles.dotButtonActive : ''}`}
                                aria-label={`Go to slide ${index + 1}`}
                                role="tab"
                                aria-selected={isActive}
                                aria-controls={`slide-panel-${slide.id}`}
                                tabIndex={isActive ? 0 : -1}
                                id={`slide-tab-${slide.id}`}
                            >
                                <span className={styles.srOnly}>
                                    {slide.title} ({index + 1} of {slideCount})
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default ImageSliderCard;
