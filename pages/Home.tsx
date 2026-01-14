
import React from 'react';
import { PRIMARY_EBOOK } from '../constants';
import { AppRoute } from '../types';

interface HomeProps {
  onNavigate: (route: AppRoute) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Global Monetization Active</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
          Earn from <span className="gradient-text italic">Anywhere</span>. <br />
          Grow <span className="underline decoration-emerald-500 decoration-4 underline-offset-8">Everywhere</span>.
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium mb-12">
          We've helped 700+ creators generate over $1,000,000 in revenue. Whether you are in Europe, America, or Nigeria—we show you how to monetize TikTok correctly.
        </p>
      </section>

      {/* Featured Ebook Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/50 border border-white/5 rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            {/* Ebook Visual - Professional and Compact */}
            <div 
              className="cursor-pointer transition-transform duration-500 hover:scale-105"
              onClick={() => onNavigate(AppRoute.BEST_EBOOK)}
            >
              <div className="relative aspect-[3/4] max-w-[280px] mx-auto rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800">
                <img src={PRIMARY_EBOOK.coverImage} alt={PRIMARY_EBOOK.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                   <div className="text-white font-black text-xl uppercase tracking-tighter">THE BLUEPRINT</div>
                </div>
              </div>
              
              {/* Rating Under Book */}
              <div className="mt-6 flex flex-col items-center">
                <div className="flex text-yellow-500 space-x-1 mb-1">
                  {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-lg">★</span>)}
                </div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Trusted by 742+ Creators</div>
              </div>
            </div>

            {/* Price and Details */}
            <div className="space-y-6 text-center md:text-left">
              <div>
                <h2 className="text-3xl font-black text-white mb-2">{PRIMARY_EBOOK.title}</h2>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  The ultimate system to go from $0 to $2,000/month. Includes global monetization secrets for restricted regions.
                </p>
              </div>

              {/* Price Display - Under Ebook Logic but in the info block */}
              <div className="py-6 border-y border-white/5">
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">One-Time Payment</div>
                <div className="text-5xl font-black text-white">${PRIMARY_EBOOK.price}</div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => onNavigate(AppRoute.BEST_EBOOK)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-5 rounded-2xl text-lg shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center space-x-3 group"
                >
                  <span>Buy This Ebook</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center">Instant PDF Access + 24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility Stats */}
      <section className="max-w-7xl mx-auto px-4 mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: "Revenue Generated", value: "$1,000,000+" },
          { label: "Happy Students", value: "700+" },
          { label: "Success Rate", value: "94%" },
          { label: "Support", value: "24/7" }
        ].map((stat, i) => (
          <div key={i} className="text-center p-8 bg-slate-900/30 rounded-[2rem] border border-white/5">
            <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
