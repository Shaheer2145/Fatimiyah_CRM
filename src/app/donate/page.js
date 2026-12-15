import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import InfoCard from '../components/InfoCard/InfoCard';
import FAQ from '../components/FAQ/FAQ';
import NumberedStepsSection from '../components/NumberedStepsSection';
import DonationForm from '../components/Donate/DonationForm';
import DonationCategoryCard from '../components/Donate/DonationCategoryCard';
import DonorStoryCard from '../components/Donate/DonorStoryCard';

export const metadata = {
    title: 'Donate to Fatimiyah Hospital | Make a Difference',
    description: 'Support accessible healthcare at Fatimiyah Hospital. Make a donation, honour a loved one, or contribute to patient welfare.',
};

const impactCards = [
    ['Support Deserving Patients', 'Your support helps provide care to patients who need financial assistance.', 'handHeart'],
    ['Provide Healthcare Assistance', 'Enable access to essential medical consultations and treatment.', 'heartPulse'],
    ['Fund Welfare Programmes', 'Contribute to welfare programmes for patients and families.', 'users'],
    ['Improve Community Health', 'Support preventive care and health programmes in our community.', 'hospital'],
    ['Contribute to Treatment', 'Help patients receive treatment and follow-up care.', 'clipboardCheck'],
];

const processSteps = [
    { title: 'Select Method', description: 'Choose online, bank transfer, or another donation method.' },
    { title: 'Fill Details', description: 'Provide your details and select the donation amount.' },
    { title: 'Submit Donation', description: 'Review your information and submit your donation.' },
    { title: 'Get Receipt', description: 'Receive confirmation and a receipt for your records.' },
    { title: 'Help Save Lives', description: 'Your support helps patients access essential care.' },
];

const donorStories = [
    { initials: 'FK', category: 'With Gratitude', donorName: 'Fatima Khan', message: 'For a community where care comes first.', recognition: 'Platinum' },
    { initials: 'RF', category: 'A Family Tribute', donorName: 'The Rahman Family', message: 'Together in the spirit of giving.', recognition: 'Platinum' },
    { category: 'Forever Remembered', donorName: 'In memory of a loving mother', message: 'A life of kindness, a legacy of care.', recognition: 'Platinum', tribute: true },
    { category: 'Forever Remembered', donorName: 'In memory of a loving mother', message: 'A life of kindness, a legacy of care.', recognition: 'Platinum', tribute: true },
    { initials: 'FK', category: 'With Gratitude', donorName: 'Fatima Khan', message: 'For a community where care comes first.', recognition: 'Silver' },
    { initials: 'RF', category: 'A Family Tribute', donorName: 'The Rahman Family', message: 'Together in the spirit of giving.', recognition: 'Silver' },
    { category: 'Forever Remembered', donorName: 'In memory of a loving mother', message: 'A life of kindness, a legacy of care.', recognition: 'Silver', tribute: true },
    { category: 'Forever Remembered', donorName: 'In memory of a loving mother', message: 'A life of kindness, a legacy of care.', recognition: 'Silver', tribute: true },
];

const donationFaqs = [
    { question: 'How will my donation be used?', answer: 'Donations support patient welfare and accessible healthcare at Fatimiyah Hospital. You can choose a giving category or make a general contribution.' },
    { question: 'Is my donation secure?', answer: 'Donation details are handled with care. Online payment processing will be connected when the payment provider is ready.' },
    { question: 'Can I donate on behalf of someone else?', answer: 'Yes. You can make a tribute donation and include the name or message you would like us to recognise.' },
    { question: 'How do I obtain proof of bank transfer?', answer: 'Please contact our donation team with your transfer details so they can assist with confirmation.' },
    { question: 'Can I contribute through Zakat or Sadaqah?', answer: 'Please contact our donation team to confirm which current donation categories are eligible for Zakat or Sadaqah.' },
    { question: 'Will I receive a confirmation receipt?', answer: 'The donation team can provide confirmation after your contribution has been received and verified.' },
];

function DonorStoriesSection() {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donor-stories-heading">
            <div className="mx-auto max-w-[1792px]">
                <header className="mb-8 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">A Community of Compassion</p>
                    <h2 id="donor-stories-heading" className="mt-2 text-2xl font-semibold text-[#292929] sm:text-3xl">Every name tells a story of giving.</h2>
                    <p className="mt-2 text-sm text-[#667078]">Explore individual, family, and remembrance tributes across our recognition categories.</p>
                </header>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{donorStories.map((story, index) => <DonorStoryCard key={`${story.donorName}-${index}`} {...story} />)}</div>
                <p className="mt-6 text-center"><Link href="/wall-of-honour" className="inline-flex rounded-md bg-[#d0474f] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b93640] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">View Stories</Link></p>
            </div>
        </section>
    );
}

