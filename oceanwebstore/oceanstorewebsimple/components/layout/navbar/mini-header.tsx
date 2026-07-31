"use client";

import CartModal from 'components/cart/modal';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function MiniHeader() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      setIsVisible(window.scrollY > 180);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-b-2xl bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 text-sm font-black text-[#3a0a4f]">
          <Image src="/ocean/wordmark.png" alt="Delify" width={90} height={20} className="h-5 w-auto" />
          <span className="hidden sm:inline">Delify</span>
        </Link>
        <div className="flex items-center gap-4 text-[11px] font-semibold text-gray-600">
          <Link href="/#productos" className="hidden md:inline hover:text-[#ec0a8e]">
            Productos
          </Link>
          <Link href="/register" className="hidden md:inline hover:text-[#ec0a8e]">
            Mayoristas
          </Link>
          <CartModal />
        </div>
      </div>
    </div>
  );
}
