'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function Reveal({ as: Tag = 'div', className = '', onView = false, hover = '', children }) {
    const ref = useRef(null);
    const visible = useInView(ref, { once: true });
    const animation = onView
        ? `transition-[opacity,transform] duration-[600ms] ${visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`
        : 'motion-safe:animate-[heroTextIn_.6s_ease_both]';
    return <Tag ref={ref} className={`${className} ${animation} ${hover} motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none`}>{children}</Tag>;
}
