import React, { useState } from 'react';
import { login } from '../services/apiService';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    try {
      const response = await login(email, password);
      onLoginSuccess(response.user.email);
    } catch (err) {
      setError('Credenciales inválidas. Inténtelo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="text-center">
            <svg className="mx-auto h-12 w-auto text-ocean-blue" viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <path d="M 10 25 C 20 10, 40 10, 50 25 S 70 40, 80 25 S 100 10, 110 25 S 130 40, 140 25" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round"></path>
                <text x="155" y="32" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold">OPV</text>
            </svg>
            <h2 className="mt-6 text-3xl font-extrabold text-ocean-deep dark:text-ocean-light">
                Inicia sesión en tu cuenta
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Delify Payment Validator
            </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Correo electrónico</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-700 rounded-t-md focus:outline-none focus:ring-ocean-blue focus:border-ocean-blue focus:z-10 sm:text-sm"
                placeholder="Correo electrónico (juan@admin.com)"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-700 rounded-b-md focus:outline-none focus:ring-ocean-blue focus:border-ocean-blue focus:z-10 sm:text-sm"
                placeholder="Contraseña"
              />
            </div>
          </div>
          
          {error && <p className="text-sm text-status-red text-center">{error}</p>}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-ocean-blue hover:bg-ocean-deep focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ocean-deep transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;