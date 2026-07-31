'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from 'lib/cart-context';
import { ChevronLeftIcon, TruckIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

// Mock product data - in real app this would come from API/database
const allProducts = [
  { id: 'oreo-durazno', title: 'Galletitas Oreo Durazno 16u', price: '$18.50', img: '/products/product-alfajores.webp', description: 'Deliciosas galletitas Oreo con relleno de durazno. Caja mayorista de 16 unidades. Ideal para kioscos y autoservicios.' },
  { id: 'takis-blue-heat', title: 'Takis Blue Heat Box x10', price: '$18.50', img: '/products/product-chupetines.jpeg', description: 'Snacks picantes Takis Blue Heat. Pack mayorista de 10 bolsas. Sabor intenso y único.' },
  { id: 'chocolate-feastables', title: 'Chocolate Feastables Peanut Butter', price: '$22.50', img: '/products/product-gomitas.webp', description: 'Chocolate premium Feastables con mantequilla de maní. Producto importado de alta calidad.' },
  { id: 'lays-scallops', title: "Lay's Scallops Importadas", price: '$18.50', img: '/products/product-surtidos.png', description: 'Papas fritas Lay\'s sabor vieiras. Importadas directamente. Caja mayorista.' },
  { id: 'lays-langosta', title: "Lay's Langosta Creamy Gourmet", price: '$16.50', img: '/products/product-5.png', description: 'Papas fritas gourmet sabor langosta cremosa. Edición especial importada.' },
  { id: 'strike-goku', title: 'Strike One DBZ Goku Energy', price: '$21.50', img: '/products/product-6.png', description: 'Bebida energética Strike One edición Dragon Ball Z Goku. Lata coleccionable.' },
  { id: 'fanta-grape', title: 'Fanta Grape Importada 355ml', price: '$14.50', img: '/products/product-7.png', description: 'Fanta sabor uva importada. Lata de 355ml. Pack mayorista disponible.' },
  { id: 'strike-freezer', title: 'Strike One DBZ Freezer Energy', price: '$21.50', img: '/products/product-8.png', description: 'Bebida energética Strike One edición Dragon Ball Z Freezer. Lata coleccionable.' },
  { id: 'dr-pepper', title: 'Dr Pepper Cream Soda', price: '$17.50', img: '/products/product-9.png', description: 'Dr Pepper Cream Soda. Sabor único y refrescante. Importado de USA.' },
  { id: 'strike-cell', title: 'Strike One DBZ Cell Energy', price: '$21.50', img: '/products/product-10.png', description: 'Bebida energética Strike One edición Dragon Ball Z Cell. Lata coleccionable.' },
  { id: 'chupa-chups-pack', title: 'Chupa Chups Sparkling Pack', price: '$20.50', img: '/products/product-11.png', description: 'Pack de bebidas gasificadas Chupa Chups. Varios sabores. Ideal para reventa.' },
  { id: 'pepsi-cherry', title: 'Pepsi Wild Cherry Lata', price: '$13.50', img: '/products/product-12.png', description: 'Pepsi sabor cereza salvaje. Lata de 355ml. Importada.' }
];

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = allProducts.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Producto no encontrado</h1>
        <Link href="/" className="mt-6 inline-block text-[#ec0a8e] hover:underline">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({ id: product.id, title: product.title, price: product.price, img: product.img });
    }
  };

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#ec0a8e]">
          <ChevronLeftIcon className="h-4 w-4" />
          Volver al catálogo
        </Link>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-square overflow-hidden border border-gray-200 bg-gray-50 p-12"
          >
            <Image
              src={product.img}
              alt={product.title}
              fill
              className="object-contain"
              priority
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <span className="inline-block rounded-full bg-[#ec0a8e]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#ec0a8e]">
                Mayorista
              </span>
            </div>

            <h1 className="mb-4 text-4xl font-black text-gray-900">{product.title}</h1>
            
            <p className="mb-6 text-lg text-gray-600">{product.description}</p>

            <div className="mb-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Precio mayorista</p>
              <p className="text-5xl font-black text-[#ec0a8e]">{product.price}</p>
              <p className="mt-1 text-sm text-gray-500">Por caja · IVA incluido</p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-700">Cantidad</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-12 w-12 items-center justify-center border-2 border-gray-300 bg-white text-xl font-bold text-gray-700 transition hover:border-[#ec0a8e] hover:text-[#ec0a8e]"
                >
                  −
                </button>
                <span className="w-16 text-center text-2xl font-black text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-12 w-12 items-center justify-center border-2 border-gray-300 bg-white text-xl font-bold text-gray-700 transition hover:border-[#ec0a8e] hover:text-[#ec0a8e]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="mb-8 w-full bg-[#ec0a8e] py-4 text-lg font-bold text-white transition hover:bg-[#0088c7]"
            >
              Agregar al Carrito
            </button>

            {/* Benefits */}
            <div className="space-y-4 border-t border-gray-200 pt-8">
              <div className="flex items-start gap-4">
                <TruckIcon className="h-6 w-6 shrink-0 text-[#ec0a8e]" />
                <div>
                  <p className="font-semibold text-gray-900">Envío rápido</p>
                  <p className="text-sm text-gray-600">Entrega en 48-72hs en AMBA</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheckIcon className="h-6 w-6 shrink-0 text-[#ec0a8e]" />
                <div>
                  <p className="font-semibold text-gray-900">Garantía de calidad</p>
                  <p className="text-sm text-gray-600">Productos originales y certificados</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ClockIcon className="h-6 w-6 shrink-0 text-[#ec0a8e]" />
                <div>
                  <p className="font-semibold text-gray-900">Stock permanente</p>
                  <p className="text-sm text-gray-600">Reposición automática semanal</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
