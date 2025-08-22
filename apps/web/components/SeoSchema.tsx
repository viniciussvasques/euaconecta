import React from 'react';

export function SeoSchema() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EUA Conecta',
    url: site,
    logo: `${site}/logo.svg`,
    sameAs: [] as string[],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
