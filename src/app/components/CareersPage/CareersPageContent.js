import InfoCard from '../InfoCard/InfoCard';
import PageHero from '../PageHero/PageHero';
import VisitCTA from '../VisitCTA/VisitCTA';
import CareerOpeningsSection from './CareerOpeningsSection';
import CareerOpportunityCard from './CareerOpportunityCard';
import CareerSectionHeading from './CareerSectionHeading';
import RecruitmentProcess from './RecruitmentProcess';
import { mapCareersPage } from './careerPageData';

export default function CareersPageContent({ page }) {
    const data = mapCareersPage(page);

    if (!data) {
        return <main className="flex min-h-[50vh] items-center justify-center bg-[#fbfbfb] px-5 text-center text-[#2b2b2b]">
            <p role="status">Careers content is temporarily unavailable.</p>
        </main>;
    }

    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero
                title={data.hero.title}
                description={data.hero.description}
                image={data.hero.image}
                breadcrumb={[data.title]}
            />

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="career-benefits-heading">
                <div className="mx-auto max-w-[1792px]">
                    <CareerSectionHeading
                        eyebrow={data.benefits.eyebrow}
                        title={data.benefits.title}
                        description={data.benefits.description}
                        id="career-benefits-heading"
                    />
                    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {data.benefits.items.map((benefit) => <InfoCard key={benefit.title} {...benefit} variant="careerBenefit" />)}
                    </div>
                </div>
            </section>

            <CareerOpeningsSection section={data.openings} />
            <RecruitmentProcess title={data.recruitment.title} steps={data.recruitment.steps} />

            <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="internships-heading">
                <div className="mx-auto max-w-[1792px]">
                    <CareerSectionHeading
                        eyebrow={data.internships.eyebrow}
                        title={data.internships.title}
                        description={data.internships.description}
                        id="internships-heading"
                    />
                    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                        {data.internships.items.map((internship) => <CareerOpportunityCard key={internship.id} item={internship} variant="internship" />)}
                    </div>
                </div>
            </section>

            <VisitCTA
                eyebrow={data.cta.eyebrow}
                title={data.cta.title}
                description={data.cta.description}
                descriptionClassName="mx-auto w-4/5 max-[580px]:w-full"
                actions={data.cta.action.href ? [{ ...data.cta.action, variant: 'accent' }] : []}
            />
        </main>
    );
}
