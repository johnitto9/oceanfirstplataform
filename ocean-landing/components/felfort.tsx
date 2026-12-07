'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FELFORT } from '@/lib/data';
import { ProductCard } from './product-card';

export function FelfortSpotlight() {
  const seeAll = () => {
    window.dispatchEvent(new CustomEvent('ocean:search', { detail: 'felfort' }));
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="felfort" className="grain relative isolate scroll-mt-24 overflow-hidden bg-ink py-28 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(0,113,206,.55),transparent),radial-gradient(40%_50%_at_0%_100%,rgba(0,174,230,.25),transparent)]" />
      <svg className="absolute left-0 top-0 w-full text-cream" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0h1440v20c-120 30-240 30-360 10s-240-30-360 0-240 40-360 10S120 0 0 20z" />
      </svg>

      <div className="mx-auto max-w-7xl px-5">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3"
            >
              <Image src="/brands/felfort.webp" alt="Felfort" width={250} height={140} className="h-10 w-auto" />
              <span className="h-6 w-px bg-ink/15" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-ink">Lo que más sale</span>
            </motion.div>
            <h2 className="font-display mt-6 text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              Todo Felfort,
              <br />
              <span className="text-sun">siempre en stock.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Marroc, Dos Corazones, Jack, Paragüitas y los clásicos que se venden solos. Por display, caja y bulto cerrado.
            </p>
            <button onClick={seeAll} className="mt-6 rounded-full bg-sun px-6 py-3 text-sm font-extrabold text-ink transition hover:brightness-105">
              Ver todo Felfort →
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {FELFORT.slice(0, 8).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
