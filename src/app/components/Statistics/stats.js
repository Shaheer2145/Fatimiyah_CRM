'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useInView, useReducedMotion } from 'framer-motion';
import styles from './stats.module.css';

function Counter({ value, visible, reducedMotion }) {
    const original = String(value ?? '');
    const match = original.match(/^\s*([\d,]+)(\+?)\s*$/);
    const target = match ? Number(match[1].replaceAll(',', '')) : null;
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!visible || target === null || reducedMotion) return;
        let frame;
        let start;
        const tick = (timestamp) => {
            if (start === undefined) start = timestamp;
            const progress = Math.min((timestamp - start) / 1600, 1);
            setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [visible, target, reducedMotion]);

    if (target === null) return original;
    const displayCount = visible && reducedMotion ? target : count;
    return <span aria-label={original}><span aria-hidden="true">{displayCount.toLocaleString('en-US')}{match[2]}</span></span>;
}

export default function Stats({ data }) {
    const sectionRef = useRef(null);
    const visible = useInView(sectionRef, { once: true, amount: 0.25 });
    const reducedMotion = useReducedMotion();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const docs = data?.populatedData?.docs || data?.selectedDocs || [];

    if (!docs.length) return null;

    return (
        <section ref={sectionRef} className={styles.statsSection} aria-label="Hospital statistics">
            <div className={styles.statsWrapper}>
                {docs.map((item, index) => {
                    const stat = item?.value || item;
                    const icon = stat.icon?.url ? `${baseUrl}${stat.icon.url}` : stat.icon;
                    return (
                        <div key={stat.id || index} className={styles.statCard}>
                            {icon && <div className={styles.iconBox}><Image src={icon} alt="" width={83} height={83} unoptimized /></div>}
                            <p className={styles.statNumber}><Counter value={stat.value} visible={visible} reducedMotion={reducedMotion} /></p>
                            <p className={styles.statLabel}>{stat.title || stat.name}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
