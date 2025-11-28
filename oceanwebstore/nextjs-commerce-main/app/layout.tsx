import { CartProvider as ShopifyCartProvider } from 'components/cart/cart-context';
import { CartProvider } from 'lib/cart-context';
import { Navbar } from 'components/layout/navbar';
import { GeistSans } from 'geist/font/sans';
import { getCart } from 'lib/shopify';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import './globals.css';
import { baseUrl } from 'lib/utils';

const { SITE_NAME } = process.env;

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME!,
    template: `%s | ${SITE_NAME}`
  },
  // --- INICIO CORRECCIÓN OPENGRAPH ---
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    siteName: SITE_NAME,
    images: [
      {
        url: '/seo/og-ocean.jpg', // Ruta a tu imagen en public/seo/
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      }
    ]
  },
  // --- FIN CORRECCIÓN OPENGRAPH ---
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
    follow: true,
    index: true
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
      <body className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 dark:selection:text-white">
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