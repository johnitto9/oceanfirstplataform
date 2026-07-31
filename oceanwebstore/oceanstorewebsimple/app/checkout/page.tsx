'use client';

import { useEffect, useState } from 'react';
import { useCart } from 'lib/cart-context';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeftIcon, LockClosedIcon, CreditCardIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<'info' | 'shipping' | 'payment'>('info');
  const [formData, setFormData] = useState({
    email: '',
    nombre: '',
    apellido: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    provincia: '',
    codigoPostal: '',
    paymentMethod: 'mercadopago'
  });

  useEffect(() => {
    if (items.length === 0) {
      router.push('/carrito');
    }
  }, [items.length, router]);

  if (items.length === 0) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'info') {
      setStep('shipping');
    } else if (step === 'shipping') {
      setStep('payment');
    }
  };

  const handleMercadoPagoCheckout = () => {
    // In real app, this would redirect to MercadoPago
    alert('Redirigiendo a MercadoPago...\n\nEn producción, aquí se integraría con la API de MercadoPago.');
    clearCart();
    router.push('/');
  };

  return (
    <div className="bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <Link href="/carrito" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#ec0a8e]">
          <ChevronLeftIcon className="h-4 w-4" />
          Volver al carrito
        </Link>

        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step === 'info' ? 'text-[#ec0a8e]' : 'text-gray-400'}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 'info' ? 'bg-[#ec0a8e] text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="hidden text-sm font-semibold sm:inline">Información</span>
          </div>
          <div className="h-0.5 w-12 bg-gray-300" />
          <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-[#ec0a8e]' : 'text-gray-400'}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 'shipping' ? 'bg-[#ec0a8e] text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="hidden text-sm font-semibold sm:inline">Envío</span>
          </div>
          <div className="h-0.5 w-12 bg-gray-300" />
          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#ec0a8e]' : 'text-gray-400'}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 'payment' ? 'bg-[#ec0a8e] text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <span className="hidden text-sm font-semibold sm:inline">Pago</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 bg-white p-8"
            >
              {step === 'info' && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="mb-6 text-2xl font-black text-gray-900">Información de Contacto</h2>
                  
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Nombre</label>
                      <input
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Apellido</label>
                      <input
                        type="text"
                        required
                        value={formData.apellido}
                        onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                        className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Teléfono</label>
                    <input
                      type="tel"
                      required
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      placeholder="+54 11 1234-5678"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#ec0a8e] py-4 text-lg font-bold text-white transition hover:bg-[#0088c7]"
                  >
                    Continuar al Envío
                  </button>
                </form>
              )}

              {step === 'shipping' && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="mb-6 text-2xl font-black text-gray-900">Dirección de Envío</h2>
                  
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Dirección</label>
                    <input
                      type="text"
                      required
                      value={formData.direccion}
                      onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                      className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      placeholder="Calle y número"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Ciudad</label>
                      <input
                        type="text"
                        required
                        value={formData.ciudad}
                        onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                        className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Provincia</label>
                      <input
                        type="text"
                        required
                        value={formData.provincia}
                        onChange={(e) => setFormData({ ...formData, provincia: e.target.value })}
                        className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Código Postal</label>
                    <input
                      type="text"
                      required
                      value={formData.codigoPostal}
                      onChange={(e) => setFormData({ ...formData, codigoPostal: e.target.value })}
                      className="w-full border border-gray-300 p-3 focus:border-[#ec0a8e] focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep('info')}
                      className="w-1/3 border-2 border-gray-300 py-4 text-lg font-bold text-gray-700 transition hover:border-gray-400"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-[#ec0a8e] py-4 text-lg font-bold text-white transition hover:bg-[#0088c7]"
                    >
                      Continuar al Pago
                    </button>
                  </div>
                </form>
              )}

              {step === 'payment' && (
                <div className="space-y-6">
                  <h2 className="mb-6 text-2xl font-black text-gray-900">Método de Pago</h2>
                  
                  {/* MercadoPago Option */}
                  <div className="border-2 border-[#00b0ff] bg-[#e3f2fd] p-6">
                    <div className="mb-4 flex items-center gap-4">
                      <Image src="/mercadopago-logo.svg" alt="MercadoPago" width={120} height={40} className="h-8 w-auto" onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }} />
                      <span className="text-lg font-bold text-gray-900">MercadoPago</span>
                    </div>
                    <p className="mb-4 text-sm text-gray-700">
                      Paga de forma segura con tarjeta de crédito, débito o efectivo a través de MercadoPago.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <CreditCardIcon className="h-8 w-8 text-gray-600" />
                      <BuildingLibraryIcon className="h-8 w-8 text-gray-600" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-sm text-green-800">
                    <LockClosedIcon className="h-5 w-5" />
                    <span>Pago 100% seguro y encriptado</span>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      className="w-1/3 border-2 border-gray-300 py-4 text-lg font-bold text-gray-700 transition hover:border-gray-400"
                    >
                      Volver
                    </button>
                    <button
                      onClick={handleMercadoPagoCheckout}
                      className="w-2/3 bg-[#00b0ff] py-4 text-lg font-bold text-white transition hover:bg-[#0099e6]"
                    >
                      Pagar con MercadoPago
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 border border-gray-200 bg-white p-6">
              <h2 className="mb-6 text-xl font-black text-gray-900">Resumen del Pedido</h2>

              <div className="mb-6 max-h-64 space-y-4 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-gray-100 bg-gray-50">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
                      <p className="text-sm font-bold text-[#ec0a8e]">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="font-semibold text-green-600">GRATIS</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-black text-[#ec0a8e]">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
