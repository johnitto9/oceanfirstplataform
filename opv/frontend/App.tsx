// App.tsx
import React, { useEffect, useState } from 'react';
import { Home } from './components/Home';
import { Search } from './components/Search';
// Fix: Removed confusing comment for Login import, which was already correct.
import Login from './components/Login';
import { SpinnerIcon } from './components/icons/SpinnerIcon';
import { getMe, logout as apiLogout } from './services/apiService';

type View = 'home' | 'search';

const SESSION_STORAGE_KEY = 'opv_auth_session';
const SESSION_DURATION_MS = 20 * 60 * 1000; // 20 minutes

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>('home');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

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
    const bootstrapAuth = async () => {
      try {
        const saved = localStorage.getItem(SESSION_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.expiry > Date.now() && parsed.email) {
            setUserEmail(parsed.email);
            setIsAuthenticated(true);
          } else {
            clearSession();
          }
        }

        const response = await getMe();
        if (response?.user?.email) {
          setUserEmail(response.user.email);
          setIsAuthenticated(true);
          persistSession(response.user.email);
        }
      } catch (error) {
        clearSession();
      } finally {
        setIsCheckingAuth(false);
      }
    };

    bootstrapAuth();
  }, []);

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setIsAuthenticated(true);
    persistSession(email);
  };

  const handleLogout = async () => {
    try {
      await apiLogout();
    } catch (error) {
      // Ignore logout errors
    }
    clearSession();
    setUserEmail(null);
    setIsAuthenticated(false);
    setCurrentView('home'); // Reset to home on logout
  };

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <SpinnerIcon className="animate-spin h-10 w-10 text-ocean-blue" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }
  
  const NavLink: React.FC<{ view: View, label: string }> = ({ view, label }) => {
    const isActive = currentView === view;
    return (
        <button 
            onClick={() => setCurrentView(view)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive 
                    ? 'bg-ocean-blue text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
        >
            {label}
        </button>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen font-sans text-gray-800 dark:text-gray-200">
       <nav className="bg-white dark:bg-gray-800/50 shadow-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-3">
                <div className="flex items-center space-x-4">
                    <svg className="h-8 w-auto text-ocean-blue" viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                        <path d="M 10 25 C 20 10, 40 10, 50 25 S 70 40, 80 25 S 100 10, 110 25 S 130 40, 140 25" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round"></path>
                        <text x="155" y="32" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold">OPV</text>
                    </svg>
                     <div className="hidden md:flex items-center space-x-1">
                        <NavLink view="home" label="Home" />
                        <NavLink view="search" label="Buscar" />
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">{userEmail}</span>
                    <button 
                        onClick={handleLogout}
                        className="text-sm font-medium text-ocean-blue hover:underline focus:outline-none"
                    >
                        Salir
                    </button>
                </div>
            </div>
             <div className="md:hidden flex items-center space-x-1 pb-2 border-t border-gray-200 dark:border-gray-700">
                <NavLink view="home" label="Home" />
                <NavLink view="search" label="Buscar" />
            </div>
        </div>
      </nav>

      {currentView === 'home' && <Home />}
      {currentView === 'search' && <Search />}
      
    </div>
  );
}

export default App;