'use client';

import { AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/lib/data';
import { ProductCard } from './product-card';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function Catalog() {
  const [cat, setCat] = useState<CategoryId | 'all'>('all');
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);

  useEffect(() => {
    const onSearch = (e: Event) => {
      setQ((e as CustomEvent<string>).detail);
      setCat('all');
    };
    const onCat = (e: Event) => {
      setCat((e as CustomEvent<CategoryId>).detail);
      setQ('');
    };
    window.addEventListener('ocean:search', onSearch);
    window.addEventListener('ocean:category', onCat);
    return () => {
      window.removeEventListener('ocean:search', onSearch);
      window.removeEventListener('ocean:category', onCat);
    };
  }, []);

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return PRODUCTS.filter(
      (p) => (cat === 'all' || p.category === cat) && (!nq || norm(`${p.name} ${p.brand} ${p.category}`).includes(nq))
    );
  }, [cat, q]);

  const shown = cat === 'all' && !q.trim() && !all ? list.slice(0, 12) : list;

  const tabs: { id: CategoryId | 'all'; name: string }[] = [{ id: 'all', name: 'Todo' }, ...CATEGORIES];

  return (
    <section id="catalogo" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue">Catálogo</p>
          <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Armá tu pedido.</h2>
          <p className="mt-3 max-w-lg text-ink/60">
            Sumá bultos, revisá tu lista y enviala por WhatsApp. Te respondemos con precio y disponibilidad, y si algo falta te
            ofrecemos un reemplazo.
          </p>
        </div>
        <label className="flex w-full items-center gap-2 rounded-2xl border border-ink/10 bg-white px-4 py-3 sm:w-80">
          <svg className="h-4 w-4 text-ink/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar producto o marca"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
          />
        </label>
      </div>

      <div className="no-scrollbar sticky top-[96px] z-20 -mx-5 mt-10 flex gap-2 overflow-x-auto bg-cream/90 px-5 py-3 backdrop-blur">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setCat(t.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
              cat === t.id ? 'bg-blue text-white' : 'bg-white text-ink/65 ring-1 ring-ink/10 hover:text-ink'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </div>
      {shown.length < list.length && (
        <div className="mt-8 text-center">
          <button onClick={() => setAll(true)} className="rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-blue ring-2 ring-blue/20 transition hover:bg-blue hover:text-white">
            Ver los {list.length} productos
          </button>
        </div>
      )}
      {!list.length && (
        <div className="mt-6 rounded-3xl border border-dashed border-ink/15 p-10 text-center">
          <p className="font-display text-xl font-bold">No lo encontramos en la vidriera…</p>
          <p className="mt-1 text-ink/60">…pero seguro lo tenemos. Agregalo como nota en tu pedido y te confirmamos.</p>
        </div>
      )}
    </section>
  );
}