function DonationContactSection() {
    const contacts = [
        { title: 'Phone Support', description: 'Speak with our team for donation assistance.', icon: Phone, href: 'tel:+9221111012014', label: '021 111 012 014' },
        { title: 'Email Support', description: 'Send us your questions or donation enquiries.', icon: Mail, href: 'mailto:contact@fh.org.pk', label: 'contact@fh.org.pk' },
        { title: 'Visit Us', description: 'Visit Fatimiyah Hospital in Karachi.', icon: MapPin, href: 'https://maps.google.com/?q=Fatimiyah+Hospital+Karachi', label: 'Get Directions' },
    ];
    return (
        <section className="bg-[#f7f8fa] px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donation-contact-heading">
            <div className="mx-auto max-w-[1500px]">
                <header className="mb-8 text-center"><p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">Need Help?</p><h2 id="donation-contact-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">Contact Our Dedicated Donation Team</h2></header>
                <div className="grid gap-4 md:grid-cols-3">{contacts.map(({ title, description, icon: Icon, href, label }) => <article key={title} className="rounded-xl border border-[#e5ebef] bg-white p-6 shadow-[0_4px_14px_#0000000d]"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#eff5f7] text-[#174c63]"><Icon size={18} aria-hidden="true" /></span><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#59666d]">{description}</p><Link href={href} className="mt-4 inline-flex text-sm font-semibold text-[#174c63] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0474f]">{label}</Link></article>)}</div>
            </div>
        </section>
    );
}

export default function DonatePage() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero title="Donate to Fatimiyah Hospital" description="Every contribution brings hope and helps provide accessible healthcare to patients in need. Together, we can make a meaningful difference." image="/about/about-hero.webp" breadcrumb={['Donate']} />
            <DonationForm />

            <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-16" aria-labelledby="donation-impact-heading">
                <div className="mx-auto max-w-[1792px]"><header className="mb-8 text-center"><p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">Why Donate</p><h2 id="donation-impact-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">Your Generosity Creates Direct Impact</h2></header><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{impactCards.map(([title, description, iconName]) => <InfoCard key={title} title={title} description={description} iconName={iconName} variant="aboutBenefit" />)}</div></div>
            </section>

            <NumberedStepsSection eyebrow="How It Works" title="Simple Steps to Make a Difference" steps={processSteps} id="donation-steps-heading" background="bg-[#e7f0ff]" layout="cards" />

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="tribute-heading">
                <div className="mx-auto max-w-[1200px]"><header className="mb-8 text-center"><p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">Virtual Donor Wall</p><h2 id="tribute-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">Honour Yourself or a Loved One</h2><p className="mx-auto mt-2 max-w-2xl text-sm text-[#667078]">Add your name to the Fatimiyah Hospital Virtual Donor Wall and become part of a lasting legacy of care.</p></header>
                    <h3 className="mb-4 text-center text-sm font-semibold text-[#40484d]">Giving Categories</h3><div className="grid gap-4 sm:grid-cols-3">{[['Silver', '[Amount]', 'A heartfelt contribution that supports patient care.'], ['Gold', '[Amount]', 'Support lasting healthcare improvements.'], ['Platinum', '[Amount]', 'Make a significant difference for patients.']].map(([name, amount, description]) => <DonationCategoryCard key={name} name={name} amount={amount} description={description} />)}</div>
                    <div className="mt-10 rounded-xl bg-[#f7f9fa] p-5 sm:p-7"><h3 className="text-lg font-semibold text-[#292929]">Steps to Become a Virtual Donor</h3><ol className="mt-4 space-y-3 text-sm text-[#505b61]">{['Choose a category.', 'Submit your preferred payment option.', 'Send us the donation details.', 'We will add your name to the Virtual Donor Wall.'].map((step, index) => <li className="flex items-start gap-3" key={step}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#174c63] text-xs font-semibold text-white">{index + 1}</span>{step}</li>)}</ol></div>
                </div>
            </section>

            <DonorStoriesSection />
            <FAQ title="Donation FAQs" badge="Common Questions" items={donationFaqs} />
            <DonationContactSection />
        </main>
    );
}
