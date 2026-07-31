import { CartProvider as ShopifyCartProvider } from 'components/cart/cart-context';
import { CartProvider } from 'lib/cart-context';
import { Navbar } from 'components/layout/navbar';
import { GeistSans } from 'geist/font/sans';
import { getCart } from 'lib/shopify';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import './globals.css';

// Forzamos la URL de producción para evitar líos con localhost o vercel.app
const SITE_URL = 'https://delify.com.ar';
const SITE_NAME = process.env.SITE_NAME || 'Delify';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        // Usamos la URL absoluta directa para que no haya dudas
        url: `${SITE_URL}/seo/og-delify.jpg`,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      }
    ]
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
    other: [
      {
        rel: 'icon',
        url: '/favicon.png'
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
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
      <body className="bg-neutral-50 text-black selection:bg-pink-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 dark:selection:text-white">
        <ShopifyCartProvider cartPromise={cart}>
          <CartProvider>
            <Navbar />
            <main>
              {children}
              <Toaster closeButton />
            </main>
          </CartProvider>
        </ShopifyCartProvider>
      </body>
    </html>
  );
}