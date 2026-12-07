import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import { OrderProvider } from '@/components/order-context';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'Ocean · Distribuidora de golosinas en Bahía Blanca desde 1966',
  description:
    'Ocean es la distribuidora de golosinas, chocolates, snacks y bebidas de Bahía Blanca. Mayorista y minorista para kioscos, almacenes y comercios. Brandsen 242.',
  icons: { icon: '/ocean-mark.svg' },
  openGraph: {
    title: 'Ocean · Golosinas por mayor desde 1966',
    description: 'Chocolates Felfort, alfajores, caramelos, snacks y bebidas para tu comercio. Armá tu pedido y envialo por WhatsApp.',
    locale: 'es_AR',
    type: 'website'
  }
};

export const viewport: Viewport = { themeColor: '#0071ce' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${sans.variable}`}>
      <body>
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
