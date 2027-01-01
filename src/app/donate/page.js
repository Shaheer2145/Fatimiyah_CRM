import Link from 'next/link';
import PageHero from '../components/PageHero/PageHero';
import Image from '../components/SiteImage';
import InfoCard from '../components/InfoCard/InfoCard';
import FAQ from '../components/FAQ/FAQ';
import NumberedStepsSection from '../components/NumberedStepsSection';
import DonationForm from '../components/Donate/DonationForm';
import DonationCategoryCard from '../components/Donate/DonationCategoryCard';
import DonorStoryCard from '../components/Donate/DonorStoryCard';
import HeartbeatIcon from '../components/HeartbeatIcon';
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

function getContentParts(block, type = 'text') {
    const column = block?.columns?.find((item) => item.type === type);
    return richTextParts(column?.text);
}

function getArraySection(block) {
    return block?.columns?.find((column) => column.type === 'array')?.arraySection?.[0] || null;
}

function getSelectedDocs(block, relationTo) {
    return (block?.selectedDocs || [])
        .filter((document) => document.relationTo === relationTo)
        .map((document) => document.value)
        .filter((document) => document && typeof document === 'object');
}

function getCmsLink(link) {
    if (link?.type === 'custom' && typeof link.url === 'string') return link.url;
    const slug = link?.reference?.value?.slug;
    return typeof slug === 'string' && slug ? `/${slug.replace(/^\/+/, '')}` : null;
}

