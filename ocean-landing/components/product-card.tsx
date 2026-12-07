'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { img, type Product } from '@/lib/data';
import { useOrder } from './order-context';

export function QtyControl({ id }: { id: string }) {
  const { qtyOf, add, setQty } = useOrder();
  const q = qtyOf(id);
  if (!q)
    return (
      <button
        onClick={() => add(id)}
        className="w-full rounded-xl bg-sun px-4 py-2.5 text-sm font-extrabold text-ink transition hover:brightness-105 active:scale-[.98]"
      >
        Agregar al pedido
      </button>
    );
  return (
    <div className="flex items-center justify-between rounded-xl bg-blue p-1 text-white">
      <button aria-label="Restar" onClick={() => setQty(id, q - 1)} className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 text-lg font-bold hover:bg-white/25">
        −
      </button>
      <span className="text-sm font-extrabold">
        {q} {q === 1 ? 'bulto' : 'bultos'}
      </span>
      <button aria-label="Sumar" onClick={() => add(id)} className="grid h-9 w-9 place-items-center rounded-lg bg-white text-lg font-bold text-blue">
        +
      </button>
    </div>
  );
}

const TAG: Record<NonNullable<Product['tag']>, string> = {
  'Más vendido': 'bg-hot text-white',
  Clásico: 'bg-ink text-white',
  Fiestas: 'bg-sun text-ink',
  Nuevo: 'bg-cyan text-white'
};

export function ProductCard({ p }: { p: Product }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="group flex flex-col rounded-3xl bg-white p-3 text-ink ring-1 ring-ink/[0.06] transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(4,38,75,.4)]"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
        {p.tag && <span className={`absolute left-2 top-2 z-10 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${TAG[p.tag]}`}>{p.tag}</span>}
        <Image
          src={img(p.id)}
          alt={`${p.name} ${p.brand}`}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-blue">{p.brand}</p>
        <h3 className="font-display text-[17px] font-bold leading-tight">{p.name}</h3>
        <p className="mt-0.5 text-sm text-ink/55">{p.pack}</p>
        <div className="mt-auto flex items-center justify-between pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0f8a5f]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14b87a]" /> En stock
          </span>
          <span className="font-medium text-ink/45">Precio por bulto</span>
        </div>
        <div className="mt-3">
          <QtyControl id={p.id} />
        </div>
      </div>
    </motion.article>
  );
}
