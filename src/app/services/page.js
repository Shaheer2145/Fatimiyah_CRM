import { Ambulance, Clock3, Phone, Siren } from 'lucide-react';
import PageHero from '../components/PageHero/PageHero';
import AboutEditorialSection from '../components/AboutPage/AboutEditorialSection';
import InfoCard from '../components/InfoCard/InfoCard';

export const metadata = {
    title: '24/7 Services | Fatimiyah Hospital',
    description: 'Explore round-the-clock pharmacy, radiology, laboratory, and emergency services at Fatimiyah Hospital.',
};

const pharmacyCards = [
    ['Available 24/7', 'Our pharmacy remains open around the clock, day and night, to meet the medicine needs of our patients.', 'hospital'],
    ['Prescribed Medicines', 'Fatimiyah Meds provides medicines prescribed by our doctors, so treatment can begin without delay.', 'clipboardCheck'],
    ['Emergency Medications', 'Emergency medications are available around the clock to support patients who need urgent care.', 'syringe'],
    ['Pharmaceutical Support', 'Our pharmacy team provides pharmaceutical support to patients and families whenever it is needed.', 'handHeart'],
];

const radiologyCards = [
    ['X-Ray & Ultrasound', 'X-ray and ultrasound services are available 24/7 to support the diagnosis and treatment of our patients.', 'hospital'],
    ['CT Scan', 'CT scan services are available around the clock for patients who need detailed imaging.', 'clipboardCheck'],
    ['OPG', 'OPG imaging services are available at Fatimiyah Hospital to support dental diagnostics and treatment.', 'grid'],
    ['Interventional Radiology', 'Our highly trained professionals provide interventional radiology services as part of 24/7 care.', 'heartPulse'],
];

const laboratoryCards = [
    ['Reliable Testing', 'Fatimiyah Labs provides reliable laboratory testing to support the diagnosis and treatment of patients visiting the hospital.', 'clipboardCheck'],
    ['Home Sample Collection', 'Home sample collection is available for elderly patients, allowing samples to be collected from home.', 'home'],
    ['Support for Doctors', 'Laboratory results from Fatimiyah Labs support our doctors in the diagnosis and treatment of patients.', 'stethoscope'],
    ['Convenient Service', 'Fatimiyah Labs is committed to making laboratory testing simple and convenient for every patient.', 'hospital'],
];

const emergencyCards = [
    ['Open 24/7', 'Doctors and nurses are on duty day and night, including weekends and public holidays.', 'clock'],
    ['Prompt Assessment', 'Patients are assessed on arrival so the most urgent cases are treated first.', 'heartPulse'],
    ['Adult & Paediatric Emergency', 'Separate emergency care for adults and for children.', 'users'],
    ['Backed by Critical Care', 'Specialist teams for ICU, NICU, and other critical care services.', 'hospital'],
    ['Integrated Diagnostics', 'Round-the-clock X-ray, ultrasound, CT scan, laboratory tests, and emergency medicines.', 'clipboardCheck'],
];

function ServiceCards({ cards }) {
    if (!cards?.length) return null;
    return <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-6">{cards.map(([title, description, iconName]) => <InfoCard key={title} title={title} description={description} iconName={iconName} variant="serviceCompact" />)}</div>;
}

function ServiceSection({ eyebrow, title, paragraphs, image, imageAlt, cards, className = 'bg-white', imageFirst = false }) {
    return (
        <AboutEditorialSection eyebrow={eyebrow} title={title} paragraphs={paragraphs} image={image} imageAlt={imageAlt} className={className} imageFirst balanced>
            <ServiceCards cards={cards} />
        </AboutEditorialSection>
    );
}

