import Image from '../components/SiteImage';
import Link from 'next/link';
import InfoCard from '../components/InfoCard/InfoCard';
import PageHero from '../components/PageHero/PageHero';
import VisitCTA from '../components/VisitCTA/VisitCTA';
import HealthPackageCard from '../components/Laboratory/HealthPackageCard';
import HeartbeatIcon from '../components/HeartbeatIcon';
import styles from './LaboratoryServices.module.css';

export const metadata = { title: 'Laboratory Services | Fatimiyah Hospital', description: 'Explore laboratory testing, sample collection and health packages at Fatimiyah Hospital.' };

const capabilities = [
    ['Routine Testing', 'Everyday blood work and standard panels, processed with strict SOPs and reported without delay.', 'test-tube'],
    ['Specialised Testing', 'Advanced Diagnostic Tests are available for chronic conditions at affordable prices.', 'microscope'],
    ['Home Collection', 'A trained Phlebotomist collects your sample at home, and results are shared to your phone.', 'home'],
    ['Ward & ER Support', 'Bedside and Emergency samples are given priority, with urgent reports dispatched promptly.', 'bed'],
    ['Quality Control', 'Instruments undergo daily checks and calibration, ensuring reliable and accurate results.', 'shield-check'],
    ['Digital Reporting', 'Digital reports are available online to be easily accessed through our digital services.', 'monitor'],
    ['Technologist Review', 'Every result is reviewed once more by a technologist before it is given to you.', 'user-search'],
    ['Pathologist Approval', 'A Pathologist examines any unusual result against patient history before it is finalised.', 'badge-check'],
];

const packages = [
    { title: 'Basic Health Package', description: 'Essential screening for general wellness and early detection.', icon: 'ambulance', tests: ['Complete Blood Count', 'Blood Sugar (Fasting)', 'Lipid Profile Test', 'Liver Function Test'] },
    { title: 'Executive Health Package', description: 'A broader panel for a detailed picture of overall health.', icon: 'briefcase-medical', tests: ['Complete Blood Count', 'Kidney Function Test', 'Thyroid Profile', 'ECG & Chest X-Ray'] },
    { title: "Women's Health Package", description: "Screening tailored to common concerns in women's health.", icon: 'venus', tests: ['Complete Blood Count', 'Thyroid Profile', 'Vitamin D & B12', 'Pelvic Ultrasound'] },
    { title: 'Cardiac Health Package', description: 'Focused testing to assess heart health and related risk.', icon: 'heart-pulse', tests: ['Lipid Profile Test', 'ECG (Electrocardiogram)', 'Echocardiography', 'Blood Pressure Check'] },
];

const processSteps = ['Book a Test', 'Sample Collection', 'Labelling & Registration', 'Testing & Quality Checks', 'Review & Approval', 'Report Delivery'];

function SectionHeading({ eyebrow, title, description }) {
    return <header className="flex w-full flex-col items-center gap-3 text-center">
        <p className="flex items-center gap-1 text-[20px] font-semibold uppercase tracking-[.3px] text-[#d0474f]">{eyebrow}<HeartbeatIcon /></p>
        <h2 className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b] max-[768px]:text-[clamp(28px,6vw,40px)]">{title}</h2>
        {description && <p className="max-w-[800px] text-[16px] leading-[26px] text-[#555] max-[768px]:text-[15px]">{description}</p>}
    </header>;
}

