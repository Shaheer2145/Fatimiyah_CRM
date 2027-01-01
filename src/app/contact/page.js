import Link from 'next/link';
import ContactUs from '../components/ContactUS/ContactUs';
import VisitorInfoCard from '../components/ContactUS/VisitorInfoCard';
import HeartbeatIcon from '../components/HeartbeatIcon';
import PageHero from '../components/PageHero/PageHero';
import { getPageById } from '../../lib/cms/client';
import { getCmsPageMetadata } from '../../lib/cms/metadata';
import { pageIds } from '../../lib/cms/pageIds';

function textFromNode(node) {
    if (!node || typeof node !== 'object') return '';
    if (Array.isArray(node)) return node.map(textFromNode).join(' ');
    return `${typeof node.text === 'string' ? node.text : ''} ${textFromNode(node.children)}`;
}

function richTextParts(value) {
    return (value?.root?.children || []).map((block) => ({
        tag: block.tag || block.type,
        text: textFromNode(block).replace(/\s+/g, ' ').trim(),
    })).filter(({ text }) => text);
}

function getPageLink(link) {
    if (link?.type === 'custom' && typeof link.url === 'string') return link.url;
    const slug = link?.reference?.value?.slug;
    return typeof slug === 'string' && slug ? `/${slug.replace(/^\/+/, '')}` : null;
}

function SectionEyebrow({ children }) {
    if (!children) return null;
    return <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">
        {children}
        <HeartbeatIcon className="h-3 w-8 shrink-0" />
    </p>;
}

function ContactActions({ links }) {
    const actions = (links || []).flatMap(({ link }) => {
        const href = getPageLink(link);
        if (!href || !link?.label) return [];
        return [{ href, label: link.label, newTab: Boolean(link.newTab) }];
    });

    if (!actions.length) return null;
    return <div className="flex flex-wrap items-center gap-2.5">
        {actions.map((action, index) => <Link
            key={`${action.label}-${action.href}`}
            href={action.href}
            target={action.newTab ? '_blank' : undefined}
            rel={action.newTab ? 'noreferrer' : undefined}
            className={index === 0
                ? 'inline-flex min-h-8 items-center justify-center rounded-md bg-[#d0474f] px-3 py-2 text-[10px] font-semibold leading-none text-white transition-colors hover:bg-[#b7353e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none'
                : 'inline-flex min-h-8 items-center justify-center rounded-md border border-[#174c63] bg-white px-3 py-2 text-[10px] font-semibold leading-none text-[#174c63] transition-colors hover:bg-[#f3f7f9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none'}
        >{action.label}</Link>)}
    </div>;
}

export async function generateMetadata() {
    return getCmsPageMetadata(pageIds.contact);
}

export default async function ContactPage() {
    const page = await getPageById(pageIds.contact);
    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center">
            <p role="alert">Contact information is temporarily unavailable. Please try again shortly.</p>
        </main>;
    }

    const layout = Array.isArray(page.layout) ? page.layout : [];
    const heroParts = richTextParts(page.hero?.richText);
    const heroTitle = heroParts.find(({ tag }) => tag === 'h1' || tag === 'h2')?.text
        || heroParts[0]?.text
        || page.title.trim();
    const heroDescription = heroParts.find(({ tag }) => tag === 'paragraph')?.text;
    const distinctHeroDescription = heroDescription && heroDescription !== heroTitle
        ? heroDescription
        : undefined;

    const formBlock = layout.find(({ blockType }) => blockType === 'formBlock');
    const formIntro = formBlock?.enableIntro ? richTextParts(formBlock.introContent) : [];
    const coverMedia = layout.find(({ blockName }) => blockName === 'contactCover')?.media;

    const locationBlock = layout.find(({ blockName }) => blockName === 'location');
    const addressSection = locationBlock?.columns?.find(({ type }) => type === 'array')?.arraySection?.[0];
    const addressParts = richTextParts(addressSection?.mainBox);
    const addressTitle = addressParts.find(({ tag }) => tag === 'h1' || tag === 'h2')?.text;
    const address = addressParts.find(({ tag }) => tag === 'paragraph')?.text;
    const mapEmbedUrl = address
        ? `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
        : null;
    const locationFeatures = addressSection?.features || [];
    const locationActions = layout.find(({ blockName }) => blockName === 'locationButtons')?.links || [];

    const visitBlock = layout.find(({ blockName }) => blockName === 'planYourVisit');
    const visitSection = visitBlock?.columns?.find(({ type }) => type === 'array')?.arraySection?.[0];
    const visitParts = richTextParts(visitSection?.mainBox);
    const visitCards = (visitSection?.features || []).filter((feature) => feature?.title);

    return <main className="bg-white text-[#2b2b2b]">
        <PageHero
            title={heroTitle}
            description={distinctHeroDescription}
            image={page.hero?.media?.url}
            breadcrumb={heroTitle}
            variant="contact"
        />

        <ContactUs
            form={formBlock?.form}
            eyebrow={formIntro.find(({ tag }) => tag === 'h4')?.text}
            title={formIntro.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text}
            description={formIntro.find(({ tag }) => tag === 'paragraph')?.text}
            cover={coverMedia}
        />

        {(mapEmbedUrl || address || locationFeatures.length > 0) && <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="contact-location-heading">
            <div className="mx-auto grid max-w-[1792px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,1fr)]">
                {mapEmbedUrl && <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-200 sm:min-h-[360px] lg:min-h-[440px]">
                    <iframe
                        src={mapEmbedUrl}
                        title={`Google Map showing ${address}`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 h-full w-full border-0"
                    />
                </div>}
                <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                    <div>
                        {addressTitle && <h2 id="contact-location-heading" className="mb-3 text-2xl font-semibold tracking-tight text-[#174c63] sm:text-3xl">{addressTitle}</h2>}
                        {address && <p className="mb-7 max-w-prose text-sm leading-7 text-slate-600 sm:text-base">{address}</p>}
                        {locationFeatures.length > 0 && <dl className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {locationFeatures.filter((feature) => feature?.title).map((feature) => <div key={feature.id || feature.title}>
                                <dt className="mb-1 text-sm font-semibold text-slate-900">{feature.title}</dt>
                                <dd className="text-sm leading-6 text-slate-600">{feature.description}</dd>
                            </div>)}
                        </dl>}
                    </div>
                    <ContactActions links={locationActions} />
                </div>
            </div>
        </section>}

        {visitCards.length > 0 && <section className="bg-[#f8fafc] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="contact-visit-heading">
            <div className="mx-auto max-w-[1792px]">
                <SectionEyebrow>{visitParts.find(({ tag }) => tag === 'h4')?.text}</SectionEyebrow>
                {visitParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text && <h2 id="contact-visit-heading" className="mb-3 text-3xl font-semibold tracking-tight text-[#292929] sm:text-4xl">{visitParts.find(({ tag }) => tag === 'h2' || tag === 'h1').text}</h2>}
                {visitParts.find(({ tag }) => tag === 'paragraph')?.text && <p className="mb-8 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{visitParts.find(({ tag }) => tag === 'paragraph').text}</p>}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {visitCards.map((card) => <VisitorInfoCard key={card.id || card.title} card={card} />)}
                </div>
            </div>
        </section>}
    </main>;
}
