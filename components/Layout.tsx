import React from 'react';
import { User, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Button } from './UI';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  language: Language;
  setLanguage: (l: Language) => void;
  onLogin: () => void;
  onLogout: () => void;
  setView: (v: string) => void;
  currentView: string;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, user, language, setLanguage, onLogin, onLogout, setView, currentView 
}) => {
  const t = TRANSLATIONS[language].nav;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-sky-100 h-16 flex-shrink-0">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-200">
              <i className="fas fa-umbrella-beach"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">Mazatlán<span className="text-secondary">Living</span></span>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-6">
             <button 
                onClick={() => setView('home')}
                className={`font-medium hover:text-secondary transition ${currentView === 'home' ? 'text-secondary' : 'text-gray-600'}`}
             >
               {t.home}
             </button>
             {user && (
                <button 
                  onClick={() => setView('dashboard')}
                  className={`font-medium hover:text-secondary transition ${currentView === 'dashboard' ? 'text-secondary' : 'text-gray-600'}`}
                >
                  {t.dashboard}
                </button>
             )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Language Switch */}
            <div 
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className={`relative w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${language === 'en' ? 'bg-secondary' : 'bg-emerald-500'}`}
              role="button"
              aria-label="Toggle Language"
            >
              <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 z-10 ${language === 'en' ? 'translate-x-0' : 'translate-x-7'}`}></div>
              <span className={`absolute left-2 text-[9px] font-bold text-white transition-opacity ${language === 'en' ? 'opacity-0' : 'opacity-100'}`}>ES</span>
              <span className={`absolute right-2 text-[9px] font-bold text-white transition-opacity ${language === 'en' ? 'opacity-100' : 'opacity-0'}`}>EN</span>
            </div>
            
            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-gray-300">
                <span className="text-sm font-medium hidden sm:block text-primary">{user.name}</span>
                <Button variant="outline" onClick={onLogout} className="text-xs py-1 px-3">
                  {t.logout}
                </Button>
              </div>
            ) : (
              <Button onClick={onLogin} className="text-sm py-1 px-4 shadow-md shadow-sky-200">
                {t.login}
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Content - Adjusted to fill remaining height for sticky footer behavior or full maps */}
      <main className="flex-grow container mx-auto px-4 py-4 overflow-hidden flex flex-col">
        {children}
      </main>

      {/* Footer */}
      {currentView !== 'home' && (
        <footer className="bg-primary text-white py-8 mt-auto flex-shrink-0">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sky-200 text-sm">&copy; 2025 Mazatlán Living. The Pearl of the Pacific.</p>
          </div>
        </footer>
      )}
    </div>
  );
};