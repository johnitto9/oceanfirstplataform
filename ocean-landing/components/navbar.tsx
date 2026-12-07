'use client';

import { useEffect, useState } from 'react';
import { OCEAN } from '@/lib/data';
import { OceanLogo } from './ocean-mark';
import { useOrder } from './order-context';

const LINKS = [
  ['Catálogo', '#catalogo'],
  ['Felfort', '#felfort'],
  ['Fiestas', '#fiestas'],
  ['Cómo pedir', '#como-pedir'],
  ['Visitanos', '#visitanos']
];

export function Navbar() {
  const { count, setOpen } = useOrder();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="bg-sun text-[12px] font-semibold text-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2">
          <span className="truncate">🎄 Temporada de fiestas: reservá turrones y surtidos Felfort</span>
          <span className="hidden shrink-0 sm:inline">
            {OCEAN.address}, Bahía Blanca · Desde {OCEAN.founded}
          </span>
        </div>
      </div>
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-[0_8px_30px_-12px_rgba(4,38,75,.25)] backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3">
          <a href="#top" aria-label="Ocean, inicio">
            <OceanLogo light={!scrolled} />
          </a>
          <ul className="ml-4 hidden items-center gap-1 md:flex">
            {LINKS.map(([l, h]) => (
              <li key={h}>
                <a
                  href={h}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    scrolled ? 'text-ink/70 hover:bg-sky hover:text-blue' : 'text-white/85 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setOpen(true)}
            className="ml-auto inline-flex items-center gap-2.5 rounded-full bg-sun py-2 pl-4 pr-2 text-sm font-bold text-ink shadow-[0_8px_20px_-8px_rgba(245,183,0,.8)] transition hover:brightness-105"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" />
              <circle cx="10" cy="20" r="1.3" />
              <circle cx="17" cy="20" r="1.3" />
            </svg>
            Mi pedido
            <span className={`grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs font-extrabold ${count ? 'bg-hot text-white' : 'bg-ink/10'}`}>
              {count}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
