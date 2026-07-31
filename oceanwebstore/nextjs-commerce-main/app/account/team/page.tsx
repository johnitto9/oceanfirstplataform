'use client';

import { useOPVAuth } from 'lib/opv/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';

interface ModuleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  isActive: boolean;
  comingSoon?: boolean;
}

function ModuleCard({ title, description, icon, href, isActive, comingSoon }: ModuleCardProps) {
  const content = (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition hover:shadow-xl dark:bg-neutral-800 ${
        !isActive ? 'opacity-50' : ''
      }`}
    >
      {!isActive && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px] dark:bg-neutral-900/60">
          <div className="rounded-lg bg-white/90 px-6 py-3 shadow-lg dark:bg-neutral-800/90">
            <p className="text-center text-sm font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
              En Desarrollo
            </p>
          </div>
        </div>
      )}

      <div className="relative">
        <div
          className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${
            isActive
              ? 'bg-[#ec0a8e]/10 text-[#ec0a8e]'
              : 'bg-neutral-200 text-neutral-400 dark:bg-neutral-700'
          } transition group-hover:scale-110`}
        >
          {icon}
        </div>

        <h3 className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">{title}</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{description}</p>

        {isActive && (
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#ec0a8e]">
            Acceder
            <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}

        {comingSoon && (
          <div className="mt-4">
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
              Próximamente
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (isActive) {
    return <Link href={href}>{content}</Link>;
  }

  return <div className="cursor-not-allowed">{content}</div>;
}

export default function TeamDashboardPage() {
  const { user, isAuthenticated, isLoading, logout } = useOPVAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/account');
    }
  }, [isAuthenticated, isLoading, router]);

  // Mostrar loading mientras verifica autenticación
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-900">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#ec0a8e] border-r-transparent"></div>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Redirigiendo...
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm dark:border-neutral-700 dark:bg-neutral-800/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold text-[#ec0a8e]">
                Delify
              </Link>
              <span className="text-neutral-400">|</span>
              <h1 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Panel de Administración
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden text-sm text-neutral-600 dark:text-neutral-400 sm:block">
                {user?.email}
              </div>
              <button
                onClick={logout}
                className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-700"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Bienvenido al Panel
          </h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Selecciona un módulo para comenzar
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* OPV - ACTIVO */}
          <ModuleCard
            title="OPV"
            description="Delify Payment Validator - Validación de pagos y gestión de transacciones"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            href="/account/team/opv"
            isActive={true}
          />

          {/* Métricas - BLOQUEADO */}
          <ModuleCard
            title="Métricas"
            description="Dashboard de métricas de ventas, conversiones y rendimiento del sitio"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            }
            href="/account/team/metrics"
            isActive={false}
            comingSoon={true}
          />

          {/* SEO - BLOQUEADO */}
          <ModuleCard
            title="SEO"
            description="Herramientas de optimización SEO, análisis de keywords y posicionamiento"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
            href="/account/team/seo"
            isActive={false}
            comingSoon={true}
          />

          {/* Analytics - BLOQUEADO */}
          <ModuleCard
            title="Analytics"
            description="Análisis detallado de comportamiento de usuarios y tráfico web"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                />
              </svg>
            }
            href="/account/team/analytics"
            isActive={false}
            comingSoon={true}
          />

          {/* Inventario - BLOQUEADO */}
          <ModuleCard
            title="Inventario"
            description="Gestión de productos, stock y sincronización con proveedores"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            }
            href="/account/team/inventory"
            isActive={false}
            comingSoon={true}
          />

          {/* Reportes - BLOQUEADO */}
          <ModuleCard
            title="Reportes"
            description="Generación de reportes financieros, fiscales y operativos"
            icon={
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            }
            href="/account/team/reports"
            isActive={false}
            comingSoon={true}
          />
        </div>

        {/* Info Box */}
        <div className="mt-8 rounded-2xl bg-[#ec0a8e]/5 p-6 dark:bg-[#ec0a8e]/10">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ec0a8e]/10">
              <svg className="h-6 w-6 text-[#ec0a8e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-white">
                Módulos en desarrollo
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Los módulos marcados como "En Desarrollo" estarán disponibles próximamente.
                Actualmente puedes acceder al sistema OPV completo para gestión de pagos.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
