'use client';

import { useEffect, useRef } from 'react';
import Image from '../SiteImage';
import Link from 'next/link';
import styles from './InfoCard.module.css';
import ScrollReveal from '../ScrollReveal';
import { Apple, ClipboardCheck, Clock3, FileText, Folder, GraduationCap, Grid3X3, HandHeart, HeartPulse, Hospital, IdCard, ShieldCheck, Sparkles, Stethoscope, Syringe, TrendingUp, Users, UsersRound } from 'lucide-react';

const iconComponents = { handHeart: HandHeart, syringe: Syringe, apple: Apple, clipboardCheck: ClipboardCheck, stethoscope: Stethoscope, hospital: Hospital, heartPulse: HeartPulse, grid: Grid3X3, users: Users, idCard: IdCard, fileText: FileText, home: Hospital, clock: Clock3, folder: Folder, careerGrowth: TrendingUp, careerCulture: UsersRound, careerLearning: GraduationCap, careerFacilities: Hospital, careerTerms: Sparkles, careerImpact: ShieldCheck };
const revealDelayClasses = ['[--card-enter-delay:0ms]', '[--card-enter-delay:45ms]', '[--card-enter-delay:90ms]', '[--card-enter-delay:135ms]', '[--card-enter-delay:180ms]', '[--card-enter-delay:225ms]', '[--card-enter-delay:270ms]', '[--card-enter-delay:315ms]'];

