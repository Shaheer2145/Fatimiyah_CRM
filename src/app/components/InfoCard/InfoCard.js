'use client';

import Image from '../SiteImage';
import Link from 'next/link';
import { Apple, ClipboardCheck, Clock3, FileText, Folder, GraduationCap, Grid3X3, HandHeart, HeartPulse, Hospital, IdCard, ShieldCheck, Sparkles, Stethoscope, Syringe, TrendingUp, Users, UsersRound } from 'lucide-react';

const iconComponents = { handHeart: HandHeart, syringe: Syringe, apple: Apple, clipboardCheck: ClipboardCheck, stethoscope: Stethoscope, hospital: Hospital, heartPulse: HeartPulse, grid: Grid3X3, users: Users, idCard: IdCard, fileText: FileText, home: Hospital, clock: Clock3, folder: Folder, careerGrowth: TrendingUp, careerCulture: UsersRound, careerLearning: GraduationCap, careerFacilities: Hospital, careerTerms: Sparkles, careerImpact: ShieldCheck };

export default function InfoCard({ title, description, icon, iconName, href, onAction, actionLabel = 'Learn More', variant = 'home', number }) {
    const variants = {
        home: 'min-h-[320px] aspect-[1.06] max-[1200px]:min-h-[280px] max-[1200px]:aspect-auto max-[580px]:min-h-0',
        directory: 'min-h-[383px] shadow-[0_10px_15px_#0000000a] max-[580px]:min-h-0',
        service: 'min-h-[348px] justify-between gap-6 rounded-[16px] shadow-[0_4px_12px_#00000014] max-[768px]:min-h-[270px]',
        capability: 'min-h-[254px] rounded-xl shadow-[0_4px_14px_#174c6312] max-[580px]:min-h-0',
        serviceCompact: 'min-h-[112px] rounded-lg border border-[#e8edf1] shadow-[0_3px_10px_#174c630b] max-[580px]:min-h-[130px]',
        aboutBenefit: 'min-h-[210px] rounded-xl shadow-[0_4px_14px_#0000000d] max-[580px]:min-h-0',
        careerBenefit: 'min-h-[220px] rounded-xl border border-[#e5e7eb] shadow-[0_4px_14px_#0000000d] max-[580px]:min-h-0',
        wellness: 'min-h-[280px] rounded-2xl border border-[#e7eaf0] shadow-[0_4px_18px_#00000008] transition duration-300 hover:-translate-y-1 hover:border-[#d0474f]/30 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none',
        welfare: 'min-h-[220px] rounded-xl shadow-[0_4px_14px_#174c6312] transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none',
    };
    const heading = variant === 'wellness' ? 'mb-3 text-xl font-semibold leading-snug' : variant === 'serviceCompact' ? 'mb-1 text-[15px] leading-snug' : variant === 'capability' || variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'mb-[14px] text-[22px] max-[768px]:text-[20px]' : variant === 'directory' || variant === 'service' ? `${variant === 'service' ? 'mb-2' : 'mb-4'} text-[clamp(24px,2.1vw,40px)] max-[768px]:text-[26px]` : 'mb-4 text-[30px] max-[768px]:text-[24px]';
    const actionClass = variant === 'wellness'
        ? 'mt-5 inline-flex text-sm font-semibold text-[#d0474f] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]'
        : `${variant === 'service' ? 'm-0 p-0' : 'mt-auto pt-6'} cursor-pointer border-0 bg-transparent font-[family-name:var(--font-poppins)] text-[16px] font-medium leading-[1.5] text-[#d0474f] no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]`;
    const WellnessIcon = iconName ? iconComponents[iconName] : null;
    const padding = variant === 'serviceCompact' ? 'p-4' : variant === 'wellness' ? 'p-6 sm:p-8' : variant === 'service' || variant === 'capability' || variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'p-7' : 'rounded-[10px] p-8';
    return <article className={`relative flex min-w-0 flex-col items-start bg-white ${padding} ${variant !== 'wellness' ? 'transition-[transform,box-shadow] duration-200 hover:-translate-y-[5px] hover:shadow-[0_12px_28px_#174c631c] focus-within:-translate-y-[5px] focus-within:shadow-[0_12px_28px_#174c631c] max-[768px]:p-6 motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:focus-within:transform-none' : ''} ${variants[variant] || ''}`}>
        {(icon || WellnessIcon || number) && <div className={variant === 'serviceCompact' ? 'mb-2 flex h-6 shrink-0 items-center text-[#d0474f]' : variant === 'welfare' ? `mb-5 flex h-12 w-12 shrink-0 items-center justify-center ${number ? 'rounded-full bg-[#174c63] text-white' : 'text-[#d0474f]'}` : variant === 'wellness' ? 'mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f1] text-[#d0474f]' : `mb-5 flex h-12 shrink-0 items-center ${variant === 'service' ? 'w-12' : ''} ${variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'text-[#d0474f]' : ''}`}>
            {number ? <span className="text-lg font-semibold">{number}</span> : WellnessIcon ? <WellnessIcon aria-hidden="true" size={variant === 'serviceCompact' ? 18 : 26} /> : <Image className={variant === 'serviceCompact' ? 'h-6 w-6 object-contain' : 'h-10 w-10 object-contain'} src={icon} alt="" width={48} height={48} />}
        </div>}
        <div className="w-full">
            <h3 className={`font-semibold leading-[1.35] text-[#292929] ${heading}`}>{title}</h3>
            {description && <p className={`${variant === 'wellness' ? 'text-sm leading-6' : variant === 'serviceCompact' ? 'text-[11px] leading-[1.4]' : 'text-[15px] leading-[1.6]'} text-[#555]`}>{description}</p>}
        </div>
        {href && <Link href={href} className={actionClass}>{actionLabel}<span aria-hidden="true"> →</span></Link>}
        {onAction && <button type="button" className={actionClass} onClick={onAction} aria-label={`${actionLabel} about ${title}`}>{actionLabel}<span aria-hidden="true"> →</span></button>}
    </article>;
}
