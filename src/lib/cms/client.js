const apiBaseUrl = process.env.CMS_API_URL;
const requestTimeoutMs = 10_000;
const cmsMediaPath = '/api/media/file/';

function getCmsOrigin() {
  if (!apiBaseUrl) return null;

  try {
    const normalizedUrl = apiBaseUrl.startsWith('http')
      ? apiBaseUrl
      : `https://${apiBaseUrl}`;
    return new URL(normalizedUrl).origin;
  } catch {
    return null;
  }
}

export function getMediaUrl(url) {
  if (typeof url !== 'string' || !url) return url;

  if (url.startsWith(cmsMediaPath)) {
    return `/cms-media/${url.slice(cmsMediaPath.length)}`;
  }

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.origin === getCmsOrigin() && parsedUrl.pathname.startsWith(cmsMediaPath)) {
      return `/cms-media/${parsedUrl.pathname.slice(cmsMediaPath.length)}${parsedUrl.search}${parsedUrl.hash}`;
    }
  } catch {
    return url;
  }

  return url;
}

function resolveMediaUrls(value) {
  if (Array.isArray(value)) return value.map(resolveMediaUrls);
  if (!value || typeof value !== 'object') return value;

  return Object.fromEntries(Object.entries(value).map(([key, item]) => [
    key,
    (key === 'url' || key === 'thumbnailURL') && typeof item === 'string'
      ? getMediaUrl(item)
      : resolveMediaUrls(item),
  ]));
}

/** @typedef {{ id: string, title: string, slug: string, layout: object[], hero?: object }} CmsPage */

/** @param {unknown} value @returns {value is CmsPage} */
function isCmsPage(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      typeof value.id === 'string' &&
      typeof value.title === 'string' &&
      typeof value.slug === 'string' &&
      Array.isArray(value.layout),
  );
}

/** @param {string} pageId */
export async function getPageById(pageId) {
  if (!apiBaseUrl) {
    console.error('CMS_API_URL is not configured.');
    return null;
  }

  try {
    const endpoint = new URL(`/api/pages/${encodeURIComponent(pageId)}`, apiBaseUrl);
    endpoint.searchParams.set('depth', '3');
    endpoint.searchParams.set('draft', 'false');

    const response = await fetch(endpoint, {
      signal: AbortSignal.timeout(requestTimeoutMs),
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`CMS page request failed (${response.status}).`);
    }

    const payload = await response.json();
    if (!isCmsPage(payload)) {
      throw new Error('CMS returned an invalid page response.');
    }

    return resolveMediaUrls(payload);
  } catch (error) {
    console.error(`Could not load CMS page ${pageId}:`, error);
    return null;
  }
}

/** @param {string} slug */
export async function getGlobalBySlug(slug) {
  if (!apiBaseUrl) {
    console.error('CMS_API_URL is not configured.');
    return null;
  }

  try {
    const endpoint = new URL(`/api/globals/${encodeURIComponent(slug)}`, apiBaseUrl);
    endpoint.searchParams.set('depth', '3');

    const response = await fetch(endpoint, {
      signal: AbortSignal.timeout(requestTimeoutMs),
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`CMS global request failed (${response.status}).`);
    }

    const payload = await response.json();
    if (!payload || typeof payload !== 'object' || payload.globalType !== slug) {
      throw new Error('CMS returned an invalid global response.');
    }

    return resolveMediaUrls(payload);
  } catch (error) {
    console.error(`Could not load CMS global ${slug}:`, error);
    return null;
  }
}
