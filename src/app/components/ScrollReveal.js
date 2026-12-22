'use client';

import { useEffect, useRef, useState } from 'react';

/** Reveals below-the-fold content once, while keeping the server-rendered page visible. */
export default function ScrollReveal({
    as: Tag = 'div',
    children,
    className = '',
    transitionClassName = 'transition-[opacity,translate] duration-700 ease-out',
    ...elementProps
}) {
    const elementRef = useRef(null);
    const [hasEntered, setHasEntered] = useState(false);

    useEffect(() => {
        const element = elementRef.current;
        if (!element || !('IntersectionObserver' in window)) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const bounds = element.getBoundingClientRect();
        if (bounds.bottom <= 0) {
            const frame = requestAnimationFrame(() => setHasEntered(true));
            return () => cancelAnimationFrame(frame);
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setHasEntered(true);
            observer.disconnect();
        }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={elementRef}
            {...elementProps}
            data-scroll-reveal=""
            data-scroll-reveal-state={hasEntered ? 'entering' : undefined}
            className={`${transitionClassName} ${className}`}
        >
            {children}
        </Tag>
    );
}
