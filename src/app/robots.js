export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/login', '/register'],
        },
        sitemap: 'https://fh.org.pk/sitemap.xml',
        host: 'https://fh.org.pk',
    }
}
