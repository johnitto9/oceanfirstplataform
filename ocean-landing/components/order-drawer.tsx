'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useOrder } from './order-context';
import Image from 'next/image';
import { img } from '@/lib/data';

export function OrderDrawer() {
  const { lines, count, open, setOpen, setQty, add, clear, whatsappHref } = useOrder();
  const [name, setName] = useState('');
  const [shop, setShop] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [setOpen]);

  return (
    <>
      {/* barra flotante */}
      <AnimatePresence>
        {count > 0 && !open && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-full bg-ink py-2.5 pl-6 pr-2.5 text-white shadow-[0_20px_50px_-10px_rgba(6,20,42,.6)]"
          >
            <span className="text-sm">
              <b>{count}</b> {count === 1 ? 'bulto' : 'bultos'} en tu pedido
            </span>
            <span className="rounded-full bg-sun text-ink px-4 py-2 text-sm font-bold">Ver pedido →</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-label="Tu pedido"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream"
            >
              <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
                <div>
                  <h2 className="font-display text-2xl font-extrabold">Tu pedido</h2>
                  <p className="text-sm text-ink/55">{count ? `${count} bultos · ${lines.length} productos` : 'Todavía vacío'}</p>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Cerrar" className="grid h-10 w-10 place-items-center rounded-full bg-white text-xl">
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {!lines.length && (
                  <div className="py-16 text-center">
                    <p className="font-display text-xl font-bold">Tu pedido está vacío</p>
                    <p className="mt-2 text-sm text-ink/55">Sumá productos desde el catálogo.</p>
                    <a
                      href="#catalogo"
                      onClick={() => setOpen(false)}
                      className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
                    >
                      Ir al catálogo
                    </a>
                  </div>
                )}
                <ul className="space-y-3">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-ink/5">
                        <Image src={img(l.id)} alt="" fill sizes="64px" className="object-contain p-1" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{l.product.name}</p>
                        <p className="truncate text-xs text-ink/50">{l.product.pack}</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-lg bg-cream p-1">
                        <button onClick={() => setQty(l.id, l.qty - 1)} className="h-7 w-7 rounded-md bg-white font-bold" aria-label="Restar">−</button>
                        <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                        <button onClick={() => add(l.id)} className="h-7 w-7 rounded-md bg-blue font-bold text-white" aria-label="Sumar">+</button>
                      </div>
                    </li>
                  ))}
                </ul>
                {lines.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm outline-none focus:border-blue" />
                    <input value={shop} onChange={(e) => setShop(e.target.value)} placeholder="Nombre del comercio (opcional)" className="w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm outline-none focus:border-blue" />
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="¿Algo que no está en el catálogo? Anotalo acá" className="w-full resize-none rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm outline-none focus:border-blue" />
                    <button onClick={clear} className="text-xs font-semibold text-ink/45 underline-offset-2 hover:text-hot hover:underline">
                      Vaciar pedido
                    </button>
                  </div>
                )}
              </div>

              {lines.length > 0 && (
                <div className="border-t border-ink/10 bg-white px-6 py-5">
                  <a
                    href={whatsappHref({ name, shop, note })}
                    target="_blank"
                    rel="noopener"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25d366] py-4 font-bold text-ink transition hover:bg-[#1fbe5b]"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
                    </svg>
                    Enviar pedido por WhatsApp
                  </a>
                  <p className="mt-3 text-center text-xs text-ink/45">Te respondemos con precios y disponibilidad. No se cobra nada online.</p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
