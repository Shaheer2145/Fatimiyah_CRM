import PageHero from '../components/PageHero/PageHero';
import DepartmentsDirectory from './DepartmentsDirectory';
import heroImage from '../assets/departments-hero.png';

export const metadata = { title: 'Our Departments | Fatimiyah Hospital', description: 'Explore departments and specialties at Fatimiyah Hospital.' };

export default function DepartmentsPage() {
    return <main>
        <PageHero title="Our Departments" description="Comprehensive healthcare services delivered by experienced specialists across a wide range of medical and surgical disciplines." image={heroImage} />
        <DepartmentsDirectory />
    </main>;
}
