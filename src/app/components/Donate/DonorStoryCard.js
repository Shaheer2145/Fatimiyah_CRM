import { Heart, HeartHandshake } from 'lucide-react';

const recognitionStyles = {
    Platinum: 'text-[#174c63]',
    Gold: 'text-[#a97821]',
    Silver: 'text-[#6d7780]',
};

const recognitionBorders = {
    Platinum: 'border-t-[#b9ccd6]',
    Gold: 'border-t-[#c49a59]',
    Silver: 'border-t-[#aebbc2]',
};

export default function DonorStoryCard({ initials, category, donorName, message, recognition = 'Platinum', tribute = false, variant = 'default', metaLabel, showRecognition = true, hoverable = true }) {
    const directoryCard = variant === 'directory';
    const featureCard = variant === 'feature';
    const cardMetaLabel = metaLabel ?? (tribute ? 'Tribute received' : 'Donor recognition');
    const hoverClasses = hoverable ? 'transition duration-200 hover:-translate-y-1 hover:border-[#b9ccd6] hover:shadow-[0_8px_20px_rgba(23,76,99,.09)]' : '';
    const cardLayoutClasses = featureCard
        ? 'min-h-[290px] w-full rounded-2xl border border-[#dce6ea] px-5 py-7 shadow-[0_5px_18px_rgba(23,76,99,.05)] sm:px-8'
        : `rounded-lg border border-[#e6edf1] shadow-[0_3px_12px_rgba(23,76,99,.04)] ${directoryCard ? `min-h-[300px] border-t-4 ${recognitionBorders[recognition] || recognitionBorders.Platinum} px-5 py-7 sm:px-7` : 'min-h-[174px] px-4 py-5'}`;

    return (
        <article className={`flex flex-col items-center bg-white text-center ${hoverClasses} motion-reduce:transform-none motion-reduce:transition-none ${cardLayoutClasses}`}>
            <span className={`${featureCard ? 'mb-0' : 'mb-2'} grid place-items-center rounded-full border border-[#b9ccd6] bg-[#f3f8fa] font-medium text-[#174c63] ${featureCard ? 'h-[74px] w-[74px]' : directoryCard ? 'h-12 w-12 text-sm' : 'h-11 w-11 text-sm'}`} aria-hidden="true">
                {tribute ? (featureCard ? <HeartHandshake size={40} strokeWidth={1.5} className="text-[#d0474f]" /> : <Heart size={16} strokeWidth={1.6} />) : initials}
            </span>
            <p className={`${featureCard ? 'mt-4 text-[13px]' : directoryCard ? 'text-[10px]' : 'text-[9px]'} font-semibold uppercase tracking-[.12em] text-[#69818e]`}>{category}</p>
            <h3 className={`font-semibold leading-snug text-[#174c63] ${featureCard ? 'mt-4 text-2xl' : 'mt-1'} ${directoryCard ? 'text-base sm:text-lg' : !featureCard ? 'text-sm' : ''}`}>{donorName}</h3>
            {featureCard && <span className="mt-4 h-px w-14 bg-[#b68b4a]" aria-hidden="true" />}
            <p className={`${featureCard ? 'mt-4 max-w-[520px] text-base leading-6' : directoryCard ? 'mt-1 max-w-[320px] text-xs leading-5' : 'mt-1 max-w-[320px] text-[11px] leading-[1.5]'} text-[#626c72]`}>{message}</p>
            <p className={`mt-auto leading-none text-[#77828a] ${featureCard ? 'pt-3 text-xs uppercase tracking-[.04em]' : 'pt-4'} ${directoryCard ? 'text-[10px]' : !featureCard ? 'text-[9px]' : ''}`}>
                {showRecognition && <><span className={`font-semibold ${recognitionStyles[recognition] || recognitionStyles.Platinum}`}>{recognition} recognition</span>{cardMetaLabel && <span aria-hidden="true"> <span className="px-1">·</span> </span>}</>}
                {cardMetaLabel}
            </p>
        </article>
    );
}

