function plainText(node) {
    if (!node || typeof node !== 'object') return '';
    if (typeof node.text === 'string') return node.text;
    if (node.type === 'linebreak') return ' ';
    return Array.isArray(node.children) ? node.children.map(plainText).join('') : '';
}

function richTextParts(richText) {
    return (richText?.root?.children || []).map((node) => ({
        type: node.type,
        tag: node.tag,
        text: plainText(node).trim(),
    })).filter((part) => part.text);
}

function firstText(parts, predicate) {
    return parts.find(predicate)?.text || '';
}

function getLinkTarget(link) {
    if (!link || typeof link !== 'object') return '';
    if (typeof link.url === 'string' && link.url) return link.url;

    const reference = link.reference?.value;
    if (typeof reference?.url === 'string' && reference.url) return reference.url;
    if (typeof reference?.slug === 'string' && reference.slug) return `/${reference.slug}`;
    return '';
}

function getMailtoHref(node) {
    if (!node || typeof node !== 'object') return '';
    if (typeof node.fields?.url === 'string' && node.fields.url.startsWith('mailto:')) return node.fields.url;
    if (!Array.isArray(node.children)) return '';
    return node.children.map(getMailtoHref).find(Boolean) || '';
}

function mapLink(link) {
    const value = link?.link || link;
    return {
        label: typeof value?.label === 'string' ? value.label.trim() : '',
        href: getLinkTarget(value),
    };
}

function resolveApplyHref(link, emailHref, pageSlug, subject) {
    const target = getLinkTarget(link?.link || link);
    const referenceSlug = (link?.link || link)?.reference?.value?.slug;
    if (referenceSlug === pageSlug && emailHref) {
        return `${emailHref}${emailHref.includes('?') ? '&' : '?'}subject=${encodeURIComponent(subject)}`;
    }
    return target;
}

function getOpeningBlocks(page, emailHref) {
    const block = page?.layout?.find((item) => item.blockType === 'archive' && item.blockName === 'opennings');
    const parts = richTextParts(block?.introContent);
    const jobs = (block?.selectedDocs || [])
        .filter((entry) => entry.relationTo === 'jobs' && entry.value)
        .map(({ value }) => {
            const action = mapLink(value.links?.[0]);
            return {
                id: value.id,
                title: value.title?.trim() || '',
                department: value.department?.trim() || '',
                schedule: (value.roles || value.time || '').trim(),
                location: value.location?.trim() || '',
                experience: value.years?.trim() || '',
                credential: value.registered?.trim() || '',
                description: value.description?.trim() || '',
                applyHref: resolveApplyHref(value.links?.[0], emailHref, page.slug, `Application - ${value.title?.trim() || ''}`),
                applyLabel: action.label,
            };
        });

    return {
        eyebrow: firstText(parts, (part) => part.tag === 'h4'),
        title: firstText(parts, (part) => part.tag === 'h1' || part.tag === 'h2'),
        description: firstText(parts, (part) => part.type === 'paragraph'),
        jobs,
    };
}

function getInternshipBlocks(page, emailHref) {
    const block = page?.layout?.find((item) => item.blockType === 'archive' && item.blockName === 'internships');
    const parts = richTextParts(block?.introContent);
    const internships = (block?.selectedDocs || [])
        .filter((entry) => entry.relationTo === 'internships' && entry.value)
        .map(({ value }) => {
            const action = mapLink(value.link);
            return {
                id: value.id,
                title: value.title?.trim() || '',
                field: value.badge?.trim() || '',
                duration: value.duration?.trim() || '',
                eligibility: value.eligibility?.trim() || '',
                isOpen: Boolean(value.isOpen),
                applyHref: resolveApplyHref(value.link, emailHref, page.slug, `Application - ${value.title?.trim() || ''}`),
                applyLabel: action.label,
            };
        });

    return {
        eyebrow: firstText(parts, (part) => part.tag === 'h4'),
        title: firstText(parts, (part) => part.tag === 'h2' || part.tag === 'h1'),
        description: firstText(parts, (part) => part.type === 'paragraph'),
        items: internships,
    };
}

function getRecruitmentSteps(page) {
    const block = page?.layout?.find((item) => item.blockType === 'content' && item.blockName === 'howToJoin');
    return (block?.columns || []).map((column) => {
        const parts = richTextParts(column.text);
        return {
            title: firstText(parts, (part) => part.tag?.startsWith('h')),
            description: firstText(parts, (part) => part.type === 'paragraph'),
        };
    }).filter((step) => step.title);
}

function getBenefits(page) {
    const block = page?.layout?.find((item) => item.blockType === 'content' && item.blockName === 'Join');
    const section = block?.columns?.[0]?.arraySection?.[0];
    const group = block?.columns?.[0]?.groupSection;
    const descriptionParts = richTextParts(group?.description);

    return {
        eyebrow: group?.badgeText?.trim() || '',
        title: group?.mainTitle?.trim() || '',
        description: firstText(descriptionParts, (part) => part.type === 'paragraph'),
        items: (section?.features || []).map((feature) => ({
            title: feature.title?.trim() || '',
            description: feature.description?.trim() || '',
            icon: feature.icon || null,
        })).filter((feature) => feature.title),
    };
}

function getCta(page) {
    const block = page?.layout?.find((item) => item.blockType === 'cta');
    const parts = richTextParts(block?.richText);
    const action = mapLink(block?.links?.[0]);
    const emailHref = getMailtoHref(block?.richText?.root);

    return {
        eyebrow: firstText(parts, (part) => part.tag === 'h4'),
        title: firstText(parts, (part) => part.tag === 'h2' || part.tag === 'h1'),
        description: firstText(parts, (part) => part.type === 'paragraph'),
        action: {
            ...action,
            href: resolveApplyHref(block?.links?.[0], emailHref, page.slug, 'Career Application'),
        },
        emailHref,
    };
}

export function mapCareersPage(page) {
    if (!page || !Array.isArray(page.layout)) return null;

    const heroParts = richTextParts(page.hero?.richText);
    const heroDescription = firstText(heroParts, (part) => part.type === 'paragraph');
    const cta = getCta(page);
    const benefits = getBenefits(page);
    const openings = getOpeningBlocks(page, cta.emailHref);
    const internships = getInternshipBlocks(page, cta.emailHref);
    const recruitmentSteps = getRecruitmentSteps(page);
    const recruitmentBlockName = page.layout.find((item) => item.blockName === 'howToJoin')?.blockName || '';

    return {
        title: page.title?.trim() || '',
        hero: {
            title: firstText(heroParts, (part) => part.tag?.startsWith('h')),
            description: heroDescription,
            image: page.hero?.media?.url || '',
        },
        benefits,
        openings,
        recruitment: {
            title: recruitmentBlockName.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (character) => character.toUpperCase()),
            steps: recruitmentSteps,
        },
        internships,
        cta,
        metadata: {
            title: page.meta?.title?.trim() || firstText(heroParts, (part) => part.tag?.startsWith('h')) || page.title,
            description: page.meta?.description?.trim() || heroDescription,
        },
    };
}
