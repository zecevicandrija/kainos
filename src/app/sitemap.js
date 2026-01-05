export default function sitemap() {
    return [
        {
            url: 'https://kainos.gg',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        // Add more routes here as the site grows, e.g., /about, /features
    ]
}
