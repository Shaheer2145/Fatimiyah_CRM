import PageHero from '../components/PageHero/PageHero';
import DiagnosticServices from './DiagnosticServices';
import { getPageById } from '../../lib/cms/client';
import { pageIds } from '../../lib/cms/pageIds';

export const metadata = {
    title: 'Diagnostic Services | Fatimiyah Hospital',
    description: 'Explore laboratory, radiology, imaging and diagnostic services at Fatimiyah Hospital.',
};

function blocks(value) {
    return (value?.root?.children || []).map((block) => ({
        tag: block.tag || block.type,
        text: (block.children || []).map((child) => child.text || '').join(' ').trim(),
    })).filter((block) => block.text);
}

export default async function DiagnosticServicesPage() {
    const page = await getPageById(pageIds.diagnosticServices);
    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center"><p role="alert">Service information is temporarily unavailable. Please try again shortly.</p></main>;
    }

    const hero = blocks(page.hero?.richText);
    const archive = page.layout.find((block) => block.blockType === 'archive' && block.blockName === 'specialities&Services');
    const intro = blocks(archive?.introContent);
    const services = (archive?.selectedDocs || []).map(({ value }) => ({
        id: value?.id,
        title: value?.title,
        description: value?.description,
        icon: value?.icon?.url,
    })).filter((service) => service.title);
    const ctaBlock = page.layout.find((block) => block.blockType === 'cta' && block.blockName === 'visit');
    const cta = blocks(ctaBlock?.richText);
    const ctaActions = (ctaBlock?.links || []).flatMap(({ link }, index) => {
        const slug = link?.reference?.value?.slug;
        const href = link?.type === 'custom'
            ? link.url
            : typeof slug === 'string' ? `/${slug.replace(/^\/+/, '')}` : null;
        if (!link?.label || !href) return [];
        return [{ label: link.label, href, variant: index === 0 ? 'primary' : 'secondary' }];
    });

    return <main>
        <PageHero title={hero.find((block) => block.tag === 'h1')?.text || page.title} breadcrumb="Departments" description={hero.find((block) => block.tag === 'paragraph')?.text} image={page.hero?.media?.url} variant="diagnostic" />
        <DiagnosticServices services={services} intro={intro} cta={cta} ctaActions={ctaActions} />
    </main>;
}
