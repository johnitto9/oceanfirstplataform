import Link from 'next/link';
import Image from 'next/image';

import FooterMenu from 'components/layout/footer-menu';
import LogoSquare from 'components/logo-square';
import SectionWave from 'components/section-wave';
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
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#3a2519] via-[#301c12] to-[#22130c] text-sm text-white">
      {/* Onda ice-cream-sandwich multicapa: rosa -> crema -> caramelo -> marrón -> galleta (oscuro al final) */}
      <SectionWave from="#ec0a8e" to="#3a2519" sandwich />

      {/* sprinkles sutiles (chispas de colores, tipo ice cream sandwich) */}
      <span aria-hidden className="pointer-events-none absolute right-[12%] top-24 h-3 w-1.5 rotate-[24deg] rounded-full bg-[#ec0a8e]/70" />
      <span aria-hidden className="pointer-events-none absolute left-[8%] top-40 h-3 w-1.5 -rotate-[18deg] rounded-full bg-[#f7c948]/60" />
      <span aria-hidden className="pointer-events-none absolute right-[30%] bottom-24 h-2.5 w-1.5 rotate-[8deg] rounded-full bg-[#fbe6d2]/70" />
      <span aria-hidden className="pointer-events-none absolute left-[40%] top-28 h-2.5 w-1.5 rotate-[45deg] rounded-full bg-[#ff8fd0]/70" />
      <span aria-hidden className="pointer-events-none absolute right-[46%] top-36 h-2.5 w-1.5 -rotate-[30deg] rounded-full bg-[#7ad0c0]/50" />
      <span aria-hidden className="pointer-events-none absolute left-[22%] bottom-16 h-2.5 w-1.5 rotate-[15deg] rounded-full bg-[#ec0a8e]/50" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-6">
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
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#c00a76]"
            >
              Solicitar cuenta
            </Link>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-[#180d07] py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 text-xs text-white/70 md:flex-row md:justify-between md:gap-4">
          <p className="order-2 md:order-1">
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith('.') ? '.' : ''} Todos los derechos reservados.
          </p>
          <div className="order-1 flex items-center gap-2 md:order-2">
            <span className="text-pink-200/70">Desarrollado por</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
              <Image src="/ocean/amorosilabs.png" alt="amorosi labs" width={22} height={20} className="h-4 w-auto" />
              <span className="font-semibold text-white/90">amorosi labs</span>
            </span>
          </div>
          <p className="order-3 md:text-right">Logística nacional 24-72hs · Calidad controlada Delify</p>
        </div>
      </div>
    </footer>
  );
}
