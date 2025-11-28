import type { Metadata } from 'next';
import { CartProvider as ShopifyCartProvider } from 'components/cart/cart-context';
import { CartProvider } from 'lib/cart-context';
import { Navbar } from 'components/layout/navbar';
import { WelcomeToast } from 'components/welcome-toast';
import { GeistSans } from 'geist/font/sans';
import { getCart } from 'lib/shopify';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import './globals.css';
import { baseUrl } from 'lib/utils';

const SITE_NAME = process.env.SITE_NAME ?? 'Ocean Golosinas';
const SITE_TAGLINE = 'Mayorista de golosinas, snacks y bebidas importadas para kioscos y retailers.';
const OG_IMAGE = `${baseUrl}/seo/og-ocean.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`
  },
  description: `Ocean Golosinas — ${SITE_TAGLINE}`,
  keywords: [
    'Ocean Golosinas',
    'mayorista de golosinas',
    'snacks importados',
    'bebidas importadas',
    'proveedor kioscos',
    'candy distributor',
    'wholesale candy',
    'Takis',
    'Feastables',
    'Lay\'s importadas'
  ],
  authors: [{ name: 'Ocean Golosinas', url: baseUrl }],
  creator: 'Ocean Golosinas',
  publisher: 'Ocean Golosinas',
  alternates: {
    canonical: '/'
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: baseUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Mayorista de golosinas`,
    description: SITE_TAGLINE,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Hero Ocean Golosinas con catálogo mayorista'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Mayorista de golosinas`,
    description: SITE_TAGLINE,
    images: [OG_IMAGE]
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/seo/icon.svg', type: 'image/svg+xml' },
      { url: '/seo/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/seo/icon-512.png', sizes: '512x512', type: 'image/png' }
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/seo/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { rel: 'icon', url: '/seo/icon-maskable-192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/seo/icon-maskable-512.png', sizes: '512x512', type: 'image/png' }
    ]
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || ''
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  category: 'retail'
};

export default async function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  // Don't await the fetch, pass the Promise to the context provider
  const cart = getCart();

  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 dark:selection:text-white">
        <ShopifyCartProvider cartPromise={cart}>
          <CartProvider>
            <Navbar />
            <main>
              {children}
              <Toaster closeButton />
              <WelcomeToast />
            </main>
          </CartProvider>
        </ShopifyCartProvider>
      </body>
    </html>
  );
}