export default function LaboratoryServicesPage() {
    return <main className="bg-[#fbfbfb]">
        <PageHero title="Laboratory Services" description="Accurate testing and verified results." breadcrumb={['Diagnostic Services', 'Laboratory']} image="/laboratory/hero.png" variant="laboratory" />

        <section className="bg-white px-16 py-[100px] max-[768px]:px-6 max-[768px]:py-16 max-[580px]:px-4 max-[580px]:py-12" aria-labelledby="lab-overview-title">
            <div className="mx-auto grid w-full max-w-[1792px] grid-cols-[minmax(0,1fr)_minmax(360px,760px)] items-center gap-20 max-[1100px]:grid-cols-2 max-[1100px]:gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-9">
                <div className="flex flex-col items-start gap-7 max-[580px]:gap-5">
                    <p className="flex items-center gap-1 text-[14px] font-semibold uppercase tracking-[.21px] text-[#d0474f]">About Our Lab <HeartbeatIcon /></p>
                    <h2 className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b]" id="lab-overview-title">Laboratory Testing You Can Rely On</h2>
                    <div className="grid gap-5 text-[16px] leading-[1.6] text-[#555]">
                        <p>Fatimiyah Labs follows standard procedures of testing for each sample, whether it is drawn at our collection counter, Emergency or Ward room, or at your doorstep.</p>
                        <p>Each sample is logged, labelled, and run for the test, followed by the technologists&apos; detailed review, and then a Pathologist signs off on test results that require closer examination.</p>
                        <p>Emergency and Ward samples are tested in priority due to the added urgency; the concerned department receives the reports within an hour so that the treatment is not delayed.</p>
                    </div>
                    <Link href="#packages" className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#174c63] px-8 py-4 text-[16px] font-semibold text-white no-underline transition-colors hover:bg-[#123d50] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#d0474f] motion-reduce:transition-none">View Health Packages</Link>
                </div>
                <Image src="/laboratory/lab-photo.png" alt="Laboratory technician working with diagnostic equipment" width={760} height={520} sizes="(max-width: 768px) 100vw, 50vw" className="block h-[520px] w-full rounded-xl object-cover shadow-[0_20px_40px_#0000000d] max-[768px]:h-[min(66vw,420px)] max-[580px]:min-h-[240px]" />
            </div>
        </section>

        <section className="flex flex-col items-center gap-16 bg-[#f8fafc] px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12">
            <SectionHeading eyebrow="Our Capabilities" title="What Our Laboratory Offers" description="From routine screening to specialised diagnostics — all under one roof." />
            <div className="grid w-full max-w-[1792px] grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">
                {capabilities.map(([title, description, icon]) => <InfoCard key={title} title={title} description={description} icon={`/laboratory/icons/${icon}.svg`} variant="capability" />)}
            </div>
        </section>

        <section className="flex flex-col items-center gap-16 bg-[#f8fafc] px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12" id="packages">
            <SectionHeading eyebrow="Our Health Packages" title="Preventive Health Packages" description="Comprehensive screening packages designed for every stage of life." />
            <div className="grid w-full max-w-[1792px] grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">
                {packages.map((item) => <HealthPackageCard key={item.title} {...item} icon={`/laboratory/icons/${item.icon}.svg`} />)}
            </div>
        </section>

        <section className="flex flex-col items-center gap-20 bg-white px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12">
            <SectionHeading eyebrow="How It Works" title="How Your Sample Is Processed" />
            <ol className="grid w-full max-w-[1792px] grid-cols-6 gap-[22px] max-[1100px]:grid-cols-3 max-[1100px]:gap-y-10 max-[580px]:grid-cols-2 max-[580px]:gap-x-4 max-[580px]:gap-y-8">
                {processSteps.map((step, index) => <li className={`${styles.step} relative flex min-w-0 flex-col items-center gap-5 text-center`} key={step}>
                    <span className="z-[1] grid h-16 w-16 place-items-center rounded-full bg-[#174c63] font-[family-name:var(--font-inter)] text-[28px] font-extrabold leading-none text-white max-[580px]:h-14 max-[580px]:w-14 max-[580px]:text-[24px]">{index + 1}</span>
                    <h3 className={`text-[24px] font-semibold leading-[1.35] text-[#2b2b2b] max-[768px]:text-[17px] max-[580px]:text-[16px] ${index === 3 ? 'max-w-[206px]' : index === 4 ? 'max-w-[175px]' : index === 5 ? 'max-w-[148px]' : 'max-w-[198px]'}`}>{step}</h3>
                </li>)}
            </ol>
        </section>

        <VisitCTA eyebrow="Get Tested Today" title="Ready to Take Control of Your Health?" description="Walk-ins welcome. Online booking available. Results within hours." actions={[{ label: 'Book a Test', href: '/schedule', variant: 'primary' }, { label: 'View All Diagnostic Services', href: '/diagnostic-services', variant: 'secondary' }]} />
    </main>;
}
