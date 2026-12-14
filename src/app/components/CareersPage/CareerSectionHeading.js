import HeartbeatIcon from '../HeartbeatIcon';

export default function CareerSectionHeading({ eyebrow, title, description, align = 'center', id }) {
    const centered = align === 'center';

    return (
        <header className={`flex flex-col gap-3 ${centered ? 'items-center text-center' : 'items-start text-left'}`}>
            <p className="flex items-center gap-1 text-sm font-semibold uppercase tracking-[.3px] text-[#d0474f] sm:text-base">
                {eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" />
            </p>
            <h2 id={id} className="text-[clamp(28px,2.5vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b]">
                {title}
            </h2>
            {description && <p className="max-w-[820px] text-[15px] leading-6 text-[#555] sm:text-base">{description}</p>}
        </header>
    );
}
