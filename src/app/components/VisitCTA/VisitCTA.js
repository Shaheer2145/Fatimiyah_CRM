import Link from 'next/link';

const defaultActions = [
    { label: 'Book an Appointment', href: '/schedule', variant: 'primary' },
    { label: 'Contact Us', href: '/contact', variant: 'secondary' },
];

export default function VisitCTA({
    eyebrow = 'Get Started',
    title = 'Book Your Visit at Fatimiyah Hospital',
    description = 'From the first appointment to the last follow-up, we keep things simple and on time.',
    descriptionClassName = '',
    actions = defaultActions,
}) {
    return <section className="flex min-h-[420px] flex-col items-center justify-center gap-6 bg-[#e6f0fd] px-6 py-[50px] text-center max-[768px]:min-h-0 max-[768px]:py-14" aria-label={title}>
        <p className="rounded-[20px] bg-[#d0474f33] px-[14px] py-[6px] text-[15px] font-medium uppercase text-[#d0474f]">{eyebrow}</p>
        <h2 className="text-[clamp(30px,2.5vw,48px)] font-semibold leading-[1.25] text-[#2b2b2b]">{title}</h2>
        <p className={`text-[17px] text-[#555] opacity-70 ${descriptionClassName}`}>{description}</p>
        <div className="flex flex-wrap justify-center gap-4 max-[580px]:w-full">{actions.map(({ label, href, variant = 'primary' }) => <Link className={`flex min-h-14 items-center justify-center rounded-lg border-[1.5px] px-8 py-[14px] text-[16px] no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#d0474f] max-[580px]:w-full ${variant === 'primary' ? 'border-[#174c63] bg-[#174c63] font-bold text-white' : variant === 'accent' ? 'border-[#d0474f] bg-[#d0474f] font-bold text-white hover:bg-[#b83c45]' : 'border-[#174c63] font-medium text-[#2c2c2c]'}`} href={href} key={`${label}-${href}`}>{label}</Link>)}</div>
    </section>;
}
