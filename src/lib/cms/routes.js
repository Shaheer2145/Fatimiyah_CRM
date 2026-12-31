const routeAliases = {
  c: '/careers',
  diagnosticServices: '/diagnostic-services',
  s: '/services',
};

export function getCmsLinkHref(link) {
  if (link?.type === 'custom' && typeof link.url === 'string') return link.url;

  const label = link?.label?.trim().toLowerCase();
  if (label === 'departments') return '/departments';

  const slug = link?.reference?.value?.slug;
  if (typeof slug !== 'string' || !slug) return null;
  if (routeAliases[slug]) return routeAliases[slug];
  return slug.startsWith('/') ? slug : `/${slug}`;
}
