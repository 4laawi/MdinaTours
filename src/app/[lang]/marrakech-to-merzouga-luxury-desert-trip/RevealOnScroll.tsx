"use client";

import { useEffect, useRef } from 'react';

interface RevealOnScrollProps {
    children: React.ReactNode;
    className?: string;
}

export default function RevealOnScroll({ children, className }: RevealOnScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (targets.length === 0) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
            return;
        }

        const revealInOrAboveViewport = () => {
            const thresholdY = window.innerHeight * 0.96;
            targets.forEach((el) => {
                if (el.getAttribute('data-revealed') === 'true') return;
                const rect = el.getBoundingClientRect();
                if (rect.top <= thresholdY) {
                    el.setAttribute('data-revealed', 'true');
                }
            });
        };

        // Mark everything already in or above viewport before arming CSS hidden state
        revealInOrAboveViewport();
        document.documentElement.classList.add('js-reveal-armed');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                        entry.target.setAttribute('data-revealed', 'true');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
        );

        targets.forEach((el) => {
            if (el.getAttribute('data-revealed') !== 'true') {
                observer.observe(el);
            }
        });

        window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
        window.addEventListener('resize', revealInOrAboveViewport, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', revealInOrAboveViewport);
            window.removeEventListener('resize', revealInOrAboveViewport);
            document.documentElement.classList.remove('js-reveal-armed');
        };
    }, []);

    return (
        <div ref={containerRef} className={className}>
            {children}
        </div>
    );
}
