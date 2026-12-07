'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CATEGORIES, img, type CategoryId } from '@/lib/data';

const TONES = [
  'bg-gradient-to-br from-blue to-cyan text-white',
  'bg-sun text-ink',
  'bg-white text-ink ring-1 ring-ink/5',
  'bg-sky text-ink',
  'bg-white text-ink ring-1 ring-ink/5',
  'bg-ink text-white',
  'bg-sky text-ink',
  'bg-gradient-to-br from-[#f5b700] to-[#ffd75e] text-ink'
];

export function Categories() {
  const pick = (id: CategoryId) => {
    window.dispatchEvent(new CustomEvent('ocean:category', { detail: id }));
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue">Categorías</p>
          <h2 className="font-display mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Todo lo que va en el mostrador de un kiosco.</h2>
        </div>
        <p className="max-w-sm text-ink/60">Ocho rubros y las marcas que rotan. Elegí una categoría y armá tu pedido.</p>
      </div>

      <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORIES.map((c, i) => {
          const big = i === 0;
          const wide = i === CATEGORIES.length - 1;
          return (
            <motion.button
              key={c.id}
              onClick={() => pick(c.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.05 }}
              className={`group relative flex flex-col items-start justify-start overflow-hidden rounded-3xl p-5 text-left ${TONES[i]} ${big ? 'col-span-2 row-span-2' : wide ? 'md:col-span-2' : ''}`}
            >
              <div className="relative z-10">
                <h3 className={`font-display font-extrabold tracking-tight ${big ? 'text-4xl sm:text-5xl' : 'text-xl'}`}>{c.name}</h3>
                <p className={`mt-1 opacity-75 ${big ? 'max-w-xs text-base' : 'text-xs'}`}>{c.blurb}</p>
              </div>
              <div className={`absolute flex items-end ${big ? 'inset-x-6 bottom-14 top-36 items-center justify-center gap-3' : '-bottom-3 -right-3 h-[62%] w-[52%] justify-end'}`}>
                {(big ? c.cover : c.cover.slice(0, 1)).map((id, k) => (
                  <div
                    key={id}
                    className={`relative aspect-square rounded-2xl bg-white shadow-[0_18px_30px_-14px_rgba(4,38,75,.5)] transition-transform duration-500 ${
                      big ? `${k === 1 ? 'z-10 w-[36%] -rotate-2' : 'w-[30%] ' + (k ? 'rotate-3' : '-rotate-3')} group-hover:-translate-y-2` : 'h-full rotate-6 group-hover:rotate-0 group-hover:scale-105'
                    }`}
                  >
                    <Image src={img(id)} alt="" fill sizes="300px" className="object-contain p-2" />
                  </div>
                ))}
              </div>
              <span className="absolute bottom-4 left-5 z-10 text-xs font-bold opacity-80 transition-all group-hover:opacity-100">Ver productos →</span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
