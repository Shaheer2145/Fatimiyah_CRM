const siteUrl = 'https://fh.org.pk'
const publicRoutes = [
    '/',
    '/about',
    '/careers',
    '/contact',
    '/departments',
    '/diagnostic-services',
    '/donate',
    '/facilities',
    '/laboratory-services',
    '/news-and-events',
    '/online-lab-report',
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
