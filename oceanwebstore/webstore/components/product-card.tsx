'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from 'lib/cart-context';
import { motion } from 'framer-motion';

type ProductCardProps = {
  id: string;
  title: string;
  price: string;
  img: string;
  badge?: string;
  variant?: 'featured' | 'compact';
  buttonLabel?: string;
  compactControls?: boolean;
};

const variantStyles = {
  featured: {
    container: 'border border-gray-200 bg-white rounded-none',
    imageWrapper: 'aspect-square overflow-hidden bg-gray-50 p-6',
    content: 'space-y-3 border-t border-gray-100 p-5',
    title: 'line-clamp-2 min-h-[40px] text-sm font-bold text-gray-900',
    price: 'text-3xl font-black text-[#ec0a8e]'
  },
  compact: {
    container: 'border border-gray-200 bg-white',
    imageWrapper: 'aspect-square overflow-hidden bg-gray-50 p-4',
    content: 'space-y-2 border-t border-gray-100 p-3',
    title: 'line-clamp-2 min-h-[32px] text-xs font-bold text-gray-900',
    price: 'text-xl font-black text-[#ec0a8e]'
  }
} as const;

export default function ProductCard({
  id,
  title,
  price,
  img,
  badge,
  variant = 'featured',
  buttonLabel = 'Agregar al Carrito',
  compactControls = false
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const isCompactVariant = variant === 'compact' || compactControls;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    for (let i = 0; i < quantity; i++) {
      addItem({ id, title, price, img });
    }
  };

  const adjustQuantity = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <Link href={`/producto/${id}`}>
      <article
        className={`group relative overflow-hidden transition hover:border-[#ec0a8e] ${variantStyles[variant].container}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {badge && (
          <div className="absolute right-4 top-4 z-10 rounded-full bg-[#ec0a8e] px-4 py-2 text-xs font-black uppercase text-white shadow-xl">
            {badge}
          </div>
        )}
        <div className={variantStyles[variant].imageWrapper}>
          <Image
            src={img}
            alt={title}
            width={250}
            height={250}
            className="h-auto w-full object-contain transition duration-500 group-hover:scale-110"
          />
        </div>
        <div className={variantStyles[variant].content}>
          <h3 className={variantStyles[variant].title}>{title}</h3>
          <p className={variantStyles[variant].price}>{price}</p>

          {/* Quantity Controls on Hover */}
          <motion.div
            className="hidden overflow-hidden md:block"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? 'auto' : 0 }}
            transition={{ duration: 0.2 }}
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
          </motion.div>

          <button
            onClick={handleAddToCart}
            className="hidden w-full bg-[#ec0a8e] py-3 text-sm font-bold text-white transition hover:bg-[#c00a76] md:block"
          >
            {buttonLabel}
          </button>
        </div>

        {/* Mobile inline controls */}
        <div
          className={`mt-3 flex w-full items-center gap-2 md:hidden ${
            isCompactVariant ? 'justify-center' : 'justify-between'
          }`}
        >
          <div
            className={`flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-gray-900 shadow ${
              isCompactVariant ? 'px-1 text-[8px]' : ''
            }`}
          >
            <button
              onClick={(e) => adjustQuantity(e, -1)}
              className={`flex items-center justify-center rounded-full border border-gray-200 ${
                isCompactVariant ? 'h-[14px] w-[14px] text-[10px]' : 'h-6 w-6'
              }`}
            >
              −
            </button>
            <motion.span
              key={quantity}
              initial={{ scale: 0.95 }}
              animate={{ scale: [1.6, 1] }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className={`text-center ${
                isCompactVariant ? 'min-w-[0.9rem] text-[7.5px]' : 'min-w-[1.5rem] text-[10px]'
              }`}
            >
              {quantity}
            </motion.span>
            <button
              onClick={(e) => adjustQuantity(e, 1)}
              className={`flex items-center justify-center rounded_full border border-gray-200 ${
                isCompactVariant ? 'h-[14px] w-[14px] text-[10px]' : 'h-6 w-6'
              }`}
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className={`rounded-full bg-[#ec0a8e] text-white shadow ${
              isCompactVariant
                ? 'px-2 py-1 text-[8.5px] font-semibold'
                : 'px-4 py-2 text-[11px] font-semibold uppercase tracking-wide'
            }`}
          >
            Añadir
          </button>
        </div>
      </article>
    </Link>
  );
}
