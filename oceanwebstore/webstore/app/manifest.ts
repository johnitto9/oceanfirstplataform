import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Delify — Mayorista de importados',
    short_name: 'Delify',
    description: 'Mayorista de golosinas, snacks y bebidas importadas para kioscos y retailers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ec0a8e',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/seo/icon-192.png',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: '/seo/icon-512.png',
        sizes: '512x512',
        type: 'image/png'
      },
      {
        src: '/seo/icon-maskable-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/seo/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/seo/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ],
    screenshots: [
      {
        src: '/ocean/banner-products.png',
        sizes: '800x800',
        type: 'image/png'
      }
    ],
    categories: ['shopping', 'retail'],
    lang: 'es-AR'
  };
}
