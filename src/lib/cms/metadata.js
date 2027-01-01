import { getPageById } from './client';

const siteName = 'Fatimiyah Hospital';
const descriptionLimit = 160;

function readText(node) {
    if (!node || typeof node !== 'object') return '';
    if (Array.isArray(node)) return node.map(readText).join(' ');
    if (typeof node.text === 'string') return `${node.text} ${readText(node.children)}`;
    return readText(node.children);
}

function textBlocks(value) {
    return (value?.root?.children || []).map((block) => ({
        tag: block.tag || block.type,
        text: readText(block).replace(/\s+/g, ' ').trim(),
    })).filter(({ text }) => text);
}

function firstLayoutParagraph(layout) {
    for (const block of layout || []) {
        const queue = [block];
        while (queue.length) {
            const current = queue.shift();
            if (!current || typeof current !== 'object') continue;
            if (current.type === 'paragraph') {
                const text = readText(current).replace(/\s+/g, ' ').trim();
                if (text) return text;
            }
            if (Array.isArray(current)) queue.push(...current);
            else queue.push(...Object.values(current).filter((value) => value && typeof value === 'object'));
        }
    }
    return '';
}

function normalizeDescription(value) {
    const description = value?.replace(/\s+/g, ' ').trim();
    if (!description || description.length <= descriptionLimit) return description;
    const clipped = description.slice(0, descriptionLimit - 1);
    const lastSpace = clipped.lastIndexOf(' ');
    return `${clipped.slice(0, lastSpace > 100 ? lastSpace : clipped.length).trimEnd()}…`;
}

function isGenericTitle(value, page) {
    if (!value) return true;
    const normalize = (text) => text.toLowerCase().replace(/[|/_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    const title = normalize(value);
    const pageTitle = normalize(page?.title || '');
    const slug = normalize((page?.slug || '').replace(/^\/+|\/+$/g, ''));
    return title === pageTitle || title === slug || title === 'home' || title === 'index';
}

/** Builds page metadata from authored CMS fields and visible CMS copy. */
export async function getCmsPageMetadata(pageId) {
    const page = await getPageById(pageId);
    if (!page) return {};

    const heroBlocks = textBlocks(page.hero?.richText);
    const heading = heroBlocks.find(({ tag }) => tag === 'h1' || tag === 'h2')?.text
        || (page.hero?.type === 'highImpact' ? heroBlocks[0]?.text : '');
    const description = page.meta?.description?.trim()
        || heroBlocks.find(({ tag }) => tag === 'paragraph')?.text
        || firstLayoutParagraph(page.layout);
    const authoredTitle = page.meta?.title?.trim();
    const title = isGenericTitle(authoredTitle, page) ? heading || page.title : authoredTitle;

    const pageTitle = title?.toLowerCase().includes(siteName.toLowerCase()) ? title : `${title} | ${siteName}`;
    const pageDescription = normalizeDescription(description);
    const heroImage = page.hero?.media?.url;
    const heroAlt = page.hero?.media?.alt;
    const socialImage = heroImage ? [{
        url: heroImage,
        alt: heroAlt && !/image$/i.test(heroAlt.trim()) ? heroAlt : title,
    }] : undefined;

    return {
        title: pageTitle,
        description: pageDescription,
        openGraph: {
            type: 'website',
            locale: 'en_PK',
            siteName,
            title: pageTitle,
            description: pageDescription,
            ...(socialImage ? { images: socialImage } : {}),
        },
        twitter: {
            card: socialImage ? 'summary_large_image' : 'summary',
            title: pageTitle,
            description: pageDescription,
            ...(socialImage ? { images: socialImage.map(({ url }) => url) } : {}),
        },
    };
}
