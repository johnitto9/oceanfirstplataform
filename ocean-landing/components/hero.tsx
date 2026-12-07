'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { img } from '@/lib/data';
import { OceanMark } from './ocean-mark';

const FLOAT = [
  { id: 'coca', cls: 'left-[2%] top-[4%] w-28', d: 0.2, r: -8 },
  { id: 'lays', cls: 'right-[0%] top-[0%] w-32', d: 0.5, r: 8 },
  { id: 'fantoche', cls: 'left-[-4%] bottom-[10%] w-32', d: 0.8, r: -6 },
  { id: 'dos-corazones', cls: 'right-[-2%] bottom-[6%] w-40', d: 1.1, r: 6 }
];

export function Hero() {
  const [q, setQ] = useState('');
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('ocean:search', { detail: q }));
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="grain relative isolate overflow-hidden bg-gradient-to-br from-blue-deep via-blue to-cyan pb-28 pt-36 text-white sm:pt-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_85%_30%,rgba(255,255,255,.25),transparent),radial-gradient(40%_50%_at_0%_100%,rgba(4,38,75,.45),transparent)]" />
      <OceanMark className="animate-spin-slow absolute -left-48 -top-40 -z-10 h-[640px] w-[640px] text-white/[0.06]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold backdrop-blur"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-sun text-[10px] text-ink">60</span>
            Distribuidora en Bahía Blanca desde 1966
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display mt-6 text-[clamp(2.7rem,6.6vw,5.3rem)] font-extrabold leading-[0.93] tracking-[-0.035em]"
          >
            Tu mayorista
            <br />
            de golosinas,
            <br />
            <span className="relative inline-block text-sun">
              de toda la vida.
              <svg className="absolute -bottom-2 left-0 w-full text-sun" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2 9c60-7 140-9 296-3" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/85"
          >
            Todo Felfort, alfajores, caramelos, snacks y bebidas para kioscos, almacenes y comercios. Armá tu pedido acá y mandalo por
            WhatsApp en un toque.
          </motion.p>

          <motion.form
            onSubmit={go}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl bg-white p-2 shadow-[0_30px_60px_-20px_rgba(4,38,75,.6)]"
          >
            <svg className="ml-3 h-5 w-5 shrink-0 text-ink/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscá Marroc, Jorgito, Coca-Cola…"
              aria-label="Buscar productos"
              className="min-w-0 flex-1 bg-transparent px-1 py-3 text-ink outline-none placeholder:text-ink/40"
            />
            <button className="rounded-xl bg-sun px-5 py-3 text-sm font-extrabold text-ink transition hover:brightness-105">Buscar</button>
          </motion.form>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/90"
          >
            {['Precio por bulto', 'Mayorista y minorista', 'Retiro en el local'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-sun text-[11px] font-black text-ink">✓</span>
                {t}
              </li>
            ))}
          </motion.ul>

          {/* vidriera mobile */}
          <div className="no-scrollbar -mx-5 mt-9 flex gap-3 overflow-x-auto px-5 lg:hidden">
            {['marroc', 'dos-corazones', 'jack', 'fantoche', 'coca', 'lays'].map((id, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="relative aspect-square w-28 shrink-0 rounded-2xl bg-white shadow-[0_16px_30px_-14px_rgba(4,38,75,.6)]"
              >
                <Image src={img(id)} alt="" fill sizes="112px" className="object-contain p-2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* vidriera */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[520px] lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-[12%] rounded-full bg-white shadow-[0_40px_80px_-30px_rgba(4,38,75,.6)]"
          />
          <div className="absolute inset-[9%] rounded-full border-2 border-dashed border-white/40" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute inset-[18%] grid place-items-center"
          >
            <Image src={img('marroc')} alt="Display de Marroc Felfort" width={720} height={720} priority className="h-full w-full object-contain mix-blend-multiply" />
          </motion.div>
          {FLOAT.map(({ id, cls, d, r }) => (
            <motion.div
              key={id}
              className={`absolute ${cls} rounded-3xl bg-white p-2 shadow-[0_24px_40px_-16px_rgba(4,38,75,.55)]`}
              initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: r, y: [0, -10, 0] }}
              transition={{
                opacity: { delay: 0.5 + d * 0.4 },
                scale: { delay: 0.5 + d * 0.4, type: 'spring' },
                rotate: { delay: 0.5 + d * 0.4 },
                y: { delay: d, duration: 4.5 + d, repeat: Infinity, ease: 'easeInOut' }
              }}
            >
              <Image src={img(id)} alt="" width={720} height={720} className="aspect-square w-full object-contain" />
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{ delay: 1.4, type: 'spring' }}
            className="absolute left-[30%] top-[2%] grid h-24 w-24 place-items-center rounded-full bg-sun text-center text-ink shadow-xl"
          >
            <span className="font-display text-[13px] font-extrabold leading-tight">
              TODO
              <br />
              FELFORT
            </span>
          </motion.div>
        </div>
      </div>

      <svg className="absolute -bottom-px left-0 w-full text-cream" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 50c160 30 320 30 480 0s320-30 480 0 320 30 480 0v30H0z" />
      </svg>
    </section>
  );
}
