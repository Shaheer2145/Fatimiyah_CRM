import CareersPageContent from '../components/CareersPage/CareersPageContent';
import { getPageById } from '../../lib/cms/client';
import { pageIds } from '../../lib/cms/pageIds';
import { getCmsPageMetadata } from '../../lib/cms/metadata';

export async function generateMetadata() {
    return getCmsPageMetadata(pageIds.careers);
}

export default async function CareersPage() {
    const page = await getPageById(pageIds.careers);
    return <CareersPageContent page={page} />;
}
