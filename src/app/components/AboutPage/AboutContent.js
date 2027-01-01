import InfoCard from '../InfoCard/InfoCard';
import PageHero from '../PageHero/PageHero';
import VisitCTA from '../VisitCTA/VisitCTA';
import AboutEditorialSection from './AboutEditorialSection';
import FacilityCard from './FacilityCard';
import LeadershipCard from './LeadershipCard';
import MilestoneTimeline from './MilestoneTimeline';
import PresidentMessage from './PresidentMessage';
import PurposeCard from './PurposeCard';

function textFromNode(node) {
    if (!node || typeof node !== 'object') return '';
    if (Array.isArray(node)) return node.map(textFromNode).join('');
    if (node.type === 'linebreak') return '\n';
    if (typeof node.text === 'string') return node.text;
    return textFromNode(node.children || node.root?.children);
}

function richTextParts(value) {
    return (value?.root?.children || []).map((block) => ({
        tag: block.tag || block.type,
        text: textFromNode(block).replace(/\s+$/g, '').trim(),
    })).filter(({ text }) => text);
}

function paragraphsFrom(value) {
    return richTextParts(value)
        .filter(({ tag }) => tag === 'paragraph')
        .flatMap(({ text }) => text.split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean));
}

function getGroupSection(block) {
    return block?.columns?.find(({ groupSection }) =>
        groupSection?.mainTitle || groupSection?.badgeText || groupSection?.description,
    )?.groupSection || null;
}

function getArraySection(block) {
    return block?.columns?.find(({ arraySection }) => Array.isArray(arraySection) && arraySection.length)
        ?.arraySection?.[0] || null;
}

function getMedia(block) {
    return block?.columns?.find(({ media }) => media?.url)?.media || null;
}

function getSelectedDocs(block, relationTo) {
    return (block?.selectedDocs || [])
        .filter((document) => document.relationTo === relationTo)
        .map((document) => document.value)
        .filter((document) => document && typeof document === 'object');
}

function getCmsLink(link) {
    if (link?.type === 'custom' && typeof link.url === 'string' && link.url.trim()) return link.url.trim();
    const slug = link?.reference?.value?.slug;
    return typeof slug === 'string' && slug.trim() ? `/${slug.replace(/^\/+/, '')}` : null;
}

function SectionHeading({ eyebrow, title, id }) {
    if (!eyebrow && !title) return null;

    return (
        <header className="mb-9 sm:mb-12">
            {eyebrow && <p className="mb-3 flex items-center text-sm font-semibold uppercase tracking-wide text-[#d0474f] sm:text-base">{eyebrow}<span className="ml-2 inline-flex" aria-hidden="true"><svg width="45" height="16" viewBox="0 0 45 16" fill="none"><path d="M.5 7.35h8.7c3.1-.2 4.1-3.8 4.6-4.3.8-.6 1.5 6 3 7.8.7.9 1.1-4.5 2.5-5.4 1.4-.9 2.8-4.2 3.7-2.2.9 2 1.2 5.1 2.3 6.5.9 1.2 1.2-4.3 2.2-5.9.8-1.2 1.3 4.4 2.4 6.2 1 1.6 1.3-2.4 2.4-3.2.6-.4 1.2.5 1.9.6l4.8-.1" stroke="#d0474f" strokeLinecap="round" /></svg></span></p>}
            {title && <h2 id={id} className="text-3xl font-semibold leading-tight text-[#2b2b2b] sm:text-4xl">{title}</h2>}
        </header>
    );
}

function contentBlock(layout, name) {
    return layout.find((block) => block.blockName === name) || null;
}

