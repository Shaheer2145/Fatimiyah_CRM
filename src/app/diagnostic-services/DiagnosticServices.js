'use client';

import { useRef, useState } from 'react';
import HeartbeatIcon from '../components/HeartbeatIcon';
import InfoCard from '../components/InfoCard/InfoCard';
import ServicePopup from '../components/ServicePopup/ServicePopup';
import VisitCTA from '../components/VisitCTA/VisitCTA';
import { servicePopupData } from './servicePopupData';

export default function DiagnosticServices({ services, intro, cta, ctaActions }) {
    const [selected, setSelected] = useState(null);
    const dialogRef = useRef(null);

    return <>
        <section className="bg-[#fbfcfd] px-16 py-20 max-[768px]:px-6 max-[768px]:py-12 max-[580px]:px-4 max-[580px]:py-10" aria-labelledby="specialties-title">
            <div className="mx-auto max-w-[1792px]">
                <div className="mb-12 flex flex-col items-center gap-3 text-center max-[768px]:mb-8">
                    <p className="flex items-center text-[20px] font-semibold uppercase leading-[1.5] text-[#d0474f] max-[768px]:text-[16px]">{intro.find((block) => block.tag === 'h4')?.text}<HeartbeatIcon /></p>
                    <h2 id="specialties-title" className="text-[clamp(30px,2.5vw,48px)] font-semibold leading-[1.25] text-[#2b2b2b]">{intro.find((block) => block.tag === 'h2')?.text}</h2>
                    <p className="max-w-[800px] text-[16px] leading-[1.5] text-[#555]">{intro.find((block) => block.tag === 'paragraph')?.text}</p>
                </div>
                <div className="grid grid-cols-3 gap-8 max-[1100px]:grid-cols-2 max-[1100px]:gap-6 max-[580px]:grid-cols-1 max-[580px]:gap-4">{services.map((service) => <InfoCard key={service.id || service.title} title={service.title} description={service.description} icon={service.icon} variant="service" onAction={() => { setSelected({ ...service, ...servicePopupData[service.id] }); dialogRef.current?.showModal(); }} />)}</div>
            </div>
        </section>
        <VisitCTA title={cta.find((block) => block.tag === 'h2')?.text} description={cta.find((block) => block.tag === 'paragraph')?.text} actions={ctaActions} />
        <ServicePopup dialogRef={dialogRef} service={selected} />
    </>;
}
