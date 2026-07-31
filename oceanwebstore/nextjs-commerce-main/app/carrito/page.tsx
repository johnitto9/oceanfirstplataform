'use client';

import { useCart } from 'lib/cart-context';
import Image from 'next/image';
import Link from 'next/link';
import { TrashIcon, ChevronLeftIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="mb-4 text-4xl font-black text-gray-900">Tu carrito está vacío</h1>
        <p className="mb-8 text-lg text-gray-600">Agregá productos para comenzar tu pedido mayorista</p>
        <Link
          href="/"
          className="inline-block bg-[#ec0a8e] px-8 py-4 text-lg font-bold text-white transition hover:bg-[#0088c7]"
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#ec0a8e]">
          <ChevronLeftIcon className="h-4 w-4" />
          Seguir comprando
        </Link>

        <h1 className="mb-8 text-4xl font-black text-gray-900">Carrito de Compras</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 border border-gray-200 bg-white p-6"
                >
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden border border-gray-100 bg-gray-50">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                      <p className="text-2xl font-black text-[#ec0a8e]">{item.price}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center border border-gray-300 bg-white text-gray-700 transition hover:border-[#ec0a8e] hover:text-[#ec0a8e]"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center border border-gray-300 bg-white text-gray-700 transition hover:border-[#ec0a8e] hover:text-[#ec0a8e]"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-700"
                      >
                        <TrashIcon className="h-5 w-5" />
                        Eliminar
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-4 border border-gray-200 bg-white p-6"
            >
              <h2 className="mb-6 text-2xl font-black text-gray-900">Resumen del Pedido</h2>

              <div className="mb-6 space-y-3 border-b border-gray-200 pb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Productos ({totalItems})</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="font-semibold text-green-600">GRATIS</span>
                </div>
              </div>

              <div className="mb-6 flex justify-between border-b border-gray-200 pb-6">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-3xl font-black text-[#ec0a8e]">${totalPrice.toFixed(2)}</span>
              </div>

              <Link
                href="/checkout"
                className="mb-4 block w-full bg-[#ec0a8e] py-4 text-center text-lg font-bold text-white transition hover:bg-[#0088c7]"
              >
                Continuar con el Pago
              </Link>

              <p className="text-center text-xs text-gray-500">
                Envío gratis en compras mayoristas
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
