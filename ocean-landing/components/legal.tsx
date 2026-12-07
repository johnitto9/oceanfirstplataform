import Link from 'next/link';
import { OCEAN } from '@/lib/data';
import { OceanLogo } from './ocean-mark';
import { Footer } from './sections';

export const LEGAL_LINKS = [
  { href: '/privacidad', label: 'Política de privacidad' },
  { href: '/terminos', label: 'Términos y condiciones' },
  { href: '/eliminacion-de-datos', label: 'Eliminación de datos' }
];

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" aria-label="Ocean, inicio">
            <OceanLogo />
          </Link>
          <Link href="/" className="rounded-full bg-sun px-4 py-2 text-sm font-bold text-ink hover:brightness-105">
            ← Volver al inicio
          </Link>
        </div>
      </header>
      <main className="bg-cream">
        <div className="bg-gradient-to-br from-blue-deep via-blue to-cyan text-white">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Legales · {OCEAN.legal}</p>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-white/85">{intro}</p>
            <p className="mt-6 text-sm text-white/70">Última actualización: {OCEAN.legalUpdated}</p>
          </div>
        </div>
        <div className="mx-auto grid max-w-4xl gap-10 px-5 py-14 md:grid-cols-[1fr_200px]">
          <article className="legal max-w-none">{children}</article>
          <nav aria-label="Otras páginas legales" className="order-first md:order-last">
            <ul className="sticky top-6 space-y-1 text-sm">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block rounded-lg px-3 py-2 font-semibold text-ink/70 hover:bg-sky hover:text-blue">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Responsable() {
  return (
    <ul>
      <li>
        <strong>Razón social:</strong> {OCEAN.legal}
        {OCEAN.cuit ? ` (CUIT ${OCEAN.cuit})` : ''}
      </li>
      <li>
        <strong>Domicilio:</strong> {OCEAN.address}, {OCEAN.city}, Argentina
      </li>
      <li>
        <strong>Email:</strong> <a href={`mailto:${OCEAN.email}`}>{OCEAN.email}</a>
      </li>
      <li>
        <strong>Sitio:</strong> <a href={OCEAN.site}>{OCEAN.site.replace('https://', '')}</a>
      </li>
    </ul>
  );
}
