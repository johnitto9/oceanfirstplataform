'use client';

import { useCart } from 'lib/cart-context';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function CartButton() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/carrito"
      className="relative flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition hover:border-[#ec0a8e] hover:bg-gray-50"
    >
      <ShoppingCartIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Carrito</span>
      {totalItems > 0 && (
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#7a20c0] text-xs font-black text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
