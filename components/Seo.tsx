import Head from 'next/head';

interface SeoProps {
  title: string;
  description: string;
  url?: string; // absolute URL for canonical & og:url
  lang?: 'ar' | 'en';
  jsonLd?: object; // optional structured data
}

export default function Seo({ title, description, url, lang = 'en', jsonLd }: SeoProps) {
  const canonical = url ?? (typeof window !== 'undefined' ? window.location.href : undefined);
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:type" content="website" />
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {/* Language */}
      <html lang={lang} />
      {/* Structured Data */}
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </Head>
  );
}
