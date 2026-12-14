import Image from '../SiteImage';
import HeartbeatIcon from '../HeartbeatIcon';
import { Quote } from 'lucide-react';

export default function PresidentMessage({ message }) {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="president-message-title">
            <div className="mx-auto grid max-w-[1660px] items-center gap-8 md:grid-cols-[minmax(220px,.6fr)_minmax(0,1.7fr)] lg:gap-14">
                <figure className="mx-auto w-full max-w-[340px] text-center">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#eef2f5] shadow-[0_8px_24px_#00000014]">
                        <Image src="/about/president-hasan-raza-jaffri.webp" alt="Mr. Hasan Raza Jaffri, President of Fatimiyah Hospital" fill sizes="(max-width: 768px) 80vw, 24vw" className="object-cover object-top" />
                    </div>
                    <figcaption className="mt-4">
                        <span className="block font-semibold text-[#174c63]">Mr. Hasan Raza Jaffri</span>
                        <span className="text-sm text-[#555]">President, Fatimiyah Hospital</span>
                    </figcaption>
                </figure>
                <div>
                    <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#d0474f]">President’s Message<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
                    <h2 id="president-message-title" className="mb-6 text-3xl font-semibold leading-tight text-[#2b2b2b] sm:text-4xl">Leading with Compassion &amp; Purpose</h2>
                    <Quote aria-hidden="true" className="mb-2 h-9 w-9 fill-[#d0474f] text-[#d0474f]" />
                    <div className="space-y-4 text-sm italic leading-7 text-[#555] sm:text-base">
                        {message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                </div>
            </div>
        </section>
    );
}
