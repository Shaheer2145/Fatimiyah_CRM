import InfoCard from '../InfoCard/InfoCard';
import PageHero from '../PageHero/PageHero';
import VisitCTA from '../VisitCTA/VisitCTA';
import CareerOpeningsSection from './CareerOpeningsSection';
import CareerOpportunityCard from './CareerOpportunityCard';
import CareerSectionHeading from './CareerSectionHeading';
import RecruitmentProcess from './RecruitmentProcess';
import { careerBenefits, internships } from './careerData';

export default function CareersPageContent() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero
                title="Careers at Fatimiyah Hospital"
                description="Our people are central to the care we provide. We invite dedicated healthcare professionals to join us in delivering safe, compassionate, and high-quality care to every patient."
                image="/careers/careers-hero.webp"
                breadcrumb={['Careers']}
            />

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="career-benefits-heading">
                <div className="mx-auto max-w-[1792px]">
                    <CareerSectionHeading
                        eyebrow="Why Join Us"
                        title="Why Fatimiyah Hospital"
                        description="A Career of Purpose and Distinction"
                        id="career-benefits-heading"
                    />
                    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {careerBenefits.map((benefit) => <InfoCard key={benefit.title} {...benefit} variant="careerBenefit" />)}
                    </div>
                </div>
            </section>

            <CareerOpeningsSection />
            <RecruitmentProcess />

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="internships-heading">
                <div className="mx-auto max-w-[1792px]">
                    <CareerSectionHeading
                        eyebrow="Current Openings"
                        title="Internships"
                        description="Begin Your Healthcare Career With Us. Our internship programmes offer students and graduates practical, supervised experience in clinical and administrative settings under the guidance of experienced mentors."
                        id="internships-heading"
                    />
                    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                        {internships.map((internship) => <CareerOpportunityCard key={internship.id} item={internship} variant="internship" />)}
                    </div>
                </div>
            </section>

            <VisitCTA
                eyebrow="Ready to Apply"
                title="Submit Your Application Today"
                description="If you share our commitment to patient-centred care, we would welcome your application. Please send your CV to hr@fh.org.pk, indicating the position and department in the subject line. Our Human Resources team will contact suitable candidates."
                descriptionClassName="mx-auto w-4/5 max-[580px]:w-full"
                actions={[{ label: 'Apply Now', href: 'mailto:hr@fh.org.pk?subject=Career%20Application', variant: 'accent' }]}
            />
        </main>
    );
}
