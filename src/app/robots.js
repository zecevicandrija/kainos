export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/api/', // Disallow API routes from being crawled
        },
        sitemap: 'https://kainos.gg/sitemap.xml',
    }
}
