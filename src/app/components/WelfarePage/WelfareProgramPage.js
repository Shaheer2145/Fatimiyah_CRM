import PageHero from '../PageHero/PageHero';
import AboutEditorialSection from '../AboutPage/AboutEditorialSection';
import InfoCard from '../InfoCard/InfoCard';
import CareerSectionHeading from '../CareersPage/CareerSectionHeading';
import NumberedStepsSection from '../NumberedStepsSection';
import FAQ from '../FAQ/FAQ';

const support = [
    { title: 'Consultation Support', description: 'Financial assistance for consultations with our doctors and specialists.' },
    { title: 'Diagnostic Assistance', description: 'Support for essential laboratory tests and diagnostic procedures.' },
    { title: 'Treatment & Surgery', description: 'Assistance for treatment and procedures for eligible patients.' },
];

const eligibility = [
    ['Low-Income Individuals', 'Patients from low-income households who are unable to afford essential medical treatment.', '/welfare/icons/user.svg'],
    ['Financially Deserving Families', 'Families facing financial hardship due to job loss, disability, or unforeseen circumstances.', '/welfare/icons/hand-coins.svg'],
    ['Chronic & Critical Conditions', 'Patients requiring ongoing treatment for chronic diseases or life-threatening emergencies.', '/welfare/icons/heartbeat.svg'],
    ['Orphans & Dependents', 'Children, orphans, and dependents without a primary income provider for medical care.', '/welfare/icons/baby.svg'],
    ['Elderly Without Support', 'Senior citizens without adequate family or financial support for healthcare needs.', '/welfare/icons/frame.svg'],
    ['Verified Documentation', 'Applicants must provide valid identification, income proof, and medical documentation.', '/welfare/icons/list-checks.svg'],
];

const documents = [
    ['CNIC / National ID', 'Original and photocopy of valid CNIC or B-Form for minors.', '/welfare/icons/identification-card.svg'],
    ['Income Verification', 'Salary slip, employer letter, or affidavit confirming household income.', '/welfare/icons/invoice.svg'],
    ['Medical Reports', 'Relevant medical reports and clinical assessments from treating physicians.', '/welfare/icons/read-cv-logo.svg'],
    ['Prescription / Treatment Plan', 'Current prescription or treatment plan from consulting doctor.', '/welfare/icons/prescription.svg'],
    ['Proof of Residence', 'Utility bill, rental agreement, or document confirming residential address.', '/welfare/icons/house-line.svg'],
    ['Supporting Documents', 'Additional documentation such as disability certificates or referral letters.', '/welfare/icons/file-doc.svg'],
];

const applicationSteps = [
    { title: 'Check Eligibility', description: 'Review the eligibility criteria to determine if you or your family member qualifies.' },
    { title: 'Gather Documents', description: 'Prepare the required documents, including CNIC, income proof, and medical reports.' },
    { title: 'Visit Welfare Office', description: 'Submit your application in person at the Welfare Office on the ground floor.' },
    { title: 'Verification & Review', description: 'Our welfare team reviews your application and may schedule a brief assessment.' },
    { title: 'Receive Assistance', description: 'Approved applicants receive support for subsidised or free treatment services.' },
];

const evaluation = [
    ['Application Submission', 'Submit the welfare application with the required supporting documents.'],
    ['Document Verification', 'Welfare staff verify the submitted documents for authenticity and completeness.'],
    ['Patient Assessment', 'A welfare officer assesses the patient’s financial and medical situation.'],
    ['Committee Review', 'The Welfare Committee reviews the application and makes an approval recommendation.'],
    ['Assistance Approval', 'Approved patients receive a formal letter specifying their assistance.'],
    ['Treatment Support', 'Patients receive agreed financial assistance for treatment and follow-up care.'],
];

