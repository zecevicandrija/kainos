export default function manifest() {
    return {
        name: 'KAINOS | Level Up Your Reality',
        short_name: 'KAINOS',
        description: 'The ultimate self-improvement system inspired by Solo Leveling.',
        start_url: '/',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#00f7ff',
        icons: [
            {
                src: '/kainoslogo.jpg',
                sizes: 'any',
                type: 'image/jpeg',
            },
        ],
    }
}
