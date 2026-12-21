const siteUrl = 'https://fh.org.pk'
const publicRoutes = [
    '/',
    '/about',
    '/careers',
    '/contact',
    '/departments',
    '/diagnostic-services',
    '/donate',
    '/laboratory-services',
    '/news-and-events',
    '/schedule',
    '/services',
    '/wall-of-honour',
    '/welfare',
]

export default function sitemap() {
    return publicRoutes.map((route) => ({
        url: new URL(route, siteUrl).toString(),
    }))
}