const faqs = [
    { question: 'Who can apply for welfare assistance?', answer: 'Patients who meet the eligibility criteria, including low-income individuals, chronic disease patients, elderly people without support, and orphans, can apply through our Welfare Office with valid documentation.' },
    { question: 'How long does the review process take?', answer: 'The review time depends on the completeness of the application and supporting documents. The Welfare Office will guide applicants through the process.' },
    { question: 'Which documents are required?', answer: 'Applicants should provide a valid CNIC or B-Form, income verification, medical reports, a current prescription or treatment plan, and proof of residence.' },
    { question: 'Is financial assistance available for all treatments?', answer: 'Assistance is assessed individually by the Welfare Committee based on the patient’s needs, eligibility, and available support.' },
    { question: 'How will I be informed about my application status?', answer: 'The Welfare Office will contact applicants using the contact details shared in their application.' },
];

function CardGridSection({ eyebrow, title, cards, numbered = false, background = 'bg-[#f8fafc]', id }) {
    return (
        <section className={`${background} px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24`} aria-labelledby={id}>
            <div className="mx-auto max-w-[1792px]">
                <CareerSectionHeading eyebrow={eyebrow} title={title} id={id} />
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map(([titleText, description, icon], index) => <InfoCard key={titleText} title={titleText} description={description} icon={icon} number={numbered ? index + 1 : undefined} variant="welfare" />)}
                </div>
            </div>
        </section>
    );
}

export default function WelfareProgramPage() {
    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero title="Welfare Program" description="We are committed to ensuring healthcare remains accessible by providing financial assistance and welfare support to eligible patients." image="/welfare/hero.png" breadcrumb={['Welfare Program']} variant="welfare" />
            <AboutEditorialSection eyebrow="Our Commitment" title="Healthcare for Everyone" paragraphs={[
                'Fatimiyah Hospital believes that financial limitations should never be a barrier to quality healthcare. Our Welfare Program exists to support deserving patients and families who need medical treatment but lack the financial means to afford it.',
                'Through generous community support and institutional resources, we provide partial or full financial assistance for consultations, diagnostics, surgical procedures, and ongoing treatment - ensuring that no patient is turned away in their time of need.',
                'Our dedicated Welfare Office evaluates every application with care, compassion, and complete confidentiality.',
            ]} image="/welfare/staff-patient.png" imageAlt="Hospital staff supporting an elderly patient" welfareLayout>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {support.map(({ title, description }) => <InfoCard key={title} title={title} description={description} variant="welfareFeature" />)}
                </div>
            </AboutEditorialSection>
            <CardGridSection eyebrow="Who Can Apply" title="Eligibility Criteria" cards={eligibility} id="welfare-eligibility-heading" />
            <CardGridSection eyebrow="Get Prepared" title="Required Documents" cards={documents} background="bg-white" id="welfare-documents-heading" />
            <NumberedStepsSection eyebrow="Application Process" title="How to Apply for Welfare Assistance" steps={applicationSteps} id="welfare-application-heading" />
            <CardGridSection eyebrow="Our Review Process" title="How Financial Assistance is Evaluated" cards={evaluation.map(([title, description]) => [title, description])} numbered background="bg-white" id="welfare-evaluation-heading" />
            <AboutEditorialSection eyebrow="Welfare Office" title="We Are Here to Help" paragraphs={[
                'The Welfare Office at Fatimiyah Hospital serves as the central point of support for patients seeking financial assistance. Our trained welfare officers guide applicants through every step of the process - from initial enquiry to final approval.',
                'We operate with complete confidentiality and treat every applicant with dignity and respect. Walk-in consultations are welcome during office hours, and our team is always ready to assist.',
                'Our office also coordinates with community organisations, donors, and charitable foundations to extend the reach of our welfare programmes.',
            ]} image="/welfare/office-scene.png" imageAlt="Welfare officer speaking with a patient" welfareLayout />
            <FAQ title="Frequently Asked Questions" badge="Welfare Assistance" items={faqs} />
        </main>
    );
}
