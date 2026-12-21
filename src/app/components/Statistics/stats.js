// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import Image from '../SiteImage';
// import { useInView, useReducedMotion } from 'framer-motion';

// function Counter({ value, visible, reducedMotion }) {
//     const original = String(value ?? '');
//     const match = original.match(/^\s*([\d,]+)(\+?)\s*$/);
//     const target = match ? Number(match[1].replaceAll(',', '')) : null;
//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         if (!visible || target === null || reducedMotion) return;
//         let frame;
//         let start;
//         const tick = (timestamp) => {
//             if (start === undefined) start = timestamp;
//             const progress = Math.min((timestamp - start) / 1600, 1);
//             setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
//             if (progress < 1) frame = requestAnimationFrame(tick);
//         };
//         frame = requestAnimationFrame(tick);
//         return () => cancelAnimationFrame(frame);
//     }, [visible, target, reducedMotion]);

//     if (target === null) return original;
//     const displayCount = visible && reducedMotion ? target : count;
//     return <span aria-label={original}><span aria-hidden="true">{displayCount.toLocaleString('en-US')}{match[2]}</span></span>;
// }

// export default function Stats({ data }) {
//     const sectionRef = useRef(null);
//     const visible = useInView(sectionRef, { once: true, amount: 0.25 });
//     const reducedMotion = useReducedMotion();
//     const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
//     const docs = data?.populatedData?.docs || data?.selectedDocs || [];

//     if (!docs.length) return null;

//     return (
//         <section ref={sectionRef} className="w-full px-16 pt-[72px] pb-20 max-[1200px]:px-8 max-[1200px]:py-16 max-[768px]:px-6 max-[768px]:pt-12 max-[768px]:pb-14 max-[360px]:px-4" aria-label="Hospital statistics">
//             <div className="mx-auto grid w-full max-w-[1660px] grid-cols-4 gap-6 max-[768px]:grid-cols-2 max-[768px]:gap-x-4 max-[768px]:gap-y-10">
//                 {docs.map((item, index) => {
//                     const stat = item?.value || item;
//                     const icon = stat.icon?.url ? `${baseUrl}${stat.icon.url}` : stat.icon;
//                     return (
//                         <div key={stat.id || index} className="flex min-w-0 flex-col items-center text-center">
//                             {icon && <div className="mb-6 flex h-[83px] w-[83px] items-center justify-center max-[768px]:mb-4 max-[768px]:h-16 max-[768px]:w-16"><Image className="h-full w-full object-contain" src={icon} alt="" width={83} height={83} unoptimized /></div>}
//                             <p className="mb-3 text-[47px] font-extrabold leading-[1.2] text-[#174c63] tabular-nums max-[1200px]:text-[36px] max-[768px]:mb-2 max-[768px]:text-[clamp(25px,5vw,32px)] max-[360px]:text-[24px]"><Counter value={stat.value} visible={visible} reducedMotion={reducedMotion} /></p>
//                             <p className="text-[17px] leading-[1.4] tracking-[1.2px] text-[#888] uppercase max-[1200px]:text-[14px] max-[768px]:text-[12px] max-[768px]:tracking-[.6px]">{stat.title || stat.name}</p>
//                         </div>
//                     );
//                 })}
//             </div>
//         </section>
//     );
// }




'use client';

import { useEffect, useRef, useState } from 'react';
import Image from '../SiteImage';
import { useInView, useReducedMotion } from 'framer-motion';
import patientServed from '../../assets/patientServed.png';
import screeningConducted from '../../assets/screeningConducted.png';
import procedurePerformed from '../../assets/procedurePerformed.png';
import years from '../../assets/years.png';




const STAT_ICONS = {
    'patientServed.png': patientServed,
    'screeningConducted.png': screeningConducted,
    'procedurePerformed.png': procedurePerformed,
    'years.png': years,
};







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
            setCount(
                Math.round(target * (1 - Math.pow(1 - progress, 3)))
            );

            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            }
        };

        frame = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frame);
    }, [visible, target, reducedMotion]);

    if (target === null) return original;

    const displayCount = visible && reducedMotion ? target : count;

    return (
        <span aria-label={original}>
            <span aria-hidden="true">
                {displayCount.toLocaleString('en-US')}
                {match[2]}
            </span>
        </span>
    );
}

export default function Stats({ data }) {
    const sectionRef = useRef(null);
    const visible = useInView(sectionRef, {
        once: true,
        amount: 0.25,
    });
    const reducedMotion = useReducedMotion();

    const docs = data?.populatedData?.docs || data?.selectedDocs || [];

    if (!docs.length) return null;

    return (
        <section
            ref={sectionRef}
            className="w-full px-16 pt-[72px] pb-20 max-[1200px]:px-8 max-[1200px]:py-16 max-[768px]:px-6 max-[768px]:pt-12 max-[768px]:pb-14 max-[360px]:px-4"
            aria-label="Hospital statistics"
        >
            <div className="mx-auto grid w-full max-w-[1660px] grid-cols-4 gap-6 max-[768px]:grid-cols-2 max-[768px]:gap-x-4 max-[768px]:gap-y-10">
                {docs.map((item, index) => {
                    const stat = item?.value || item;
                    const icon = STAT_ICONS[stat.icon?.filename];

                    return (
                        <div
                            key={stat.id || index}
                            className="flex min-w-0 flex-col items-center text-center"
                        >
                            {icon && (
                                <div className="mb-6 flex h-[83px] w-[83px] items-center justify-center max-[768px]:mb-4 max-[768px]:h-16 max-[768px]:w-16">
                                    <Image
                                        className="h-full w-full object-contain"
                                        src={icon}
                                        alt=""
                                        width={83}
                                        height={83}
                                    />
                                </div>
                            )}

                            <p className="mb-3 text-[47px] font-extrabold leading-[1.2] text-[#174c63] tabular-nums max-[1200px]:text-[36px] max-[768px]:mb-2 max-[768px]:text-[clamp(25px,5vw,32px)] max-[360px]:text-[24px]">
                                <Counter
                                    value={stat.value}
                                    visible={visible}
                                    reducedMotion={reducedMotion}
                                />
                            </p>

                            <p className="text-[17px] leading-[1.4] tracking-[1.2px] text-[#888] uppercase max-[1200px]:text-[14px] max-[768px]:text-[12px] max-[768px]:tracking-[.6px]">
                                {stat.title || stat.name}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
