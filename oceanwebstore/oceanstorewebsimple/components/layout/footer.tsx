import Link from 'next/link';

import FooterMenu from 'components/layout/footer-menu';
import LogoSquare from 'components/logo-square';
import { getMenu } from 'lib/shopify';
import { Menu } from 'lib/shopify/types';
import { Suspense } from 'react';

const { COMPANY_NAME, SITE_NAME } = process.env;

const fallbackFooterMenu: Menu[] = [
  { title: 'Chocolates & Alfajores', path: '/search?q=chocolates' },
  { title: 'Caramelos & Chupetines', path: '/search?q=caramelos' },
  { title: 'Galletitas & Snacks', path: '/search?q=galletitas' },
  { title: 'Bebidas', path: '/search?q=bebidas' },
  { title: 'Belicas', path: '/search?q=belicas' },
  { title: 'Novedades', path: '/search?q=novedades' }
];

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : '');
  const skeleton = 'w-full h-6 animate-pulse rounded-sm bg-neutral-200 dark:bg-neutral-700';
  const menu = await getMenu('next-js-frontend-footer-menu');
  const navigation = menu.length ? menu : fallbackFooterMenu;
  const copyrightName = COMPANY_NAME || SITE_NAME || '';

  return (
    <footer className="bg-[#2a0633] text-sm text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link className="flex items-center gap-3" href="/">
              <LogoSquare size="sm" />
              <div>
                <p className="text-base font-semibold uppercase">{SITE_NAME}</p>
                <p className="text-xs tracking-[0.3em] text-pink-200">Mayorista integral</p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Distribuimos golosinas, snacks y bebidas para kioscos, autoservicios y negocios en todo el país.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-200">Navegación</p>
            <div className="mt-4">
              <Suspense
                fallback={
                  <div className="flex h-[120px] w-[200px] flex-col gap-2">
                    <div className={skeleton} />
                    <div className={skeleton} />
                    <div className={skeleton} />
                  </div>
                }
              >
                <FooterMenu menu={navigation} />
              </Suspense>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-200">Contacto</p>
            <ul className="mt-4 space-y-2 text-white/80">
              <li>
                <a href="tel:+5408005556626" className="hover:text-white">
                  0800 555 6626
                </a>
              </li>
              <li>
                <a href="https://wa.me/5491122334455" target="_blank" className="hover:text-white">
                  WhatsApp +54 9 11 2233 4455
                </a>
              </li>
              <li>
                <a href="mailto:ventas@delify.com.ar" className="hover:text-white">
                  ventas@delify.com.ar
                </a>
              </li>
              <li>
                Parque Industrial Sur · Bahía Blanca
              </li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-200">¿Sos mayorista?</p>
            <p className="mt-3 text-lg font-semibold">Unite al canal Delify</p>
            <p className="mt-2 text-sm text-white/70">
              Recibí listas actualizadas, promos para temporadas clave y acceso a financiación.
            </p>
            <Link
              href="/register"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#3a0a4f]"
            >
              Solicitar cuenta
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#1c0426] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 text-xs text-white/70 md:flex-row md:items-center">
          <p>
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith('.') ? '.' : ''} Todos los derechos reservados.
          </p>
          <div className="md:ml-auto">
            <p>Logística nacional 24-72hs · Calidad controlada Delify</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
