import Image from '../SiteImage';
import Link from 'next/link';
import HeartbeatIcon from '../HeartbeatIcon';

export default function AboutEditorialSection({ eyebrow, title, paragraphs, image, imageAlt, action, children, className = 'bg-white', imageFirst = false, balanced = false, welfareLayout = false }) {
    return (
        <section className={`${className} px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24`}>
            <div className="mx-auto max-w-[1792px]">
                <div className={`grid items-center gap-8 lg:gap-12 ${welfareLayout ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20' : balanced ? 'lg:grid-cols-2' : 'lg:grid-cols-[minmax(0,1.8fr)_minmax(320px,.9fr)]'} ${imageFirst ? '[&>div:first-child]:order-2 [&>div:last-child]:order-1' : ''}`}>
                    <div className={imageFirst ? 'lg:order-2' : ''}>
                        <p className="mb-3 flex items-center text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">{eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
                        <h2 className={`mb-5 font-semibold leading-tight text-[#2b2b2b] ${welfareLayout ? 'text-[clamp(32px,2.5vw,48px)]' : 'text-3xl sm:text-4xl'}`}>{title}</h2>
                        <div className={`space-y-4 text-sm leading-7 text-[#555] sm:text-base ${welfareLayout ? 'leading-[1.6]' : ''}`}>
                            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                        {action && <Link href={action.href} className="mt-6 inline-flex items-center rounded-md bg-[#174c63] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123c4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0474f]">{action.label}</Link>}
                    </div>
                    <div className={`relative mx-auto ${welfareLayout ? 'aspect-[3/2] w-full max-w-none' : 'aspect-[4/3] w-full max-w-[560px]'} overflow-hidden rounded-xl bg-[#eef2f5] lg:mx-0 ${imageFirst ? 'lg:order-1' : ''}`}>
                        <Image src={image} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 36vw" className="object-cover" />
                    </div>
                </div>
                {children && <div className={welfareLayout ? 'mt-16 sm:mt-20' : ''}>{children}</div>}
            </div>
        </section>
    );
}
