'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { opvApi, User } from './api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_STORAGE_KEY = 'opv_auth_session';
const SESSION_DURATION_MS = 20 * 60 * 1000; // 20 minutos

export function OPVAuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  
  // Inicializar user desde localStorage INMEDIATAMENTE (sincrónico)
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.expiry > Date.now() && parsed.email) {
          return { email: parsed.email };
        }
      }
    } catch (error) {
      console.error('Error loading session from localStorage:', error);
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(true);

  const persistSession = (email: string) => {
    const payload = {
      email,
      expiry: Date.now() + SESSION_DURATION_MS,
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
  };

  const clearSession = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Verificar con el backend (ya tenemos user desde localStorage)
        const response = await opvApi.getMe();
        if (response?.user?.email) {
          setUser(response.user);
          persistSession(response.user.email);
        } else {
          // Backend dice que no está autenticado
          clearSession();
          setUser(null);
        }
      } catch (error) {
        // Error de red o backend no disponible
        // Mantener sesión de localStorage si existe y no ha expirado
        const saved = localStorage.getItem(SESSION_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.expiry > Date.now() && parsed.email) {
            // Mantener user de localStorage
            return;
          }
        }
        clearSession();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await opvApi.login({ email, password });
      if (response.user) {
        setUser(response.user);
        persistSession(response.user.email);
      }
    } catch (error) {
      clearSession();
      throw error;
    }
  };

  const logout = async () => {
    try {
      await opvApi.logout();
    } catch (error) {
      // Ignorar errores de logout
    } finally {
      clearSession();
      setUser(null);
      // Redirección inmediata después de limpiar la sesión
      router.push('/account');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useOPVAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useOPVAuth debe ser usado dentro de un OPVAuthProvider');
  }
  return context;
}
