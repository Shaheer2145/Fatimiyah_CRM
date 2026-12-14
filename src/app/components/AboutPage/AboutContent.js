import InfoCard from '../InfoCard/InfoCard';
import PageHero from '../PageHero/PageHero';
import VisitCTA from '../VisitCTA/VisitCTA';
import AboutEditorialSection from './AboutEditorialSection';
import FacilityCard from './FacilityCard';
import LeadershipCard from './LeadershipCard';
import MilestoneTimeline from './MilestoneTimeline';
import PresidentMessage from './PresidentMessage';
import PurposeCard from './PurposeCard';
import { facilities, leadershipTeam, milestones, missionStatements, patientBenefits, presidentMessage, visionStatements } from './aboutData';
import HeartbeatIcon from '../HeartbeatIcon';

function SectionHeading({ eyebrow, title, id }) {
    return (
        <header className="mb-9 sm:mb-12">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">{eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>
            <h2 id={id} className="text-3xl font-semibold leading-tight text-[#2b2b2b] sm:text-4xl">{title}</h2>
        </header>
    );
}

export default function AboutContent() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero
                title="About Us"
                description="Dedicated to compassionate care, ethical practice, and affordable healthcare for the people of Karachi since 2006."
                image="/about/about-hero.webp"
                breadcrumb={['About Us']}
                variant="about"
            />

            <AboutEditorialSection
                eyebrow="Our Story"
                title="A Legacy of Healing & Hope"
                paragraphs={[
                    'Fatimiyah Hospital began in July 2006 as a modest outpatient facility in Soldier Bazar, Karachi. Today it is a 106-bedded, multi-disciplinary secondary care hospital built on 2,000 square yards of land.',
                    'Alhamdulillah, the hospital today enjoys a respected standing within the community and among the wider public. Our commitment remains constant: to keep nominal, affordable healthcare within reach of the common man.',
                    'Our School of Nursing offers a two-year Certified Nursing Assistant (CNA) course for girls, recognised by the Pakistan Nursing Council. Our nurses have repeatedly secured top positions in the province.',
                ]}
                image="/about/about-building.webp"
                imageAlt="Fatimiyah Hospital's nursing school and emergency care building"
            >
                <MilestoneTimeline milestones={milestones} />
            </AboutEditorialSection>

            <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="mission-vision-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="mission-vision-heading" eyebrow="Our Purpose" title="Mission & Vision" />
                    <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-6">
                        <PurposeCard kind="mission" title="Our Mission" statements={missionStatements} />
                        <PurposeCard kind="vision" title="Our Vision" statements={visionStatements} />
                    </div>
                </div>
            </section>

            <PresidentMessage message={presidentMessage} />

            <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="leadership-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="leadership-heading" eyebrow="Our Leadership" title="Core Management Team" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {leadershipTeam.map((person) => <LeadershipCard key={person.name} person={person} />)}
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="patient-benefits-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="patient-benefits-heading" eyebrow="Why Choose Us" title="Why Patients Choose Fatimiyah" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {patientBenefits.map((benefit) => <InfoCard key={benefit.title} {...benefit} variant="aboutBenefit" />)}
                    </div>
                </div>
            </section>

            <AboutEditorialSection
                eyebrow="Our Story"
                title="School of Nursing & Community Commitment"
                paragraphs={[
                    'Fatimiyah’s School of Nursing offers a two-year Certified Nursing Assistant (CNA) course, recognised by the Pakistan Nursing Council (PNC). The programme combines classroom teaching with supervised practical training in the hospital’s own wards, preparing students to become skilled, compassionate caregivers grounded in Islamic values. Our nurses have repeatedly secured top positions in the province.',
                    'The School of Nursing reflects our wider commitment to the community: creating professional opportunities for young women, strengthening the nursing workforce of Karachi, and ensuring that the next generation of caregivers carries forward the hospital’s ethos of service.',
                ]}
                image="/about/about-building.webp"
                imageAlt="Fatimiyah Hospital School of Nursing building"
            />

            <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="facilities-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="facilities-heading" eyebrow="Our Facilities" title="World-Class Infrastructure" />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {facilities.map((facility) => <FacilityCard key={facility.title} facility={facility} />)}
                    </div>
                </div>
            </section>

            <VisitCTA
                eyebrow="Stay Updated"
                title="Experience Healthcare You Can Trust"
                description="Book an appointment, find a specialist, or reach out to our team."
                actions={[
                    { label: 'Book an Appointment', href: '/schedule', variant: 'primary' },
                    { label: 'Find a Doctor', href: '/schedule', variant: 'accent' },
                    { label: 'Contact Us', href: '/contact', variant: 'secondary' },
                ]}
            />
        </main>
    );
}
