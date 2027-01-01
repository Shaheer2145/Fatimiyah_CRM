import AboutContent from '../components/AboutPage/AboutContent';
import { getPageById } from '../../lib/cms/client';
import { getCmsPageMetadata } from '../../lib/cms/metadata';
import { pageIds } from '../../lib/cms/pageIds';

export async function generateMetadata() {
    return getCmsPageMetadata(pageIds.about);
}

export default async function AboutPage() {
    const page = await getPageById(pageIds.about);

    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center text-[#2b2b2b]">
            <p role="alert">About information is temporarily unavailable. Please try again shortly.</p>
        </main>;
    }

    return <AboutContent page={page} />;
}