export default function AboutContent({ page }) {
    const layout = Array.isArray(page?.layout) ? page.layout : [];
    const storyBlock = contentBlock(layout, 'ourStory');
    const storyGroup = getGroupSection(storyBlock);
    const storyMedia = getMedia(storyBlock);
    const storyParagraphs = paragraphsFrom(storyGroup?.description);
    const milestones = (storyGroup?.features || [])
        .map((item) => ({
            year: item.year || item.title,
            description: item.description || item.featureText,
        }))
        .filter((item) => item.year && item.description);

    const purposeSection = getArraySection(contentBlock(layout, 'ourPurpose'));
    const purposeParts = richTextParts(purposeSection?.mainBox);
    const purposeFeatures = purposeSection?.features || [];

    const presidentBlock = contentBlock(layout, 'presidentMessage');
    const presidentGroup = getGroupSection(presidentBlock);
    const presidentMedia = getMedia(presidentBlock);
    const presidentParts = richTextParts(presidentGroup?.description);
    const presidentName = presidentBlock?.presidentName || presidentGroup?.presidentName || '';
    const presidentRole = presidentBlock?.presidentRole || presidentGroup?.presidentRole || '';

    const whyChooseSection = getArraySection(contentBlock(layout, 'whyChooseUs'));
    const whyChooseParts = richTextParts(whyChooseSection?.mainBox);
    const patientBenefits = whyChooseSection?.features || [];

    const leadershipBlock = layout.find((block) => block.blockType === 'archive' && block.blockName === 'teams');
    const leadershipParts = richTextParts(leadershipBlock?.introContent);
    const leadershipTeam = getSelectedDocs(leadershipBlock, 'leadership').map((person) => ({
        id: person.id,
        name: person.name?.trim(),
        role: person.roleTitle,
        department: person.division,
        image: person.photo?.url,
        imageAlt: person.photo?.alt?.trim() || person.name,
    })).filter((person) => person.name && person.image);

    const nursingBlock = contentBlock(layout, 'nursing');
    const nursingGroup = getGroupSection(nursingBlock);
    const nursingMedia = getMedia(nursingBlock);

    const facilitiesBlock = layout.find((block) => block.blockType === 'archive' && block.blockName === 'facilities');
    const facilitiesParts = richTextParts(facilitiesBlock?.introContent);
    const facilities = getSelectedDocs(facilitiesBlock, 'facilities').map((facility) => ({
        id: facility.id,
        title: facility.title,
        description: facility.description,
        image: facility.icon?.url,
        imageAlt: facility.icon?.alt?.trim() || facility.title,
    })).filter((facility) => facility.title && facility.image);

    const ctaBlock = contentBlock(layout, 'stayUpdated');
    const ctaParts = richTextParts(ctaBlock?.richText);
    const currentPath = page.slug ? `/${page.slug.replace(/^\/+|\/+$/g, '')}` : null;
    const routeFallbacks = {
        'book an appointment': '/schedule',
        'find a doctor': '/schedule',
        'contact us': '/contact',
    };
    const actions = (ctaBlock?.links || []).map(({ link }) => {
        if (!link?.label) return null;
        const label = link.label.trim();
        const apiHref = getCmsLink(link);
        const isCurrentPageTarget = apiHref?.replace(/\/$/, '') === currentPath;
        // The current CMS records point all three CTA links back to /about. Keep the CMS labels
        // and use the existing destination routes until those references are corrected in Payload.
        const href = isCurrentPageTarget ? routeFallbacks[label.toLowerCase()] : apiHref;
        if (!href) return null;
        const variant = label.toLowerCase() === 'contact us' ? 'secondary' : label.toLowerCase() === 'find a doctor' ? 'accent' : 'primary';
        return { label, href, variant };
    }).filter(Boolean);

    const heroParts = richTextParts(page.hero?.richText);
    const heroTitle = heroParts.find(({ tag }) => tag === 'h1' || tag === 'h2')?.text || page.title?.trim();
    const heroDescription = heroParts.find(({ tag }) => tag === 'paragraph')?.text;
    const heroMedia = page.hero?.media;
    const heroAlt = heroMedia?.alt?.trim();
    const cmsHeroImage = heroMedia?.url && heroMedia.updatedAt
        ? `${heroMedia.url}${heroMedia.url.includes('?') ? '&' : '?'}v=${encodeURIComponent(heroMedia.updatedAt)}`
        : heroMedia?.url;
    const heroImage = cmsHeroImage;

    return (
        <main className="bg-[#fbfbfb] text-[#2b2b2b]">
            <PageHero
                title={heroTitle}
                description={heroDescription}
                image={heroImage}
                imageAlt={heroAlt && !/^(hero)?image$/i.test(heroAlt) ? heroAlt : 'Fatimiyah Hospital exterior in Karachi'}
                breadcrumb={page.title?.trim()}
                variant="about"
            />

            {storyGroup && storyParagraphs.length > 0 && storyMedia?.url && <AboutEditorialSection
                eyebrow={storyGroup.badgeText}
                title={storyGroup.mainTitle}
                paragraphs={storyParagraphs}
                image={storyMedia.url}
                imageAlt={storyMedia.alt?.trim() || 'Fatimiyah Hospital exterior in Karachi'}
            >
                {milestones.length > 0 && <MilestoneTimeline milestones={milestones} />}
            </AboutEditorialSection>}

            {purposeFeatures.length > 0 && <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="mission-vision-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="mission-vision-heading" eyebrow={purposeParts.find(({ tag }) => tag === 'h4')?.text} title={purposeParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text} />
                    <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-6">
                        {purposeFeatures.filter((feature) => feature?.title).map((feature) => <PurposeCard
                            key={feature.id || feature.title}
                            title={feature.title}
                            icon={feature.icon}
                            statements={(feature.description || '').split(/\r?\n+/).map((statement) => statement.trim()).filter(Boolean)}
                        />)}
                    </div>
                </div>
            </section>}

            {presidentGroup && presidentParts.length > 0 && presidentMedia?.url && <PresidentMessage
                badge={presidentGroup.badgeText}
                title={presidentGroup.mainTitle}
                message={presidentParts.filter(({ tag }) => tag === 'paragraph').map(({ text }) => text)}
                image={presidentMedia.url}
                imageAlt={presidentMedia.alt?.trim() || 'President of Fatimiyah Hospital'}
                personName={presidentName}
                personRole={presidentRole}
            />}

            {leadershipTeam.length > 0 && <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="leadership-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading
                        id="leadership-heading"
                        eyebrow={leadershipParts.find(({ tag }) => tag === 'h4')?.text}
                        title={leadershipParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text}
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {leadershipTeam.map((person) => <LeadershipCard key={person.id || person.name} person={person} />)}
                    </div>
                </div>
            </section>}

            {whyChooseSection && patientBenefits.length > 0 && <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="patient-benefits-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="patient-benefits-heading" eyebrow={whyChooseParts.find(({ tag }) => tag === 'h4')?.text} title={whyChooseParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text} />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {patientBenefits.filter((benefit) => benefit?.title).map((benefit) => <InfoCard
                            key={benefit.id || benefit.title}
                            title={benefit.title.trim()}
                            description={benefit.description}
                            icon={benefit.icon}
                            variant="aboutBenefit"
                        />)}
                    </div>
                </div>
            </section>}

            {nursingGroup && paragraphsFrom(nursingGroup.description).length > 0 && nursingMedia?.url && <AboutEditorialSection
                eyebrow={nursingGroup.badgeText}
                title={nursingGroup.mainTitle}
                paragraphs={paragraphsFrom(nursingGroup.description)}
                image={nursingMedia.url}
                imageAlt={nursingMedia.alt?.trim() || 'Fatimiyah Hospital School of Nursing building'}
            />}

            {facilities.length > 0 && <section className="bg-[#f5f8fb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="facilities-heading">
                <div className="mx-auto max-w-[1792px]">
                    <SectionHeading id="facilities-heading" eyebrow={facilitiesParts.find(({ tag }) => tag === 'h4')?.text} title={facilitiesParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text} />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {facilities.map((facility) => <FacilityCard key={facility.id || facility.title} facility={facility} />)}
                    </div>
                </div>
            </section>}

            {(ctaParts.length > 0 || actions.length > 0) && <VisitCTA
                eyebrow={ctaParts.find(({ tag }) => tag === 'h4')?.text || ''}
                title={ctaParts.find(({ tag }) => tag === 'h2' || tag === 'h1')?.text || ''}
                description={ctaParts.find(({ tag }) => tag === 'paragraph')?.text || ''}
                actions={actions}
            />}
        </main>
    );
}
