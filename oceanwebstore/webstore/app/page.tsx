import Footer from 'components/layout/footer';
import Image from 'next/image';
import Link from 'next/link';
import { TruckIcon, CurrencyDollarIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import MovingCatalog from 'components/moving-catalog';
import CounterStat from 'components/counter-stat';
import AnimateOnScroll from 'components/animate-on-scroll';
import ProductCard from 'components/product-card';
import OceanBoyEntry from 'components/oceanboy-entry';
import SectionWave from 'components/section-wave';
import Confetti from 'components/confetti';

const serviceBadges = [
  {
    title: 'ENVÍO RÁPIDO',
    Icon: TruckIcon
  },
  {
    title: 'MEJORES PRECIOS',
    Icon: CurrencyDollarIcon
  },
  {
    title: 'ATENCIÓN PERSONALIZADA',
    Icon: ChatBubbleLeftRightIcon
  }
] as const;

// All products with consistent naming and matching imagery
const allProducts = [
  { id: 'oreo-durazno', title: 'Galletitas Oreo Durazno 16u', price: '$18.50', img: '/products/product-alfajores.webp', badge: 'OFERTA' as const },
  { id: 'takis-blue-heat', title: 'Takis Blue Heat Box x10', price: '$18.50', img: '/products/product-chupetines.jpeg', badge: 'OFERTA' as const },
  { id: 'chocolate-feastables', title: 'Chocolate Feastables Peanut Butter', price: '$22.50', img: '/products/product-gomitas.webp', badge: 'OFERTA' as const },
  { id: 'lays-scallops', title: "Lay's Scallops Importadas", price: '$18.50', img: '/products/product-surtidos.png', badge: 'OFERTA' as const },
  { id: 'lays-langosta', title: "Lay's Langosta Creamy Gourmet", price: '$16.50', img: '/products/product-5.png', badge: undefined },
  { id: 'strike-goku', title: 'Strike One DBZ Goku Energy', price: '$21.50', img: '/products/product-6.png', badge: undefined },
  { id: 'fanta-grape', title: 'Fanta Grape Importada 355ml', price: '$14.50', img: '/products/product-7.png', badge: undefined },
  { id: 'strike-freezer', title: 'Strike One DBZ Freezer Energy', price: '$21.50', img: '/products/product-8.png', badge: undefined },
  { id: 'dr-pepper', title: 'Dr Pepper Cream Soda', price: '$17.50', img: '/products/product-9.png', badge: undefined },
  { id: 'strike-cell', title: 'Strike One DBZ Cell Energy', price: '$21.50', img: '/products/product-10.png', badge: undefined },
  { id: 'chupa-chups-pack', title: 'Chupa Chups Sparkling Pack', price: '$20.50', img: '/products/product-11.png', badge: undefined },
  { id: 'pepsi-cherry', title: 'Pepsi Wild Cherry Lata', price: '$13.50', img: '/products/product-12.png', badge: undefined }
];

const carouselProducts = [...allProducts, ...allProducts.slice(0, 6)];

const heroStats = [
  { value: '+480', label: 'puntos de venta activos' },
  { value: '72hs', label: 'entregas garantizadas' },
  { value: '24/7', label: 'soporte mayorista' }
];

const whyStats = [
  { value: '+2500', title: 'Productos en catálogo', description: 'Marcas líderes y novedades exclusivas.' },
  { value: '48hs', title: 'Entrega garantizada', description: 'Logística propia en AMBA y envíos a todo el país.' },
  { value: '30%', title: 'Ahorro promedio', description: 'Precios directos de fábrica sin intermediarios.' },
  { value: '24/7', title: 'Soporte dedicado', description: 'Asesoramiento comercial y técnico permanente.' }
];

const brandLogos: { name: string; src: string; widthClass?: string }[] = [
  { name: 'Haribo', src: '/brands/haribo.png' },
  { name: 'Kinder', src: '/brands/kinder.png', widthClass: 'max-w-[80px]' },
  { name: 'Ferrero', src: '/brands/ferrero.png' },
  { name: 'Hershey’s', src: '/brands/hershey.png' },
  { name: 'Chupa Chups', src: '/brands/chupachups.png', widthClass: 'max-w-[55px]' },
  { name: 'Mondelez', src: '/brands/mondelez.png' },
  { name: 'Barcel', src: '/brands/barcel.png' },
  { name: 'Lay’s', src: '/brands/lays.png', widthClass: 'max-w-[60px]' }
] as const;

const testimonials = [
  {
    quote: '" Comenzando El Sol Supermercado a incluir los productos de Delify, hemos mejorado nuestros márgenes de ganancia."',
    author: 'Kiosco La Esquina',
    logo: '/ocean/logo-icon.png'
  },
  {
    quote: '" Deja bien claro en que les ayudó la exportar este articulo creados de las latas."',
    author: 'Kiosco La Esquina',
    logo: '/ocean/logo-icon.png'
  }
] as const;

const categories = [
  {
    title: 'Chocolates & Alfajores',
    description: 'Portafolio completo para todo el año.',
    accent: 'stock inmediato'
  },
  {
    title: 'Caramelos & Chupetines',
    description: 'Sabores clásicos y colecciones especiales.',
    accent: 'packs desde 12u'
  },
  {
    title: 'Galletitas & Snacks',
    description: 'Opciones dulces y saladas listas para exhibir.',
    accent: 'formatos familiares'
  }
] as const;

export const metadata = {
  description: 'Delify: tu proveedor mayorista de golosinas, snacks y bebidas.',
  openGraph: {
    type: 'website'
  }
};

export default function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ec0a8e] via-[#f73aa8] to-[#ff7ec8] py-16">
        {/* blooms radiales suaves (profundidad top-tier) */}
        <div aria-hidden className="pointer-events-none absolute right-[6%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.30),transparent_68%)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),transparent_70%)] blur-2xl" />
        {/* confites decorativos detrás del contenido */}
        <Confetti />
        <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-10 px-4 text-center md:flex-row md:items-center md:gap-16 md:text-left">
          <div className="space-y-6 text-white md:flex-1">
            <div className="inline-block rounded-full bg-white/20 px-4 py-2 text-xs font-semibold backdrop-blur-sm md:text-sm">
              📦 Mayorista 100% Online
            </div>
            <h1 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl md:text-6xl">
              ¡Tu Proveedor<br />Mayorista de<br />Golosinas!
            </h1>
            <p className="text-lg font-medium text-white/90 md:text-2xl">
              Comprá por caja, consolida tu logística y recibí precios profesionales.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="#productos"
                className="inline-block rounded-xl bg-white px-6 py-3 text-base font-bold text-[#ec0a8e] shadow-2xl transition hover:scale-105 hover:shadow-white/20 md:px-8 md:py-4 md:text-lg"
              >
                Ver Productos
              </Link>
              <Link
                href="#ofertas"
                className="inline-block rounded-xl border-2 border-white px-6 py-3 text-base font-bold text-white transition hover:bg-white/10 md:px-8 md:py-4 md:text-lg"
              >
                Ver Ofertas
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6 pt-4 text-white/80 md:justify-start">
              {heroStats.map((stat) => (
                <CounterStat key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
          <div className="flex w-full justify-center md:flex-1">
            <Image
              src="/ocean/delibag3.webp"
              alt="Delify — Entregamos más que pedidos"
              width={330}
              height={511}
              className="h-auto w-full max-w-[200px] sm:max-w-[240px] md:max-w-[300px] animate-delify-float drop-shadow-2xl"
              priority
              sizes="(min-width: 1024px) 26vw, 60vw"
            />
          </div>
        </div>
      </section>

      <SectionWave from="#ff7ec8" to="#fdebf6" />

      {/* Service Badges */}
      <section className="border-b border-white/10 bg-gradient-to-r from-[#fdebf6] via-white to-[#fbe6f3] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-4">
          {serviceBadges.map(({ title, Icon }) => (
            <div key={title} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-3 text-sm font-semibold uppercase tracking-wide text-[#3a0a4f] shadow-[0_12px_40px_rgba(12,48,113,0.08)]">
              <Icon className="h-6 w-6 text-[#7a20c0]" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </section>


      {/* Featured Offers - Perfect Symmetry 4x2 */}
      <section id="ofertas" className="bg-gradient-to-b from-white to-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full bg-[#ec0a8e] px-4 py-2 text-sm font-bold uppercase text-white">
                🔥 Ofertas de la Semana
              </span>
              <h2 className="mt-4 text-5xl font-black text-gray-900">Productos Destacados</h2>
              <p className="mt-3 text-xl text-gray-600">Las mejores ofertas para tu negocio mayorista</p>
            </div>
          </AnimateOnScroll>
          
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {allProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* All Products Grid - Perfect 6 columns */}
      <section id="productos" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-12 flex items-end justify-between">
              <div>
                <h2 className="text-4xl font-black text-gray-900">Catálogo Completo</h2>
                <p className="mt-2 text-lg text-gray-600">Todos nuestros productos mayoristas</p>
              </div>
              <Link href="/search" className="rounded-xl bg-gray-900 px-6 py-3 font-bold text-white transition hover:bg-gray-800">
                Ver Todo →
              </Link>
            </div>
          </AnimateOnScroll>
          <div className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} {...product} variant="compact" buttonLabel="Agregar" compactControls />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers - Perfect 4 columns */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full bg-green-500 px-4 py-2 text-sm font-bold uppercase text-white">
                ⭐ Más Vendidos
              </span>
              <h2 className="mt-4 text-5xl font-black text-gray-900">Los Favoritos</h2>
              <p className="mt-3 text-xl text-gray-600">Los productos más elegidos por nuestros clientes</p>
            </div>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {allProducts.slice(4, 12).map((product) => (
              <ProductCard key={product.id} {...product} buttonLabel="Comprar Ahora" />
            ))}
          </div>
        </div>
      </section>

      <SectionWave from="#ffffff" to="#ec0a8e" />

      {/* Promo Banner */}
      <section className="bg-[#ec0a8e] py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-2 text-3xl font-black text-white">¡Ofertas especiales esta semana!</h2>
          <p className="text-lg font-medium text-white/90">Hasta 30% de descuento en productos seleccionados</p>
        </div>
      </section>

      <SectionWave from="#ec0a8e" to="#ffffff" />

      {/* Categories Section */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <h2 className="mb-8 text-3xl font-bold text-gray-900">Categorías</h2>
          </AnimateOnScroll>
          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href="/search"
                className="group relative overflow-hidden rounded-lg border border-gray-200 bg-gradient-to-br from-pink-50 to-white p-6 transition hover:shadow-lg"
              >
                <h3 className="mb-2 text-xl font-bold text-gray-900 group-hover:text-[#ec0a8e]">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600">{category.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase text-[#7a20c0]">
                  {category.accent}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo en Movimiento */}
      <section className="bg-gradient-to-b from-white to-[#fff5fb] py-16">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#7a20c0]">flujo mayorista</p>
                <h2 className="text-4xl font-black text-gray-900">Catálogo en Movimiento</h2>
                <p className="mt-2 text-base text-gray-500">Monitor en vivo de los productos que más salen en kioscos, autoservicios y distribuidores regionales.</p>
              </div>
              <div className="rounded-full border border-white/40 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-600 shadow-sm">
                Stock actualizado cada 2 horas · Integración automática a ERP
              </div>
            </div>
          </AnimateOnScroll>
          <MovingCatalog products={carouselProducts} />
        </div>
      </section>

      {/* Brands Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#7a20c0]">ecosistema delify</p>
              <h2 className="mt-3 text-4xl font-black text-gray-900">Marcas que confían en nosotros</h2>
              <p className="mt-2 text-base text-gray-500">Integramos catálogos oficiales para garantizar precios directos de fábrica.</p>
            </div>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8">
            {brandLogos.map((brand) => (
              <div key={brand.name} className="flex h-16 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50/80 p-3 shadow-sm sm:h-20">
                <Image
                  src={brand.src}
                  alt={`Logo ${brand.name}`}
                  width={120}
                  height={48}
                  className={`h-auto w-full object-contain ${brand.widthClass ?? 'max-w-[90px]'}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Benefits Section */}
      <section className="bg-gradient-to-br from-[#fce4f3] via-[#f8cfe8] to-[#f3b8dd] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <AnimateOnScroll>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-5xl font-black text-[#3a0a4f]">¿Por qué elegir Delify?</h2>
              <p className="text-xl text-gray-700">
                Más de 15 años conectando mayoristas con los mejores productos
              </p>
            </div>
          </AnimateOnScroll>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyStats.map((stat, index) => (
              <AnimateOnScroll key={stat.title} delay={0.1 * (index + 1)}>
                <div className="flex h-full flex-col rounded-2xl border border-[#ec0a8e]/20 bg-white p-8 text-center shadow-lg transition hover:shadow-xl hover:border-[#ec0a8e]">
                  <CounterStat
                    value={stat.value}
                    label={stat.title}
                    className="flex flex-col items-center justify-center"
                    valueClass="text-5xl font-black text-[#ec0a8e]"
                    labelClass="mt-2 text-lg font-semibold uppercase tracking-wide text-gray-900"
                  />
                  <p className="mt-4 text-sm text-gray-600">{stat.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SectionWave from="#f3b8dd" to="#ec0a8e" />

      {/* CTA Section */}
      <section className="bg-[#ec0a8e] py-16 text-white">
        <AnimateOnScroll>
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-4 text-4xl font-bold">¿Tenés un kiosco o mayorista?</h2>
            <p className="mb-8 text-xl">
              Accedé a precios exclusivos y financiación a medida para tu negocio
            </p>
            <Link
              href="/register"
              className="inline-block rounded-md bg-white px-8 py-3 font-semibold text-[#ec0a8e] shadow-lg transition hover:bg-gray-100"
            >
              SOLICITAR CUENTA MAYORISTA
            </Link>
          </div>
        </AnimateOnScroll>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/5491122334455"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:bg-green-600 hover:scale-110"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      <OceanBoyEntry />

      <Footer />
    </>
  );
}
