
import React, { useState } from 'react';
import { AppRoute } from '../types';

interface NavbarProps {
  onNavigate: (route: AppRoute) => void;
  currentRoute: AppRoute;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentRoute, isAuthenticated, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems = [
    { label: 'Best Product', route: AppRoute.BEST_EBOOK },
    { label: 'All Products', route: AppRoute.ALL_EBOOKS },
    { label: 'Who We Are', route: AppRoute.WHO_WE_ARE },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate(AppRoute.HOME)}
          >
            <div className="relative w-12 h-12 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all shadow-xl shadow-emerald-500/20 overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
              <svg className="w-7 h-7 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <text x="8" y="15" className="text-[8px] font-black" fill="white">$</text>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-white leading-none">ZETA<span className="text-emerald-400 italic">EBOOKS</span></span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Creator Wealth Systems</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => onNavigate(item.route)}
                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:text-emerald-400 ${
                  currentRoute === item.route ? 'text-emerald-500 underline underline-offset-8 decoration-2' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className={`p-2 rounded-xl transition-all ${showUserMenu ? 'bg-white/10 text-emerald-400' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="5" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="12" cy="19" r="2" />
                </svg>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-4 w-56 bg-slate-900 border border-white/5 rounded-2xl shadow-2xl p-2 z-[60] animate-in fade-in zoom-in duration-200">
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-3 border-b border-white/5 mb-1">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Member</div>
                        <div className="text-white font-bold text-sm truncate">creator@zeta.hub</div>
                      </div>
                      <button 
                        onClick={() => { onNavigate(AppRoute.DASHBOARD); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-3 text-xs font-black text-slate-300 hover:bg-emerald-500 hover:text-white rounded-xl transition-all uppercase tracking-widest"
                      >
                        Creator Dashboard
                      </button>
                      <button 
                        onClick={() => { onLogout(); setShowUserMenu(false); }}
                        className="w-full text-left px-4 py-3 text-xs font-black text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all uppercase tracking-widest"
                      >
                        Log Out
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => { onNavigate(AppRoute.LOGIN); setShowUserMenu(false); }}
                      className="w-full text-left px-4 py-3 text-xs font-black text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-all uppercase tracking-widest"
                    >
                      Member Login
                    </button>
                  )}
                </div>
              )}
            </div>

            <button 
              onClick={() => onNavigate(AppRoute.BEST_EBOOK)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-emerald-500/20 active:scale-95 border border-emerald-400/20"
            >
              Get Access
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-2">
             <button 
                onClick={() => onNavigate(isAuthenticated ? AppRoute.DASHBOARD : AppRoute.LOGIN)}
                className="p-2 text-slate-300 bg-slate-900 rounded-lg border border-white/5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth={2}/> : <path d="M4 6h16M4 12h16M4 18h16" strokeWidth={2}/>}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 p-6 space-y-4 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => { onNavigate(item.route); setIsOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest ${
                currentRoute === item.route ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-white/5 space-y-2">
            <button 
              onClick={() => { onNavigate(isAuthenticated ? AppRoute.DASHBOARD : AppRoute.LOGIN); setIsOpen(false); }}
              className="w-full bg-slate-800 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
            >
              <span>{isAuthenticated ? 'Go to Dashboard' : 'Member Login'}</span>
            </button>
            <button 
              onClick={() => { onNavigate(AppRoute.BEST_EBOOK); setIsOpen(false); }}
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest"
            >
              Get Best Product
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
