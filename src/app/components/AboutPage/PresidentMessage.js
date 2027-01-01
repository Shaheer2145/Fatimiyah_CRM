import Image from '../SiteImage';
import HeartbeatIcon from '../HeartbeatIcon';

export default function PresidentMessage({ badge, title, message, image, imageAlt, personName, personRole }) {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-[100px]" aria-labelledby="president-message-title">
            <div className="mx-auto grid w-full max-w-[1792px] items-center gap-10 xl:grid-cols-[450px_minmax(0,1fr)] xl:gap-16">
                <figure className="mx-auto flex w-full max-w-[450px] flex-col items-center gap-5 text-center">
                    <div className="relative aspect-[4/5] w-full max-w-[400px] self-start overflow-hidden rounded-[12px] bg-[#eef2f5] shadow-[0_10px_24px_#0000000d]">
                        {image && <Image src={image} alt={imageAlt || ''} fill sizes="(max-width: 439px) calc(100vw - 40px), 400px" className="object-cover object-top" />}
                    </div>
                    {(personName || personRole) && <figcaption className="flex flex-col gap-1">
                        {personName && <span className="text-[22px] font-semibold leading-normal text-[#174c63]">{personName}</span>}
                        {personRole && <span className="text-base leading-normal text-[#555]">{personRole}</span>}
                    </figcaption>}
                </figure>
                <div className="flex min-w-0 flex-col gap-6">
                    <header className="flex flex-col items-start gap-2">
                        {badge && <p className="flex items-center gap-1 text-xl font-semibold uppercase leading-normal tracking-[0.3px] text-[#d0474f]">{badge}<HeartbeatIcon className="h-3 w-11 shrink-0" /></p>}
                        {title && <h2 id="president-message-title" className="text-4xl font-semibold leading-tight text-[#2b2b2b] xl:text-5xl">{title}</h2>}
                    </header>
                    <div className="flex items-start gap-4">
                        <span aria-hidden="true" className="shrink-0 font-serif text-[120px] leading-[90px] text-[#d0474f]">“</span>
                        <div className="flex min-w-0 flex-col gap-4 text-base italic leading-[30px] text-[#555]">
                            {message.map((paragraph, index) => <p key={`${paragraph}-${index}`}>{paragraph}</p>)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
