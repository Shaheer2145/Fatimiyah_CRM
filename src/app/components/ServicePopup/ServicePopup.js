'use client';

import Image from '../SiteImage';
import { X } from 'lucide-react';
import styles from './ServicePopup.module.css';

export default function ServicePopup({ dialogRef, service }) {
    return <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="service-popup-title" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {service && <div className={service.image ? 'relative grid min-h-[560px] grid-cols-[55%_45%] max-[700px]:min-h-0 max-[700px]:grid-cols-1' : 'relative block'}>
            <div className="flex flex-col justify-between gap-10 p-12 max-[700px]:gap-7 max-[700px]:px-6 max-[700px]:pt-14 max-[700px]:pb-7">
                <div className="flex flex-col gap-6 max-[700px]:gap-4">
                    <p className="text-[16px] font-semibold uppercase leading-[1.4] text-[#d0474f]">{service.eyebrow || 'Our Services'} <span aria-hidden="true">→</span></p>
                    <h2 className="text-[24px] font-medium leading-[1.25] text-[#2b2b2b]" id="service-popup-title">{service.popupTitle || service.title}</h2>
                    <p className="text-[16px] leading-[1.6] text-[#555]">{service.popupDescription || service.description}</p>
                </div>
                {service.stats && <div className="flex flex-wrap gap-6 border-t border-[#e5e7eb] pt-8 max-[700px]:pt-5">{service.stats.map(([value, label]) => <div className="flex flex-col gap-1 [&+div]:border-l [&+div]:border-[#e5e7eb] [&+div]:pl-6" key={label}><strong className="text-[28px] font-bold leading-[1.2] text-[#174c63]">{value}</strong><span className="text-[12px] uppercase text-[#555]">{label}</span></div>)}</div>}
            </div>
            {service.image && <Image src={service.image} alt="" width={864} height={1120} sizes="(max-width: 700px) 90vw, 432px" className="h-full min-h-[560px] w-full object-cover max-[700px]:h-[240px] max-[700px]:min-h-0" />}
            <form method="dialog" className="absolute top-3 right-3 z-[1]"><button type="submit" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-[#174c63] text-white focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#d0474f]" aria-label="Close service details"><X size={22} aria-hidden="true" /></button></form>
        </div>}
    </dialog>;
}