function getInitials(value) {
    return (value || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function DonationEyebrow({ children }) {
    return <p className="inline-flex items-center text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">{children}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>;
}

function DonationContactCard({ item }) {
    const title = item.title?.trim() || '';
    const highlight = item.highlightText?.trim() || '';
    const href = /phone/i.test(title) && highlight
        ? `tel:${highlight.replace(/[^\d+]/g, '')}`
        : /email/i.test(title) && highlight
            ? `mailto:${highlight}`
            : null;

    return <article className="rounded-xl border border-[#e5ebef] bg-white p-6 shadow-[0_4px_14px_#0000000d]">
        {item.icon?.url && <Image src={item.icon.url} alt="" width={48} height={48} className="h-10 w-10 object-contain" />}
        <h3 className="mt-4 text-lg font-semibold text-[#292929]">{title}</h3>
        {item.description?.trim() && <p className="mt-2 text-sm leading-6 text-[#59666d]">{item.description.trim()}</p>}
        {highlight && (href
            ? <Link href={href} className="mt-4 inline-flex text-sm font-semibold text-[#174c63] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0474f]">{highlight}</Link>
            : <p className="mt-4 text-sm font-semibold text-[#174c63]">{highlight}</p>)}
        {item.timing && <p className="mt-2 text-xs text-[#667078]">{item.timing}</p>}
    </article>;
}

export async function generateMetadata() {
    return getCmsPageMetadata(pageIds.donate);
}

export default async function DonatePage() {
    const page = await getPageById(pageIds.donate);
    if (!page) {
        return <main className="flex min-h-[60vh] items-center justify-center px-6 text-center">
            <p role="alert">Donation information is temporarily unavailable. Please try again shortly.</p>
        </main>;
    }

    const layout = Array.isArray(page.layout) ? page.layout : [];
    const heroParts = richTextParts(page.hero?.richText);
    const heroTitle = heroParts.find(({ tag }) => tag === 'h1' || tag === 'h2')?.text || page.title?.trim();
    const heroDescription = heroParts.find(({ tag }) => tag === 'paragraph')?.text;

    const onlineDonationBlock = layout.find(({ blockName }) => blockName === 'onlineDonation');
    const onlineDonationParts = getContentParts(onlineDonationBlock);
    const donationFormBlock = layout.find((block) => block?.form && typeof block.form === 'object')
        || layout.find((block) => block?.blockType === 'form' || block?.blockType === 'formBlock');

    const impactBlock = layout.find(({ blockName }) => blockName === 'whyDonate');
    const impactSection = getArraySection(impactBlock);
    const impactParts = richTextParts(impactSection?.mainBox);
    const impactCards = impactSection?.features || [];

    const processBlock = layout.find(({ blockName }) => blockName === 'howItWorks');
    const processSection = getArraySection(processBlock);
    const processParts = richTextParts(processSection?.mainBox);
    const processSteps = (processSection?.features || []).filter((step) => step?.title);

    const donorWallBlock = layout.find(({ blockName }) => blockName === 'donorWall');
    const donorTiers = getSelectedDocs(donorWallBlock, 'donorTiers');

    const virtualStepsBlock = layout.find(({ blockName }) => blockName === 'steps');
    const virtualStepsParts = getContentParts(virtualStepsBlock);
    const virtualStepsTitle = virtualStepsParts.find(({ tag }) => tag === 'h4' || tag === 'h2' || tag === 'h1')?.text;
    const virtualSteps = virtualStepsParts.filter(({ tag }) => tag === 'paragraph').map(({ text }) => text);

    const communityBlock = layout.find(({ blockName }) => blockName === 'community');
    const communityParts = richTextParts(communityBlock?.introContent);
    const donorStories = getSelectedDocs(communityBlock, 'virtualDonors').map((donor) => ({
        initials: getInitials(donor.displayName),
        category: donor.badgeLabel,
        donorName: donor.displayName,
        message: donor.message,
        recognition: donor.tier ? `${donor.tier[0].toUpperCase()}${donor.tier.slice(1).toLowerCase()}` : undefined,
        tribute: /remember|memory|memorial/i.test(donor.badgeLabel || ''),
        metaLabel: donor.recognitionNote,
    }));

    const faqBlock = layout.find(({ blockName }) => blockName === 'donationFAQ');
    const faqGroup = faqBlock?.columns?.find((column) => column.type === 'group')?.groupSection;
    const faqText = richTextParts(faqGroup?.description).map(({ text }) => text);
    const faqItems = [];
    for (let index = 0; index + 1 < faqText.length; index += 2) {
        faqItems.push({ question: faqText[index], answer: faqText[index + 1] });
    }

    const contactBlock = layout.find(({ blockName }) => blockName === 'contact');
    const contactParts = getContentParts(contactBlock);
    const contactSection = getArraySection(contactBlock);
    const contactItems = contactSection?.features || [];

    const ctaBlock = layout.find(({ blockType }) => blockType === 'cta');
    const ctaItem = ctaBlock?.links?.[0]?.link;
    const ctaHref = getCmsLink(ctaItem);
    const currentPagePath = page.slug ? `/${page.slug.replace(/^\/+/, '')}` : null;
    const effectiveCtaHref = ctaHref === currentPagePath ? '/wall-of-honour' : ctaHref;
    const showCta = Boolean(ctaItem?.label && effectiveCtaHref);

    return <main className="bg-[#fbfbfb] text-[#2b2b2b]">
        <PageHero
            title={heroTitle}
            description={heroDescription}
            image={page.hero?.media?.url}
            imageAlt={page.hero?.media?.alt || ''}
            breadcrumb={page.title?.trim()}
            descriptionClassName="max-w-[850px]"
        />

        {(onlineDonationParts.length > 0 || donationFormBlock?.form) && <DonationForm
            form={donationFormBlock?.form}
            submitLabel={donationFormBlock?.form?.submitButtonLabel}
            eyebrow={onlineDonationParts.find(({ tag }) => tag === 'h4')?.text}
            title={onlineDonationParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text}
            description={onlineDonationParts.find(({ tag }) => tag === 'paragraph')?.text}
        />}

        {impactCards.length > 0 && <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donation-impact-heading">
            <div className="mx-auto max-w-[1792px]">
                <header className="mb-8 text-center">
                    {impactParts.find(({ tag }) => tag === 'h4')?.text && <DonationEyebrow>{impactParts.find(({ tag }) => tag === 'h4').text}</DonationEyebrow>}
                    {impactParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text && <h2 id="donation-impact-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">{impactParts.find(({ tag }) => tag === 'h2' || tag === 'h1').text}</h2>}
                </header>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {impactCards.filter((card) => card?.title).map((card) => <InfoCard key={card.id || card.title} title={card.title} description={card.description} icon={card.icon} variant="donationImpact" />)}
                </div>
            </div>
        </section>}

        {processSteps.length > 0 && <NumberedStepsSection
            eyebrow={processParts.find(({ tag }) => tag === 'h4')?.text}
            title={processParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text}
            steps={processSteps}
            id="donation-steps-heading"
            background="bg-[#e7f0ff]"
            layout="cards"
            spacing="py-16 sm:py-20"
        />}

        {donorTiers.length > 0 && <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donor-tiers-heading">
            <div className="mx-auto max-w-[1200px]">
                <header className="mb-8 text-center">
                    <DonationEyebrow>Virtual Donor Wall</DonationEyebrow>
                    <h2 id="donor-tiers-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">Giving Categories</h2>
                </header>
                <div className="grid gap-4 sm:grid-cols-3">
                    {donorTiers.map((tier) => <DonationCategoryCard
                        key={tier.id || tier.name}
                        name={tier.name}
                        amount={(tier.amountLabel || '').replace(/^PKR\s*/i, '')}
                        description={tier.description}
                    />)}
                </div>
                {virtualSteps.length > 0 && <div className="mt-10 rounded-xl bg-[#f7f9fa] p-5 sm:p-7">
                    {virtualStepsTitle && <h3 className="text-lg font-semibold text-[#292929]">{virtualStepsTitle}</h3>}
                    <ol className="mt-4 space-y-3 text-sm text-[#505b61]">
                        {virtualSteps.map((step, index) => <li className="flex items-start gap-3" key={`${step}-${index}`}>
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#174c63] text-xs font-semibold text-white">{index + 1}</span>
                            {step}
                        </li>)}
                    </ol>
                </div>}
            </div>
        </section>}

        {donorStories.length > 0 && <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donor-stories-heading">
            <div className="mx-auto max-w-[1792px]">
                <header className="mb-8 text-center">
                    {communityParts.find(({ tag }) => tag === 'h4')?.text && <DonationEyebrow>{communityParts.find(({ tag }) => tag === 'h4').text}</DonationEyebrow>}
                    {communityParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text && <h2 id="donor-stories-heading" className="mt-2 text-2xl font-semibold text-[#292929] sm:text-3xl">{communityParts.find(({ tag }) => tag === 'h2' || tag === 'h1').text}</h2>}
                    {communityParts.find(({ tag }) => tag === 'paragraph')?.text && <p className="mt-2 text-sm text-[#667078]">{communityParts.find(({ tag }) => tag === 'paragraph').text}</p>}
                </header>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {donorStories.map((story, index) => <DonorStoryCard key={communityBlock.selectedDocs[index]?.value?.id || `${story.donorName}-${index}`} {...story} />)}
                </div>
                {showCta && <p className="mt-6 text-center"><Link href={effectiveCtaHref} className="inline-flex rounded-md bg-[#d0474f] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b93640] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63]">{ctaItem.label}</Link></p>}
            </div>
        </section>}

        {faqItems.length > 0 && <FAQ title={faqGroup?.mainTitle} badge={faqGroup?.badgeText} items={faqItems} useCmsMedia spacingClassName="py-16 sm:py-20" />}

        {contactItems.length > 0 && <section className="bg-[#f7f8fa] px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donation-contact-heading">
            <div className="mx-auto max-w-[1500px]">
                <header className="mb-8 text-center">
                    {contactParts.find(({ tag }) => tag === 'h4')?.text && <DonationEyebrow>{contactParts.find(({ tag }) => tag === 'h4').text}</DonationEyebrow>}
                    {contactParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text && <h2 id="donation-contact-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">{contactParts.find(({ tag }) => tag === 'h2' || tag === 'h1').text}</h2>}
                </header>
                <div className="grid gap-4 md:grid-cols-3">
                    {contactItems.filter((item) => item?.title).map((item) => <DonationContactCard key={item.id || item.title} item={item} />)}
                </div>
            </div>
        </section>}
    </main>;
}
