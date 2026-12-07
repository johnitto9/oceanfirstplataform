import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // El repo vive en el disco de Windows (/mnt/c) y WSL no recibe eventos de archivos:
  // polling para que el dev server detecte cambios.
  watchOptions: { pollIntervalMs: 1000 }
};

export default nextConfig;
