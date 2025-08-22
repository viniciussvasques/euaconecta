import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  const name = 'EUA Conecta';
  const short_name = 'EUA Conecta';
  const start_url = '/';
  const theme_color = '#0F172A';
  const background_color = '#FFFFFF';
  const display = 'standalone';

  return {
    name,
    short_name,
    start_url,
    theme_color,
    background_color,
    display,
    icons: [
      { src: '/icon?size=192', sizes: '192x192', type: 'image/png' },
      { src: '/icon?size=256', sizes: '256x256', type: 'image/png' },
      { src: '/icon?size=512', sizes: '512x512', type: 'image/png' },
    ],
  };
}
