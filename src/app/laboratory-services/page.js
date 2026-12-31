import Image from '../components/SiteImage';
import Link from 'next/link';
import InfoCard from '../components/InfoCard/InfoCard';
import PageHero from '../components/PageHero/PageHero';
import VisitCTA from '../components/VisitCTA/VisitCTA';
import HealthPackageCard from '../components/Laboratory/HealthPackageCard';
import ScrollReveal from '../components/ScrollReveal';
import HeartbeatIcon from '../components/HeartbeatIcon';
import styles from './LaboratoryServices.module.css';
import { getPageById } from '../../lib/cms/client';
import { pageIds } from '../../lib/cms/pageIds';

const fallbackDescription = 'Explore laboratory testing, sample collection and health packages at Fatimiyah Hospital.';
const cmsRouteAliases = {
    labor: '/laboratory-services',
    diagnosticServices: '/diagnostic-services',
};
const processStepWidths = ['max-w-[198px]', 'max-w-[198px]', 'max-w-[198px]', 'max-w-[206px]', 'max-w-[175px]', 'max-w-[148px]'];

function richTextBlocks(value) {
    const readText = (node) => {
        if (!node || typeof node !== 'object') return '';
        if (Array.isArray(node)) return node.map(readText).join('');
        return `${typeof node.text === 'string' ? node.text : ''}${readText(node.children)}`;
    };

    return (value?.root?.children || [])
        .map((block) => ({ tag: block.tag || block.type, text: readText(block).trim() }))
        .filter(({ text }) => text);
}

function getPageLink(link) {
    if (link?.type === 'custom' && typeof link.url === 'string') return link.url;

    const slug = link?.reference?.value?.slug;
    if (typeof slug !== 'string' || !slug) return null;

    return cmsRouteAliases[slug] || `/${slug.replace(/^\/+/, '')}`;
}

function SectionHeading({ eyebrow, title, description, id }) {
    if (!title) return null;

    return <header className="flex w-full flex-col items-center gap-3 text-center">
        {eyebrow && <p className="flex items-center gap-2 text-[20px] font-semibold uppercase tracking-[.3px] text-[#d0474f]">{eyebrow}<HeartbeatIcon /></p>}
        <h2 className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b] max-[768px]:text-[clamp(28px,6vw,40px)]" id={id}>{title}</h2>
        {description && <p className="max-w-[800px] text-[16px] leading-[26px] text-[#555] max-[768px]:text-[15px]">{description}</p>}
    </header>;
}

export async function generateMetadata() {
    const page = await getPageById(pageIds.laboratoryServices);
    return {
        title: page?.meta?.title || `${page?.title || 'Laboratory Services'} | Fatimiyah Hospital`,
        description: page?.meta?.description || fallbackDescription,
    };
}

