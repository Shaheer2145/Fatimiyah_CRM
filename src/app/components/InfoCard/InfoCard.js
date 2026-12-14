'use client';

import Image from '../SiteImage';
import Link from 'next/link';

export default function InfoCard({ title, description, icon, href, onAction, actionLabel = 'Learn More', variant = 'home' }) {
    const variants = {
        home: 'min-h-[320px] aspect-[1.06] max-[1200px]:min-h-[280px] max-[1200px]:aspect-auto max-[580px]:min-h-0',
        directory: 'min-h-[383px] shadow-[0_10px_15px_#0000000a] max-[580px]:min-h-0',
        service: 'min-h-[348px] justify-between gap-6 rounded-[16px] shadow-[0_4px_12px_#00000014] max-[768px]:min-h-[270px]',
        capability: 'min-h-[254px] rounded-xl shadow-[0_4px_14px_#174c6312] max-[580px]:min-h-0',
    };
    const heading = variant === 'capability' ? 'mb-[14px] text-[22px] max-[768px]:text-[24px]' : variant === 'directory' || variant === 'service' ? `${variant === 'service' ? 'mb-2' : 'mb-4'} text-[clamp(24px,2.1vw,40px)] max-[768px]:text-[26px]` : 'mb-4 text-[30px] max-[768px]:text-[24px]';
    const actionClass = `${variant === 'service' ? 'm-0 p-0' : 'mt-auto pt-6'} cursor-pointer border-0 bg-transparent font-[family-name:var(--font-poppins)] text-[16px] font-medium leading-[1.5] text-[#d0474f] no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]`;
    return <article className={`relative flex min-w-0 flex-col items-start bg-white ${variant === 'service' || variant === 'capability' ? 'p-7' : 'rounded-[10px] p-8'} transition-[transform,box-shadow] duration-200 hover:-translate-y-[5px] hover:shadow-[0_12px_28px_#174c631c] focus-within:-translate-y-[5px] focus-within:shadow-[0_12px_28px_#174c631c] max-[768px]:p-6 motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:focus-within:transform-none ${variants[variant] || ''}`}>
        {icon && <div className={`mb-5 flex h-12 shrink-0 items-center ${variant === 'service' ? 'w-12' : ''}`}><Image className="h-10 w-10 object-contain" src={icon} alt="" width={48} height={48} /></div>}
        <div className="w-full">
            <h3 className={`font-medium leading-[1.35] text-[#292929] ${heading}`}>{title}</h3>
            {description && <p className="text-[15px] leading-[1.6] text-[#555]">{description}</p>}
        </div>
        {href && <Link href={href} className={actionClass}>{actionLabel}<span aria-hidden="true"> →</span></Link>}
        {onAction && <button type="button" className={actionClass} onClick={onAction} aria-label={`${actionLabel} about ${title}`}>{actionLabel}<span aria-hidden="true"> →</span></button>}
    </article>;
}
