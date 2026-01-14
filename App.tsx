
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import WhoWeAre from './pages/WhoWeAre';
import Success from './pages/Success';
import Dashboard from './pages/Dashboard';
import ProductDetail from './pages/ProductDetail';
import AllProducts from './pages/AllProducts';
import Login from './pages/Login';
import { AppRoute } from './types';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    // Check if user was previously "logged in" (simulated)
    const authStatus = localStorage.getItem('zeta_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      setCurrentRoute(hash as AppRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: AppRoute) => {
    window.location.hash = route;
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('zeta_auth', 'true');
    navigateTo(AppRoute.DASHBOARD);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('zeta_auth');
    navigateTo(AppRoute.HOME);
  };

  const renderPage = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return <Home onNavigate={navigateTo} />;
      case AppRoute.BEST_EBOOK:
        return <ProductDetail onBuy={() => navigateTo(AppRoute.SUCCESS)} />;
      case AppRoute.ALL_EBOOKS:
        return <AllProducts onNavigate={navigateTo} />;
      case AppRoute.WHO_WE_ARE:
        return <WhoWeAre />;
      case AppRoute.SUCCESS:
        return <Success />;
      case AppRoute.LOGIN:
        return <Login onLogin={handleLogin} />;
      case AppRoute.DASHBOARD:
        if (!isAuthenticated) {
          navigateTo(AppRoute.LOGIN);
          return <Login onLogin={handleLogin} />;
        }
        return <Dashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar 
        onNavigate={navigateTo} 
        currentRoute={currentRoute} 
        isAuthenticated={isAuthenticated} 
        onLogout={handleLogout}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />

      {/* Persistent Buy Now for Mobile Home */}
      {currentRoute === AppRoute.HOME && (
        <div className="md:hidden fixed bottom-6 left-4 right-4 z-40">
          <button 
            onClick={() => navigateTo(AppRoute.BEST_EBOOK)}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl shadow-2xl shadow-emerald-500/40 transform active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <span className="uppercase text-xs tracking-widest">Buy Best Product</span>
            <span className="font-black text-lg">$29</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
