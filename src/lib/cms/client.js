const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

export async function getPageById(pageId) {
  if (!apiBaseUrl) {
    console.error('NEXT_PUBLIC_API_URL is not configured.');
    return null;
  }

  try {
    const endpoint = new URL(`/api/pages/${pageId}`, apiBaseUrl);
    endpoint.searchParams.set('depth', '3');
    endpoint.searchParams.set('draft', 'false');

    const response = await fetch(endpoint, { next: { revalidate: 60 } });
    if (!response.ok) {
      throw new Error(`CMS returned ${response.status} for page ${pageId}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Could not load CMS page ${pageId}:`, error);
    return null;
  }
}
