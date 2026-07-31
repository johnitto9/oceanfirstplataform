'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useCart } from 'lib/cart-context';
import { motion } from 'framer-motion';

export type MovingCatalogProduct = {
  id: string;
  title: string;
  price: string;
  img: string;
};

const NORMAL_SPEED = 60; // px per second
const HOVER_SPEED = 20; // px per second

export default function MovingCatalog({ products }: { products: MovingCatalogProduct[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frameId: number;
    let lastTimestamp: number | null = null;

    const loop = (timestamp: number) => {
      if (lastTimestamp !== null) {
        const delta = timestamp - lastTimestamp;
        const speed = isHovering ? HOVER_SPEED : NORMAL_SPEED;
        offsetRef.current -= (speed * delta) / 1000;
        const resetWidth = track.scrollWidth / 2;
        if (resetWidth > 0 && Math.abs(offsetRef.current) >= resetWidth) {
          offsetRef.current = offsetRef.current % resetWidth;
        }
        track.style.transform = `translateX(${offsetRef.current}px)`;
      }
      lastTimestamp = timestamp;
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameId);
  }, [isHovering]);

  const duplicated = [...products, ...products];

  return (
    <div
      className="w-full overflow-hidden border border-white/60 bg-white/80 p-4 shadow-[0_35px_120px_rgba(12,48,113,0.08)]"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
        {duplicated.map((product, index) => (
          <MovingCatalogCard key={`${product.id}-${index}`} product={product} />
        ))}
      </div>
    </div>
  );
}

function MovingCatalogCard({ product }: { product: MovingCatalogProduct }) {
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    for (let i = 0; i < quantity; i++) {
      addItem({ id: product.id, title: product.title, price: product.price, img: product.img });
    }
  };

  const adjustQuantity = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <Link href={`/producto/${product.id}`}>
      <article
        className="flex min-w-[260px] max-w-[280px] shrink-0 flex-col items-center border border-gray-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-[#ec0a8e]"
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={() => setIsCardHovered(false)}
      >
        <div className="relative mb-4 flex h-40 w-full items-center justify-center overflow-hidden bg-gray-50">
          <Image
            src={product.img}
            alt={product.title}
            width={220}
            height={220}
            className="h-auto w-full object-contain"
          />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a20c0]">Caja mayorista</p>
        <h3 className="mt-2 line-clamp-2 text-sm font-bold text-gray-900">{product.title}</h3>
        <p className="mt-3 text-2xl font-black text-[#ec0a8e]">{product.price}</p>
        <span className="mt-1 text-[11px] uppercase tracking-wide text-gray-400">Entrega express 48hs</span>

        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isCardHovered ? 1 : 0, height: isCardHovered ? 'auto' : 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4 hidden w-full overflow-hidden md:block"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <button
              onClick={(e) => adjustQuantity(e, -1)}
              className="flex h-8 w-8 items-center justify-center border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
            >
              −
            </button>
            <span className="w-8 text-center font-bold text-gray-900">{quantity}</span>
            <button
              onClick={(e) => adjustQuantity(e, 1)}
              className="flex h-8 w-8 items-center justify-center border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full bg-[#ec0a8e] py-3 text-sm font-bold text-white transition hover:bg-[#c00a76]"
          >
            Agregar al Carrito
          </button>
        </motion.div>

        {/* Mobile controls */}
        <div className="mt-3 flex w-full items-center justify-center gap-2 md:hidden">
          <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-gray-900 shadow">
            <button
              onClick={(e) => adjustQuantity(e, -1)}
              className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-200"
            >
              −
            </button>
            <motion.span
              key={quantity}
              initial={{ scale: 0.95 }}
              animate={{ scale: [1.6, 1] }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="min-w-[1.2rem] text-center text-[9px]"
            >
              {quantity}
            </motion.span>
            <button
              onClick={(e) => adjustQuantity(e, 1)}
              className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-200"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="rounded-full bg-[#ec0a8e] px-3 py-1.5 text-[10px] font-semibold text-white shadow"
          >
            Añadir
          </button>
        </div>
      </article>
    </Link>
  );
}
