import PageHero from '../components/PageHero/PageHero';
import DiagnosticServices from './DiagnosticServices';
import heroImage from '../../../public/diagnostic-assets/14f58e77554b8af4.png';

export const metadata = {
    title: 'Diagnostic Services | Fatimiyah Hospital',
    description: 'Explore laboratory, radiology, imaging and diagnostic services at Fatimiyah Hospital.',
};

export default function DiagnosticServicesPage() {
    return <main>
        <PageHero title="Our Specialties & Services" breadcrumb="Departments" description="Your Partner in Health" image={heroImage} variant="diagnostic" />
        <DiagnosticServices />
    </main>;
}