export default function ServicesPage() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero title="24/7 Services" description="Our dedicated medical teams and essential hospital services are available 24 hours a day, 7 days a week to provide timely care, diagnosis, and emergency support." image="/hero-bg.png" breadcrumb={['24/7 Services']} variant="services247" />

            <section className="bg-[#d0474f] px-5 py-4 text-white sm:px-8 lg:px-16" aria-label="Emergency contact information">
                <div className="mx-auto flex max-w-[1792px] flex-wrap items-center justify-between gap-5">
                    <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-white/15"><Siren aria-hidden="true" /></span><div><h2 className="font-semibold">Emergency Services Available 24/7</h2><p className="text-sm text-white/90">Direct access to trained response teams and medical professionals.</p></div></div>
                    <div className="flex items-center gap-3"><Phone aria-hidden="true" /><div><p className="text-xs font-semibold uppercase tracking-wide">Emergency Helpline</p><a className="font-semibold" href="tel:+9221111012014">+92 21 111 012 014</a></div></div>
                    <div className="flex gap-3"><a href="tel:+9221111012014" className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#d0474f] transition-colors hover:bg-[#f9e9ea] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call Now</a><a href="tel:+9221111012014" className="inline-flex items-center gap-2 rounded-md border border-white px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Ambulance aria-hidden="true" size={18} />Request Ambulance</a></div>
                </div>
            </section>

            <ServiceSection eyebrow="Pharmacy" title="Fatimiyah Meds" paragraphs={["Fatimiyah Meds is dedicated to providing prescribed medicines, emergency medications, and pharmaceutical support around the clock. Our pharmacy is available 24/7 to serve patients and their families at any hour of the day or night."]} image="/about/facility-pharmacy.webp" imageAlt="Fatimiyah Hospital pharmacy" cards={pharmacyCards} />
            <ServiceSection eyebrow="Radiology & Imaging" title="24/7 Radiology & Imaging" paragraphs={["Fatimiyah Hospital provides 24/7 radiology and imaging services, including X-ray, Ultrasound, CT Scan, OPG, and interventional radiology. These services support patients and doctors with timely diagnosis and treatment at any hour.", "MRI services are coming soon."]} image="/about/facility-diagnostic-centre.webp" imageAlt="Hospital diagnostic and imaging centre" cards={radiologyCards} className="bg-[#f7f8fa]" imageFirst />
            <ServiceSection eyebrow="Laboratory Services" title="Fatimiyah Labs" paragraphs={["Fatimiyah Labs provides reliable laboratory testing to support the diagnosis and treatment of our patients. Home Sample Collection is also available for added convenience, so that patients can be tested from the comfort of their homes."]} image="/laboratory/lab-photo.png" imageAlt="Fatimiyah Hospital laboratory" cards={laboratoryCards} />
            <ServiceSection eyebrow="Emergency Care" title="Fatimiyah Emergency Department" paragraphs={["Our Emergency Department is open 24 hours a day, 7 days a week, 365 days a year, to assess and treat urgent and life-threatening conditions without delay. Adult and paediatric emergency care is available at all hours, supported by on-site radiology, laboratory, and pharmacy services."]} image="/about/facility-emergency-department.webp" imageAlt="Fatimiyah Hospital emergency department" cards={emergencyCards} className="bg-[#f7f8fa]" imageFirst />

            <section className="bg-[#174c63] px-5 py-16 text-center text-white sm:px-8 sm:py-20 lg:px-16" aria-labelledby="emergency-helpline-heading">
                <div className="mx-auto max-w-3xl"><span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide"><Clock3 size={15} aria-hidden="true" />24/7 Immediate Response</span><h2 id="emergency-helpline-heading" className="text-3xl font-semibold sm:text-4xl">Emergency Helpline</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80 sm:text-base">Reach our emergency coordinator instantly. Our medical teams are standing by to provide support across Karachi to safeguard your response.</p><a href="tel:+9221111012014" className="mt-6 inline-block text-3xl font-semibold tracking-wide sm:text-4xl">021 111 012 014</a><div className="mt-7 flex flex-wrap justify-center gap-3"><a href="tel:+9221111012014" className="rounded-md bg-[#d0474f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#bd3c45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call Helpline</a><a href="tel:+9221111012014" className="rounded-md border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Request Ambulance</a></div></div>
            </section>

            <section className="bg-[#e7f0ff] px-5 py-10 sm:px-8 lg:px-16" aria-label="24/7 service statistics"><div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-8 text-center lg:grid-cols-4">{[['24/7', 'Services Available Always'], ['50+', 'Medical Professionals On-Duty'], ['15+', 'Diagnostic Categories Supported'], ['10 min', 'Average Trauma Response Time']].map(([value, label]) => <div key={label}><p className="text-3xl font-bold text-[#174c63]">{value}</p><p className="mt-2 text-sm text-[#454545]">{label}</p></div>)}</div></section>
        </main>
    );
}
