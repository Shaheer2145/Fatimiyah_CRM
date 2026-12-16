'use client';

import { useEffect } from 'react';

const contentSelector = 'main section, main article';

function getElements(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return [];

    const elements = [...root.querySelectorAll(contentSelector)];
    if (root.nodeType === 1 && root.matches(contentSelector)) elements.unshift(root);

    return elements;
}

export default function SiteScrollAnimations() {
    useEffect(() => {
        if (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
            || !('IntersectionObserver' in window)
            || !document.body
        ) return;

        const animationFrames = new Set();
        const animationTimers = new Map();
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const element = entry.target;
                revealObserver.unobserve(element);

                const frame = window.requestAnimationFrame(() => {
                    animationFrames.delete(frame);
                    if (!element.isConnected) return;

                    element.dataset.siteReveal = 'entering';

                    const timer = window.setTimeout(() => {
                        element.dataset.siteReveal = 'complete';
                        animationTimers.delete(element);
                    }, 760);
                    animationTimers.set(element, timer);
                });

                animationFrames.add(frame);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });

        const observeElement = (element) => {
            if (element.closest('[data-scroll-reveal]')) return;
            if (element.tagName === 'SECTION' && element.parentElement?.closest('section')) return;
            if (element.dataset.siteReveal) return;

            // Keep content visible as a safe default; animate only after an
            // intersection is confirmed so a missed observer never hides a page.
            element.dataset.siteReveal = 'pending';
            revealObserver.observe(element);
        };

        const scan = (root) => {
            getElements(root).forEach(observeElement);

            const mains = [];
            if (root.nodeType === 1 && root.matches('main')) mains.push(root);
            if (typeof root.querySelectorAll === 'function') mains.push(...root.querySelectorAll('main'));

            mains.forEach((main) => {
                [...main.children].forEach((child) => {
                    if (child.matches('section, article') || child.querySelector('section, article')) return;
                    observeElement(child);
                });
            });
        };

        const mutationObserver = new MutationObserver((records) => {
            records.forEach((record) => {
                record.addedNodes.forEach((node) => {
                    if (node.nodeType === 1) scan(node);
                });
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });
        scan(document.body);

        return () => {
            mutationObserver.disconnect();
            revealObserver.disconnect();
            animationFrames.forEach((frame) => window.cancelAnimationFrame(frame));
            animationTimers.forEach((timer) => window.clearTimeout(timer));
        };
    }, []);

    return null;
}
