import PageHero from '../components/PageHero/PageHero';
import DepartmentsDirectory from './DepartmentsDirectory';
import { getPageById } from '../../lib/cms/client';
import { pageIds } from '../../lib/cms/pageIds';

export const metadata = { title: 'Our Departments | Fatimiyah Hospital', description: 'Explore departments and specialties at Fatimiyah Hospital.' };

function getRichTextBlocks(richText) {
    const root = richText?.root;
    return (root?.children || []).map((block) => ({
        tag: block.tag || block.type,
        text: (block.children || []).map((child) => child.text || '').join(' ').trim(),
    })).filter((block) => block.text);
}

export default async function DepartmentsPage() {
    const page = await getPageById(pageIds.departments);
    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center"><p role="alert">Department information is temporarily unavailable. Please try again shortly.</p></main>;
    }

    const heroBlocks = getRichTextBlocks(page.hero?.richText);
    const departmentBlock = page.layout?.find((block) => block.blockType === 'archive' && block.blockName === 'departments');
    const departments = (departmentBlock?.selectedDocs || []).map(({ value }) => ({
        id: value?.id,
        title: value?.title || '',
        description: value?.description || '',
        icon: value?.icon?.url ? new URL(value.icon.url, process.env.CMS_API_URL).toString() : null,
    })).filter((item) => item.title);

    return <main>
        <PageHero title={heroBlocks.find((block) => block.tag === 'h1')?.text || page.title} description={heroBlocks.find((block) => block.tag === 'paragraph')?.text} image={page.hero?.media?.url} />
        <DepartmentsDirectory introContent={departmentBlock?.introContent} departments={departments} />
    </main>;
}
