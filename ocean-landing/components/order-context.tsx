'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { OCEAN, PRODUCTS, type Product } from '@/lib/data';

type Line = { id: string; qty: number };
type Ctx = {
  lines: (Line & { product: Product })[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  qtyOf: (id: string) => number;
  whatsappHref: (extra?: { name?: string; shop?: string; note?: string }) => string;
};

const OrderCtx = createContext<Ctx | null>(null);
const KEY = 'ocean-pedido';

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setRaw(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {}
  }, [raw]);

  const add = useCallback((id: string) => {
    setRaw((r) => (r.some((l) => l.id === id) ? r.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...r, { id, qty: 1 }]));
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    setRaw((r) => (qty <= 0 ? r.filter((l) => l.id !== id) : r.map((l) => (l.id === id ? { ...l, qty } : l))));
  }, []);
  const clear = useCallback(() => setRaw([]), []);

  const lines = useMemo(
    () =>
      raw.flatMap((l) => {
        const product = PRODUCTS.find((p) => p.id === l.id);
        return product ? [{ ...l, product }] : [];
      }),
    [raw]
  );
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const qtyOf = useCallback((id: string) => raw.find((l) => l.id === id)?.qty ?? 0, [raw]);

  const whatsappHref = useCallback(
    (extra?: { name?: string; shop?: string; note?: string }) => {
      const body = [
        '¡Hola Ocean! Quiero hacer un pedido 🛒',
        '',
        ...lines.map((l) => `• ${l.qty} × ${l.product.name} (${l.product.brand}) — ${l.product.pack}`),
        '',
        extra?.name ? `Nombre: ${extra.name}` : '',
        extra?.shop ? `Comercio: ${extra.shop}` : '',
        extra?.note ? `Nota: ${extra.note}` : '',
        '¿Me pasan precio y disponibilidad? Si algo no hay, acepto reemplazo similar.'
      ]
        .filter((s, i, a) => s !== '' || (i > 0 && a[i - 1] !== ''))
        .join('\n');
      return `https://wa.me/${OCEAN.whatsapp}?text=${encodeURIComponent(body)}`;
    },
    [lines]
  );

  return (
    <OrderCtx.Provider value={{ lines, count, open, setOpen, add, setQty, clear, qtyOf, whatsappHref }}>
      {children}
    </OrderCtx.Provider>
  );
}

export function useOrder() {
  const c = useContext(OrderCtx);
  if (!c) throw new Error('useOrder fuera de OrderProvider');
  return c;
}

export function waLink(text: string) {
  return `https://wa.me/${OCEAN.whatsapp}?text=${encodeURIComponent(text)}`;
}