export default function InfoCard({ title, description, icon, iconName, href, onAction, actionLabel = 'Learn More', variant = 'home', number, index }) {
    const animationFrameRef = useRef(null);
    const pointerPositionRef = useRef(null);

    useEffect(() => () => {
        if (animationFrameRef.current !== null) {
            window.cancelAnimationFrame(animationFrameRef.current);
        }
    }, []);

    const handlePointerMove = (event) => {
        if ((event.pointerType !== 'mouse' && event.pointerType !== 'pen') || !event.isPrimary) return;

        const card = event.currentTarget;
        const bounds = card.getBoundingClientRect();
        pointerPositionRef.current = {
            card,
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
        };

        if (animationFrameRef.current !== null) return;

        animationFrameRef.current = window.requestAnimationFrame(() => {
            const position = pointerPositionRef.current;
            if (position?.card?.isConnected) {
                position.card.style.setProperty('--x', `${position.x}px`);
                position.card.style.setProperty('--y', `${position.y}px`);
            }
            animationFrameRef.current = null;
        });
    };

    const variants = {
        home: 'min-h-[320px] aspect-[1.06] max-[1200px]:min-h-[280px] max-[1200px]:aspect-auto max-[580px]:min-h-0',
        directory: 'min-h-[383px] shadow-[0_10px_15px_#0000000a] max-[580px]:min-h-0',
        service: 'min-h-[348px] justify-between gap-6 rounded-[16px] shadow-[0_4px_12px_#00000014] max-[768px]:min-h-[270px]',
        capability: 'min-h-[254px] rounded-xl shadow-[0_4px_14px_#174c6312] max-[580px]:min-h-0',
        serviceCompact: 'min-h-[234px] rounded-lg border border-[#e8edf1] shadow-[0_3px_10px_#174c630b] max-[580px]:min-h-[210px]',
        aboutBenefit: 'min-h-[210px] rounded-xl shadow-[0_4px_14px_#0000000d] max-[580px]:min-h-0',
        careerBenefit: 'min-h-[220px] rounded-xl border border-[#e5e7eb] shadow-[0_4px_14px_#0000000d] max-[580px]:min-h-0',
        wellness: 'min-h-[280px] rounded-2xl border border-[#e7eaf0] shadow-[0_4px_18px_#00000008] hover:border-[#d0474f]/30 hover:shadow-lg',
        welfare: 'min-h-[220px] rounded-xl shadow-[0_4px_14px_#174c6312] hover:shadow-lg',
    };
    const heading = `${variant === 'wellness' ? 'mb-3' : variant === 'serviceCompact' || variant === 'service' ? 'mb-2' : variant === 'capability' || variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'mb-[14px]' : 'mb-4'} text-[30px] max-[768px]:text-[24px] ${variant === 'wellness' ? 'font-semibold leading-snug' : ''}`;
    const actionClass = variant === 'wellness'
        ? 'mt-5 inline-flex text-sm font-semibold text-[#d0474f] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]'
        : `${variant === 'service' ? 'm-0 p-0' : 'mt-auto pt-6'} cursor-pointer border-0 bg-transparent font-[family-name:var(--font-poppins)] text-[16px] font-medium leading-[1.5] text-[#d0474f] no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]`;
    const WellnessIcon = iconName ? iconComponents[iconName] : null;
    const rawIconSource = typeof icon === 'string' ? icon : icon?.url || icon?.src || null;
    const iconSource = typeof rawIconSource === 'string' && /^(\/|https?:\/\/|data:image\/|blob:)/i.test(rawIconSource)
        ? rawIconSource
        : null;
    const CardIcon = WellnessIcon || (!iconSource && icon ? Stethoscope : null);
    const padding = variant === 'serviceCompact' ? 'p-6' : variant === 'wellness' ? 'p-6 sm:p-8' : variant === 'service' || variant === 'capability' || variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'p-7' : 'rounded-[10px] p-8';
    const revealDelayClass = Number.isInteger(index) ? revealDelayClasses[index % revealDelayClasses.length] : '';
    return <ScrollReveal as="article" onPointerMove={handlePointerMove} transitionClassName={styles.scrollRevealTransition} className={`${styles.spotlightCard} group relative flex h-full min-w-0 flex-col items-start bg-white ${padding} ${variant !== 'wellness' ? 'hover:shadow-[0_12px_28px_#174c631c] focus-within:shadow-[0_12px_28px_#174c631c] max-[768px]:p-6' : ''} ${variants[variant] || ''} ${revealDelayClass}`}>
        {(iconSource || CardIcon || number) && <div className={variant === 'serviceCompact' ? 'mb-4 flex h-12 w-12 shrink-0 items-center text-[#d0474f]' : variant === 'welfare' ? `mb-5 flex h-12 w-12 shrink-0 items-center justify-center ${number ? 'rounded-full bg-[#174c63] text-white' : 'text-[#d0474f]'}` : variant === 'wellness' ? 'mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f1] text-[#d0474f]' : `mb-5 flex h-12 shrink-0 items-center ${variant === 'service' ? 'w-12' : ''} ${variant === 'aboutBenefit' || variant === 'careerBenefit' ? 'text-[#d0474f]' : ''}`}>
            {number ? <span className="text-lg font-semibold">{number}</span> : CardIcon ? <CardIcon aria-hidden="true" className="text-[#d0474f]" size={variant === 'serviceCompact' ? 24 : 26} /> : iconSource ? <Image className={variant === 'serviceCompact' ? 'h-12 w-12 object-contain' : 'h-10 w-10 object-contain'} src={iconSource} alt="" width={48} height={48} /> : null}
        </div>}
        <div className="w-full">
            <h3 className={`font-semibold text-[#292929] ${variant === 'serviceCompact' ? 'leading-[1.5] max-[768px]:leading-[1.4]' : 'leading-[1.35]'} ${heading}`}>{title}</h3>
            {description && <p className={`${variant === 'wellness' ? 'text-sm leading-6' : variant === 'serviceCompact' ? 'font-[family-name:var(--font-poppins)] text-[16px] leading-6 max-[768px]:text-[14px] max-[768px]:leading-5' : 'text-[15px] leading-[1.6]'} text-[#555]`}>{description}</p>}
        </div>
        {href && <Link href={href} className={actionClass}>{actionLabel}<span aria-hidden="true" className="inline-block transition-[translate] duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none"> →</span></Link>}
        {onAction && <button type="button" className={actionClass} onClick={onAction} aria-label={`${actionLabel} about ${title}`}>{actionLabel}<span aria-hidden="true" className="inline-block transition-[translate] duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none"> →</span></button>}
    </ScrollReveal>;
}
