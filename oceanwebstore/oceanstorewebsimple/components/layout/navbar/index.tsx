import CartModal from 'components/cart/modal';
import MiniHeader from './mini-header';
import LogoSquare from 'components/logo-square';
import { getMenu } from 'lib/shopify';
import { Menu } from 'lib/shopify/types';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import MobileMenu from './mobile-menu';
import Search, { SearchSkeleton } from './search';

const { SITE_NAME } = process.env;

const fallbackMenu: Menu[] = [
  { title: 'Chocolates & Alfajores', path: '/search?q=chocolates' },
  { title: 'Caramelos & Chupetines', path: '/search?q=caramelos' },
  { title: 'Galletitas & Snacks', path: '/search?q=galletitas' },
  { title: 'Bebidas', path: '/search?q=bebidas' },
  { title: 'Belicas', path: '/search?q=belicas' },
  { title: 'Novedades', path: '/search?q=novedades' }
];

export async function Navbar() {
  const menu = await getMenu('next-js-frontend-header-menu');
  const navigation = menu.length ? menu : fallbackMenu;

  return (
    <header className="relative w-full bg-[#ec0a8e] shadow-md">
      <MiniHeader />
      <div className="bg-[#ec0a8e] py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/" prefetch={true} className="flex shrink-0 items-center gap-2">
            <LogoSquare />
            <div className="hidden md:block">
              <Image
                src="/ocean/wordmark.png"
                width={100}
                height={18}
                alt={`${SITE_NAME} logo`}
                className="h-5 w-auto"
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
          </Link>

          <div className="hidden flex-1 md:block">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>

          <div className="hidden items-center gap-4 text-xs text-white md:flex">
            <Link href="/account" className="hover:underline">
              Mi Cuenta
            </Link>
            <Link href="/register" className="hover:underline">
              Registro
            </Link>
            <CartModal />
          </div>

          <div className="flex shrink-0 items-center gap-2 text-white md:hidden">
            <Link
              href="/register"
              className="whitespace-nowrap rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide"
            >
              Mayoristas
            </Link>
            <CartModal />
            <Suspense fallback={null}>
              <MobileMenu menu={navigation} />
            </Suspense>
          </div>
        </div>
      </div>

      <nav className="w-full border-t border-white/20 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-3 text-center md:gap-8">
          {navigation.map((item: Menu) => (
            <Link
              key={item.title}
              href={item.path}
              prefetch={true}
              className="text-sm font-medium text-gray-700 transition hover:text-[#ec0a8e]"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
