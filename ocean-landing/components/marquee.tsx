import Image from 'next/image';
import { BRAND_LOGOS } from '@/lib/data';

export function BrandMarquee() {
  const row = [...BRAND_LOGOS, ...BRAND_LOGOS];
  return (
    <section aria-label="Marcas que distribuimos" className="bg-cream py-10">
      <p className="mb-6 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-ink/45">Las marcas que piden tus clientes</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-6">
          {row.map((b, i) => (
            <li key={i} className="grid h-20 w-44 shrink-0 place-items-center rounded-2xl bg-white px-6 shadow-[0_1px_2px_rgba(4,38,75,.06)] ring-1 ring-ink/5">
              <Image src={`/brands/${b.file}.webp`} alt={b.name} width={180} height={70} className="max-h-11 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
