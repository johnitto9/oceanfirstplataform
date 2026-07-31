'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useOPVAuth } from 'lib/opv/auth-context';

export default function AccountPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading: authLoading } = useOPVAuth();
  const [showTeamLogin, setShowTeamLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Si ya está autenticado, redirigir al dashboard
  useEffect(() => {
    if (isAuthenticated && !showTeamLogin && !authLoading) {
      router.push('/account/team');
    }
  }, [isAuthenticated, showTeamLogin, authLoading, router]);

  // Mostrar loading mientras verifica autenticación
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#ec0a8e] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  const handleTeamLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      router.push('/account/team');
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  if (showTeamLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <div className="rounded-2xl bg-white p-8 shadow-2xl dark:bg-neutral-800">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ec0a8e]/10">
                  <svg
                    className="h-8 w-8 text-[#ec0a8e]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  Acceso al Equipo
                </h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  Ingresa tus credenciales de administrador
                </p>
              </div>

              <form onSubmit={handleTeamLogin} className="space-y-4">
                {error && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-neutral-900 transition focus:border-[#ec0a8e] focus:outline-none focus:ring-2 focus:ring-[#ec0a8e]/20 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
                    placeholder="admin@delify.com.ar"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-neutral-900 transition focus:border-[#ec0a8e] focus:outline-none focus:ring-2 focus:ring-[#ec0a8e]/20 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-lg bg-[#ec0a8e] px-4 py-3 font-semibold text-white transition hover:bg-[#c00a76] focus:outline-none focus:ring-2 focus:ring-[#ec0a8e] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? 'Ingresando...' : 'Ingresar'}
                </button>
              </form>

              <button
                onClick={() => setShowTeamLogin(false)}
                className="mt-4 w-full text-center text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                ← Volver a opciones de ingreso
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Mi Cuenta</h1>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              Selecciona cómo deseas ingresar
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Opción Google - Cliente */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition hover:shadow-2xl dark:bg-neutral-800">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-green-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                  <svg className="h-8 w-8 text-green-600" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
                    />
                  </svg>
                </div>

                <h2 className="mb-2 text-2xl font-bold text-neutral-900 dark:text-white">
                  Ingreso con Google
                </h2>
                <p className="mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                  Accede como cliente para ver tus pedidos, historial y gestionar tu cuenta
                </p>

                <button
                  onClick={() => alert('Integración con Google próximamente')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-neutral-200 bg-white px-6 py-3 font-semibold text-neutral-700 transition hover:border-green-500 hover:bg-green-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-green-500 dark:hover:bg-green-950 cursor-pointer"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
                    />
                  </svg>
                  Continuar con Google
                </button>

                <p className="mt-4 text-center text-xs text-neutral-500 dark:text-neutral-500">
                  Próximamente disponible
                </p>
              </div>
            </div>

            {/* Opción Equipo - OPV */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition hover:shadow-2xl dark:bg-neutral-800">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-[#ec0a8e]/10 blur-3xl" />

              <div className="relative">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ec0a8e]/10">
                  <svg
                    className="h-8 w-8 text-[#ec0a8e]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>

                <h2 className="mb-2 text-2xl font-bold text-neutral-900 dark:text-white">
                  Acceso al Equipo
                </h2>
                <p className="mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                  Portal administrativo con acceso a OPV, métricas, SEO y herramientas de gestión
                </p>

                <button
                  onClick={() => setShowTeamLogin(true)}
                  className="w-full rounded-lg bg-[#ec0a8e] px-6 py-3 font-semibold text-white transition hover:bg-[#c00a76] focus:outline-none focus:ring-2 focus:ring-[#ec0a8e] focus:ring-offset-2 cursor-pointer"
                >
                  Ingresar al Sistema
                </button>

                <p className="mt-4 text-center text-xs text-neutral-500 dark:text-neutral-500">
                  Requiere credenciales de administrador
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-sm text-neutral-600 hover:text-[#ec0a8e] dark:text-neutral-400"
            >
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
