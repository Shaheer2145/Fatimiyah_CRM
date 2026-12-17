'use client';

import Image from '../SiteImage';
import Link from 'next/link';
import { X } from 'lucide-react';
import HeartbeatIcon from '../HeartbeatIcon';
import overviewImage from '../../assets/department-overview.png';
import styles from './DepartmentPopup.module.css';

const physicians = [
    ['AM', 'Dr. Pyar Ali (FCPS)'], ['SK', 'Dr. Arjan Kumar (FCPS)'],
    ['HA', 'Dr. Tahira Naqvi'], ['MB', 'Dr. Huda Naim (FCPS)'],
];
const specialists = [
    ['AM', 'Dr. Ali Asghar (MRCP, FACE, FRCP)'], ['SK', 'Dr. Asad Abbas (MS)'],
    ['HA', 'Dr. Sabiha Bano (FCPS)'], ['MB', 'Dr. Huda Naim (FCPS)'],
];
const stats = [['2006', 'Established'], ['24/7', 'Emergency Care'], ['15+', 'Specialists'], ['50+', 'Cardiac Beds']];

function Team({ title, members }) {
    return <section className="border-t border-[#e5e7eb] p-8 max-[700px]:p-5">
        <h3 className="mb-4 text-[24px] font-medium leading-[1.4] max-[700px]:text-[20px]">{title}</h3>
        <ul className="grid list-none grid-cols-4 gap-4 p-0 max-[700px]:grid-cols-2">{members.map(([initials, name], index) => <li className="flex min-w-0 flex-col items-start gap-3 rounded-xl border border-[#e5e7eb] p-5 text-[16px] font-semibold leading-[1.4] shadow-[0_2px_5px_#0000000d] max-[380px]:p-[14px] max-[380px]:text-[14px]" key={name}>
            <span className={`grid h-16 w-16 place-items-center rounded-full font-[family-name:var(--font-inter)] text-[20px] font-bold text-white ${index === 3 ? 'bg-[#d0474f]' : 'bg-[#174c63]'}`} aria-hidden="true">{initials}</span>
            <span>{name}</span>
        </li>)}</ul>
    </section>;
}

export default function DepartmentPopup({ dialogRef, selectedDepartment }) {
    const hasCardSummary = selectedDepartment !== null && typeof selectedDepartment === 'object';
    const departmentName = hasCardSummary ? selectedDepartment.title : selectedDepartment;
    const overviewText = hasCardSummary
        ? selectedDepartment.description || 'Department information will be available soon.'
        : `Sample details shown for ${departmentName}; department-specific content will be updated later.`;
    const careDetails = hasCardSummary
        ? 'Further care information for this department will be updated soon.'
        : 'Diagnosis and treatment of common illnesses, chronic diseases such as diabetes and hypertension, and other medical conditions affecting adults, along with nutritional counselling, lifestyle counselling, and overall healthcare, including mental health and geriatric care.';
    const serviceDetails = hasCardSummary
        ? 'Department-specific services will be updated soon.'
        : 'Services Included: In-Patient Department (IPD), Out-Patient Department (Clinics).';

    return <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="department-dialog-title" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="flex min-h-[65px] items-center justify-between border-b border-[#e5e7eb] px-8 py-4 max-[700px]:p-5">
            <h2 id="department-dialog-title" className="text-[16px] font-medium">Department Details</h2>
            <form method="dialog"><button className="grid cursor-pointer place-items-center border-0 bg-transparent p-1 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#174c63]" aria-label="Close department details"><X size={26} strokeWidth={1} aria-hidden="true" /></button></form>
        </div>
        <>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,391px)] gap-8 p-8 max-[700px]:grid-cols-1 max-[700px]:gap-6 max-[700px]:px-5 max-[700px]:py-6">
            <div className="flex min-w-0 flex-col items-start gap-5 text-[16px] leading-[1.5] text-[#555]">
                <div><p className="flex items-center gap-[5px] text-[14px] font-semibold uppercase text-[#d0474f] [&_svg]:h-auto [&_svg]:w-[27px]">Department Overview <HeartbeatIcon /></p><h3 className="mt-3 text-[24px] font-medium leading-[1.4] text-[#2b2b2b]">{departmentName || 'Internal Medicine'}</h3></div>
                <p className="text-[12px] text-[#555]">{overviewText}</p>
                <p>{careDetails}</p>
                <p>{serviceDetails}</p>
                <ul className="flex list-none flex-wrap gap-x-0 gap-y-3 p-0">{stats.map(([value, label]) => <li className="flex flex-col border-l border-[#e5e7eb] px-[14px] first:border-0 first:pl-0 max-[380px]:px-[9px]" key={label}><strong className="text-[24px] font-semibold text-[#174c63]">{value}</strong><span className="text-[11px] uppercase">{label}</span></li>)}</ul>
                <Link href="/schedule" className="flex min-h-[49px] w-[min(255px,100%)] items-center justify-center rounded-lg bg-[#09b200] text-[13px] font-semibold text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#174c63]">Book Your Visit</Link>
                <p className="text-[12px]">From the first appointment to the last follow-up, we keep things simple and on time.</p>
            </div>
            <Image src={overviewImage} alt="" className="h-[370px] w-full rounded-[15px] object-cover max-[700px]:h-auto max-[700px]:max-h-[300px]" sizes="(max-width: 700px) 90vw, 391px" />
            </div>
            <Team title="Meet Our Physicians:" members={physicians} />
            <Team title="Meet Our Diabetologists / Endocrinologists:" members={specialists} />
        </>
    </dialog>;
}
