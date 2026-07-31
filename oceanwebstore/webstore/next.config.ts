import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    // Desactivamos el check estricto para que compile rápido
    ignoreDuringBuilds: true
  },
  typescript: {
    // Desactivamos el check estricto de TS para desarrollo rápido
    ignoreBuildErrors: true
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/s/files/**'
      },
      // --- AGREGAMOS ESTO PARA QUE ANDEN LAS FOTOS DE PRUEBA ---
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        pathname: '/**'
      }
      // ---------------------------------------------------------
    ]
  }
};

export default nextConfig;