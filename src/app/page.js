import Hero from "./Pocetna/Hero";

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'KAINOS',
    url: 'https://kainos.gg',
    description: 'The ultimate self-improvement system inspired by Solo Leveling.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://kainos.gg/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
    </main>
  );
}
