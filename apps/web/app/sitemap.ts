import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
	const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
	return [
		{ url: `${base}/`, changeFrequency: 'weekly', priority: 1.0 },
		{ url: `${base}/pacotes`, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${base}/empresas`, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${base}/sobre-nos`, changeFrequency: 'monthly', priority: 0.6 },
		{ url: `${base}/contato`, changeFrequency: 'monthly', priority: 0.6 },
	];
}