export default async function LaboratoryServicesPage() {
    const page = await getPageById(pageIds.laboratoryServices);

    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center"><p role="alert">Laboratory information is temporarily unavailable. Please try again shortly.</p></main>;
    }

    const layout = Array.isArray(page.layout) ? page.layout : [];
    const heroBlocks = richTextBlocks(page.hero?.richText);
    const heroTitle = heroBlocks.find(({ tag }) => tag === 'h1')?.text || page.title;
    const heroDescription = heroBlocks.find(({ tag }) => tag === 'paragraph')?.text;

    const overviewBlock = layout.find(({ blockName }) => blockName === 'ourLab');
    const overviewText = overviewBlock?.columns?.find(({ type }) => type === 'text');
    const overviewBlocks = richTextBlocks(overviewText?.text);
    const overviewImage = overviewBlock?.columns?.find(({ type }) => type === 'media')?.media?.url;
    const overviewLink = overviewText?.enableLink ? overviewText.link : null;

    const capabilitiesBlock = layout.find(({ blockName }) => blockName === 'ourCapabilities');
    const capabilityColumn = capabilitiesBlock?.columns?.find(({ type }) => type === 'array');
    const capabilityContent = capabilityColumn?.arraySection?.[0];
    const capabilityHeading = richTextBlocks(capabilityContent?.mainBox);
    const capabilities = (capabilityContent?.features || []).filter((item) => item?.title);

    const packageBlock = layout.find(({ blockName }) => blockName === 'healthPackage');
    const packageHeading = richTextBlocks(packageBlock?.introContent);
    const packages = (packageBlock?.selectedDocs || []).map(({ value }) => ({
        id: value?.id || value?.title,
        title: value?.title,
        description: value?.description,
        icon: value?.icon?.url,
        tests: (value?.includes || []).map(({ item }) => item).filter((item) => typeof item === 'string' && item.trim()),
        buttonLabel: value?.buttonLink?.label,
        href: getPageLink(value?.buttonLink),
    })).filter(({ title }) => title);

    const processBlock = layout.find(({ blockName }) => blockName === 'howItWorks');
    const processHeading = richTextBlocks(processBlock?.columns?.[0]?.text);
    const processSteps = richTextBlocks(processBlock?.columns?.[1]?.text)
        .map(({ text }) => text)
        .filter(Boolean);

    const ctaBlock = layout.find(({ blockName }) => blockName === 'visitCta');
    const ctaContent = richTextBlocks(ctaBlock?.richText);
    const ctaActions = (ctaBlock?.links || []).flatMap(({ link }, index) => {
        const href = getPageLink(link);
        if (!link?.label || !href) return [];
        return [{ label: link.label, href, variant: index === 0 ? 'primary' : 'secondary' }];
    });

    return <main className="bg-[#fbfbfb]">
        <PageHero title={heroTitle} description={heroDescription} breadcrumb={['Diagnostic Services', page.title]} image={page.hero?.media?.url} variant="laboratory" />

        {overviewBlocks.length > 0 && <section className="bg-white px-16 py-[100px] max-[768px]:px-6 max-[768px]:py-16 max-[580px]:px-4 max-[580px]:py-12" aria-labelledby="lab-overview-title">
            <div className="mx-auto grid w-full max-w-[1792px] grid-cols-[minmax(0,1fr)_minmax(360px,760px)] items-center gap-20 max-[1100px]:grid-cols-2 max-[1100px]:gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-9">
                <div className="flex flex-col items-start gap-7 max-[580px]:gap-5">
                    {overviewBlocks.find(({ tag }) => tag === 'h4')?.text && <p className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[.21px] text-[#d0474f]">{overviewBlocks.find(({ tag }) => tag === 'h4').text}<HeartbeatIcon /></p>}
                    {overviewBlocks.find(({ tag }) => tag === 'h2')?.text && <h2 className="text-[clamp(32px,2.5vw,48px)] font-semibold leading-[1.2] text-[#2b2b2b]" id="lab-overview-title">{overviewBlocks.find(({ tag }) => tag === 'h2').text}</h2>}
                    <div className="grid gap-5 text-[16px] leading-[1.6] text-[#555]">
                        {overviewBlocks.filter(({ tag }) => tag === 'paragraph').map(({ text }, index) => <p key={`${index}-${text}`}>{text}</p>)}
                    </div>
                    {overviewLink?.label && getPageLink(overviewLink) && <Link href={getPageLink(overviewLink)} className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#174c63] px-8 py-4 text-[16px] font-semibold text-white no-underline transition-colors hover:bg-[#123d50] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#d0474f] motion-reduce:transition-none">{overviewLink.label}</Link>}
                </div>
                {overviewImage && <Image src={overviewImage} alt={overviewBlocks.find(({ tag }) => tag === 'h2')?.text || 'Fatimiyah Hospital laboratory'} width={760} height={520} sizes="(max-width: 768px) 100vw, 50vw" className="block h-[520px] w-full rounded-xl object-cover shadow-[0_20px_40px_#0000000d] max-[768px]:h-[min(66vw,420px)] max-[580px]:min-h-[240px]" />}
            </div>
        </section>}

        {capabilityHeading.length > 0 && <section className="flex flex-col items-center gap-16 bg-[#f8fafc] px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12" aria-labelledby="lab-capabilities-title">
            <SectionHeading eyebrow={capabilityHeading.find(({ tag }) => tag === 'h4')?.text} title={capabilityHeading.find(({ tag }) => tag === 'h2')?.text} description={capabilityHeading.find(({ tag }) => tag === 'paragraph')?.text} id="lab-capabilities-title" />
            <div className="grid w-full max-w-[1792px] grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">
                {capabilities.map((item, index) => <InfoCard key={item.id || item.title} title={item.title} description={item.description} icon={item.icon?.url} variant="capability" index={index} />)}
            </div>
        </section>}

        {packageHeading.length > 0 && <section className="flex flex-col items-center gap-16 bg-[#f8fafc] px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12" id="packages" aria-labelledby="lab-packages-title">
            <SectionHeading eyebrow={packageHeading.find(({ tag }) => tag === 'h4')?.text} title={packageHeading.find(({ tag }) => tag === 'h1')?.text} description={packageHeading.find(({ tag }) => tag === 'paragraph')?.text} id="lab-packages-title" />
            <div className="grid w-full max-w-[1792px] grid-cols-4 gap-6 max-[1100px]:grid-cols-2 max-[580px]:grid-cols-1 max-[580px]:gap-4">
                {packages.map((item) => <HealthPackageCard key={item.id} {...item} />)}
            </div>
        </section>}

        {processHeading.length > 0 && <section className="flex flex-col items-center gap-20 bg-white px-16 py-[100px] max-[768px]:gap-10 max-[768px]:px-6 max-[768px]:py-16 max-[580px]:gap-8 max-[580px]:px-4 max-[580px]:py-12" aria-labelledby="lab-process-title">
            <SectionHeading eyebrow={processHeading.find(({ tag }) => tag === 'h4')?.text} title={processHeading.find(({ tag }) => tag === 'h2')?.text} id="lab-process-title" />
            <ol className="grid w-full max-w-[1792px] grid-cols-6 gap-[22px] max-[1100px]:grid-cols-3 max-[1100px]:gap-y-10 max-[580px]:grid-cols-2 max-[580px]:gap-x-4 max-[580px]:gap-y-8">
                {processSteps.map((step, index) => <ScrollReveal as="li" transitionClassName="" className={`${styles.step} relative flex min-w-0 flex-col items-center gap-5 text-center`} key={`${index}-${step}`}>
                    <span className="z-[1] grid h-16 w-16 place-items-center rounded-full bg-[#174c63] font-[family-name:var(--font-inter)] text-[28px] font-extrabold leading-none text-white max-[580px]:h-14 max-[580px]:w-14 max-[580px]:text-[24px]">{index + 1}</span>
                    <h3 className={`${processStepWidths[index] || 'max-w-[198px]'} text-[24px] font-semibold leading-[1.35] text-[#2b2b2b] max-[768px]:text-[17px] max-[580px]:text-[16px]`}>{step}</h3>
                </ScrollReveal>)}
            </ol>
        </section>}

        {ctaContent.length > 0 && <VisitCTA eyebrow={ctaContent[0]?.text} title={ctaContent[1]?.text} description={ctaContent.find(({ tag }) => tag === 'paragraph')?.text} actions={ctaActions} />}
    </main>;
}
