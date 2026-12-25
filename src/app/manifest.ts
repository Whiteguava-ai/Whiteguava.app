import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WhiteGuava',
    short_name: 'WhiteGuava',
    description: 'Cloud, data and AI services for Indian enterprise.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [{ src: '/brand/whiteguava-mark-square.png', sizes: '512x512', type: 'image/png' }],
  };
}
