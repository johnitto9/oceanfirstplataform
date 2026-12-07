'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { OCEAN, img } from '@/lib/data';
import { OceanLogo, OceanMark } from './ocean-mark';
import { waLink } from './order-context';

const STEPS = [
  { n: '01', t: 'Elegí', d: 'Recorré el catálogo y sumá los bultos que necesitás. Tu lista queda guardada aunque cierres la página.' },
  { n: '02', t: 'Enviá', d: 'Mandá el pedido por WhatsApp con un toque: llega ordenado, sin audios ni idas y vueltas.' },
  { n: '03', t: 'Confirmamos', d: 'Te pasamos precio y disponibilidad. Si algo no hay, te proponemos un reemplazo similar.' },
  { n: '04', t: 'Retirá', d: `Pasá por ${OCEAN.address} y llevate todo armado. Mayorista y minorista.` }
];

export function HowToOrder() {
  return (
    <section id="como-pedir" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue">Cómo pedir</p>
        <h2 className="font-display mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Pedir a Ocean es tan fácil como mandar un mensaje.
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-3xl bg-sky p-6"
            >
              <span className="font-display text-5xl font-extrabold text-blue/20">{s.n}</span>
              <h3 className="font-display mt-4 text-2xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.d}</p>
              {i < STEPS.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-ink/20 md:block" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FACTS = [
  { k: '1966', v: 'Abrimos nuestras puertas en Bahía Blanca' },
  { k: '60', v: 'años abasteciendo kioscos y almacenes' },
  { k: '8', v: 'rubros: de chocolates a bebidas' },
  { k: '2', v: 'canales: mayorista y minorista' }
];

export function Facts() {
  return (
    <section className="grain relative isolate overflow-hidden bg-gradient-to-r from-blue to-cyan py-20 text-white">
      <OceanMark className="absolute -left-24 -top-24 -z-10 h-[420px] w-[420px] text-white/[0.06]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <motion.div
            key={f.k}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="border-l border-white/25 pl-5"
          >
            <p className="font-display text-6xl font-extrabold tracking-tight text-sun">{f.k}</p>
            <p className="mt-2 text-white/75">{f.v}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const SEASON = ['surtido-fiestas', 'turron-mani', 'garrapinada', 'espumon-marroc'];

export function SeasonBanner() {
  return (
    <section id="fiestas" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24">
      <div className="relative isolate grid overflow-hidden rounded-[36px] bg-sun text-ink lg:grid-cols-[1fr_1.1fr]">
        <div className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-white/30" />
        <div className="px-8 py-14 sm:px-14">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-blue-deep">Temporada de fiestas 🎄</p>
          <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1] tracking-tight sm:text-6xl">Turrones, surtidos y garrapiñada.</h2>
          <p className="mt-5 max-w-md text-ink/75">
            Las fiestas se venden antes de las fiestas. Reservá la mercadería de temporada y asegurate el stock para tu comercio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink('¡Hola Ocean! Quiero reservar mercadería de fiestas (turrones, surtidos, garrapiñada). ¿Qué tienen disponible?')}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue"
            >
              Reservar por WhatsApp
            </a>
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('ocean:category', { detail: 'temporada' }));
                document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full border-2 border-ink/80 px-6 py-3 text-sm font-bold transition hover:bg-ink hover:text-white"
            >
              Ver productos de fiestas
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 p-6 sm:p-10">
          {SEASON.map((id, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 3 : -3 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative aspect-square rounded-3xl bg-white shadow-[0_20px_40px_-20px_rgba(4,38,75,.45)]"
            >
              <Image src={img(id)} alt="" fill sizes="(min-width:1024px) 20vw, 40vw" className="object-contain p-3" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visitanos" className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-24">
      <div className="grid overflow-hidden rounded-[36px] bg-ink text-white lg:grid-cols-2">
        <div className="p-8 sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Visitanos</p>
          <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {OCEAN.address}
            <span className="block text-white/40">Bahía Blanca</span>
          </h2>
          <dl className="mt-10 space-y-4">
            {OCEAN.hours.map((h) => (
              <div key={h.d} className="flex justify-between gap-4 border-b border-white/10 pb-4">
                <dt className="text-white/60">{h.d}</dt>
                <dd className="font-semibold">{h.h}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={OCEAN.maps} target="_blank" rel="noopener" className="rounded-full bg-sun px-6 py-3.5 text-sm font-extrabold text-ink transition hover:bg-white">
              Cómo llegar
            </a>
            <a
              href={waLink('¡Hola Ocean! Tengo una consulta:')}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/10"
            >
              Escribinos
            </a>
          </div>
        </div>
        <div className="relative min-h-[360px]">
          <iframe
            title="Mapa de Ocean en Brandsen 242, Bahía Blanca"
            src="https://www.google.com/maps?q=Brandsen+242,+Bah%C3%ADa+Blanca,+Buenos+Aires&output=embed"
            className="absolute inset-0 h-full w-full grayscale-[.4] invert-[.9] hue-rotate-180"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <OceanLogo />
          <p className="mt-3 max-w-sm text-sm text-ink/55">
            {OCEAN.legal}. Golosinas, chocolates, snacks y bebidas en Bahía Blanca desde {OCEAN.founded}.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-medium text-ink/65">
          <a href="/#catalogo" className="hover:text-ink">Catálogo</a>
          <a href="/#felfort" className="hover:text-ink">Felfort</a>
          <a href="/#como-pedir" className="hover:text-ink">Cómo pedir</a>
          <a href={OCEAN.facebook} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-ink">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" />
            </svg>
            Facebook
          </a>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-ink/45 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {OCEAN.legal} · Las marcas mencionadas pertenecen a sus respectivos dueños.</span>
          <span className="flex flex-wrap gap-4">
            <a href="/privacidad" className="hover:text-ink">Política de privacidad</a>
            <a href="/terminos" className="hover:text-ink">Términos y condiciones</a>
            <a href="/eliminacion-de-datos" className="hover:text-ink">Eliminación de datos</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
