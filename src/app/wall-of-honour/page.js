import Link from 'next/link';
import { Heart } from 'lucide-react';
import Button from '../components/Button';
import DonorStoryCard from '../components/Donate/DonorStoryCard';
import DonationCategoryCard from '../components/Donate/DonationCategoryCard';
import NumberedStepsSection from '../components/NumberedStepsSection';
import WallOfHonourDirectory from './WallOfHonourDirectory';

export const metadata = {
    title: 'Wall of Honour | Fatimiyah Hospital',
    description: 'Celebrate the people, families, and acts of kindness that support compassionate care at Fatimiyah Hospital.',
};

const featuredTribute = {
    category: 'In loving memory',
    donorName: 'A beloved parent',
    message: '“Your kindness continues through care.”',
    recognition: 'Platinum',
    tribute: true,
};

const recognitionCategories = [
    { name: 'Silver', amount: '[Amount]', description: 'A foundational contribution to our community health initiatives.' },
    { name: 'Gold', amount: '[Amount]', description: 'Supporting specialised medical treatments for the underprivileged.' },
    { name: 'Platinum', amount: '[Amount]', description: 'A legacy contribution to our hospital’s infrastructure and future.' },
];

const joiningSteps = [
    { title: 'Choose a category' },
    { title: 'Select your preferred payment option' },
    { title: 'Fill in the online form' },
    { title: 'Have your name added to the Virtual Donor Wall' },
];

function WallOfHonourHero() {
    return (
        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-20" aria-labelledby="wall-of-honour-title">
            <div className="mx-auto grid max-w-[1792px] items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,.85fr)] lg:gap-16">
                <div>
                    <nav className="mb-8 text-xs text-[#68767d] sm:text-sm" aria-label="Breadcrumb">
                        <Link href="/" className="transition-colors hover:text-[#174c63]">Home</Link>
                        <span className="px-2" aria-hidden="true">/</span>
                        <Link href="/donate" className="transition-colors hover:text-[#174c63]">Donate</Link>
                        <span className="px-2" aria-hidden="true">/</span>
                        <span aria-current="page">Wall of Honour</span>
                    </nav>
                    <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">Virtual Donor Wall</p>
                    <h1 id="wall-of-honour-title" className="mt-3 text-[clamp(40px,4.2vw,72px)] font-semibold leading-[1.08] tracking-[-.025em] text-[#292929]">Wall of Honour</h1>
                    <p className="mt-4 text-lg leading-7 text-[#174c63] sm:text-xl">A tribute to generosity. A lasting legacy of care.</p>
                    <p className="mt-5 max-w-[760px] text-sm leading-6 text-[#59666d] sm:text-base sm:leading-7">Celebrate the people, families and acts of kindness that bring our community together. A name on this wall is a meaningful way to honour a life and support compassionate care at Fatimiyah Hospital.</p>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Button href="#join-the-wall" variant="accent">Join the Wall of Honour</Button>
                        <Link href="#wall-directory" className="text-sm font-semibold text-[#174c63] underline decoration-[#a9c0cb] underline-offset-4 transition-colors hover:text-[#d0474f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">Explore the tributes below <span aria-hidden="true">↓</span></Link>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-[660px] rounded-2xl bg-[#eff5f7] px-7 py-8">
                    <div className="mb-4 flex items-center justify-between gap-3 text-[10px] font-medium text-[#174c63] sm:text-xs">
                        <span>A place for every meaningful tribute</span>
                        <span className="uppercase tracking-[.1em] text-[#7a858b]">Illustrative</span>
                    </div>
                    <DonorStoryCard {...featuredTribute} variant="feature" metaLabel="" hoverable={false} />
                    <p className="mt-3 text-center text-[10px] text-[#69777e]">Example tribute design · Not an actual donor</p>
                </div>
            </div>
        </section>
    );
}

function RecognitionSection() {
    return (
        <section id="join-the-wall" className="scroll-mt-8 bg-white px-5 pt-16 pb-8 sm:px-8 sm:pt-20 sm:pb-8 lg:px-16" aria-labelledby="recognition-heading">
            <div className="mx-auto max-w-[1792px]">
                <header className="mb-10 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">Join the Wall of Honour</p>
                    <h2 id="recognition-heading" className="mt-2 text-3xl font-semibold leading-tight text-[#292929] sm:text-4xl">Honour Yourself or a Loved One</h2>
                    <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-[#667078] sm:text-base">Add your name to the Fatimiyah Hospital Virtual Donor Wall and become part of a lasting legacy of care.</p>
                </header>
                <h3 className="mb-4 text-base font-semibold text-[#30383d]">Choose your recognition category</h3>
                <div className="grid gap-4 md:grid-cols-3">
                    {recognitionCategories.map((category) => <DonationCategoryCard key={category.name} {...category} layout="horizontal" />)}
                </div>
            </div>
        </section>
    );
}

function WallOfHonourCTA() {
    return (
        <section className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-16" aria-labelledby="wall-cta-heading">
            <div className="mx-auto flex w-full min-w-0 max-w-[1792px] flex-col gap-6 rounded-xl bg-[#eff5f7] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex min-w-0 items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#d0474f]" aria-hidden="true"><Heart size={22} strokeWidth={1.6} /></span>
                    <div className="min-w-0">
                        <h2 id="wall-cta-heading" className="max-w-full text-lg font-semibold text-[#174c63] sm:text-xl">Let your kindness become a lasting tribute.</h2>
                        <p className="mt-1 max-w-full text-sm leading-6 text-[#59666d]">Give in your name, celebrate someone special or honour a cherished memory.</p>
                    </div>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <Button href="/donate#tribute-heading" variant="accent">Join the Wall of Honour</Button>
                    <p className="text-xs text-[#68767d]">Need guidance? <a className="font-medium text-[#174c63] underline underline-offset-2" href="mailto:contact@fh.org.pk">contact@fh.org.pk</a></p>
                </div>
            </div>
        </section>
    );
}

export default function WallOfHonourPage() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <WallOfHonourHero />
            <WallOfHonourDirectory />
            <RecognitionSection />
            <NumberedStepsSection
                eyebrow=""
                title="Steps to Become a Virtual Donor"
                steps={joiningSteps}
                id="wall-joining-steps-heading"
                background="bg-white"
                connectors
                connectorStyle="solid"
                align="left"
                headingClassName="text-2xl"
                spacing="pt-4 pb-14 sm:pt-5 sm:pb-14 lg:pt-6 lg:pb-14"
                itemAlign="start"
            />
            <WallOfHonourCTA />
        </main>
    );
}
