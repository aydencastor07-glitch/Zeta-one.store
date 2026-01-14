
import React from 'react';
import { PRIMARY_EBOOK } from '../constants';
import { AppRoute } from '../types';

interface AllProductsProps {
  onNavigate: (route: AppRoute) => void;
}

const AllProducts: React.FC<AllProductsProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Description Section */}
      <section className="text-center mb-20 max-w-4xl mx-auto">
        <div className="inline-block bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-emerald-500/20 mb-6">
          The Zeta Vault
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none">
          Proven Systems for <span className="gradient-text italic">Wealth</span>.
        </h1>
        <p className="text-xl text-slate-400 font-medium leading-relaxed">
          Every resource in our vault is destined for one thing: <span className="text-white">To earn money.</span> Our products are verified and validated by professionals—people who already earn significant money today. These systems are built to help you <span className="text-white">grow your audience</span> and <span className="text-emerald-400 underline decoration-2 underline-offset-4">earn money without showing your face.</span>
        </p>
      </section>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Single Product Card */}
        <div 
          className="group bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-6 hover:border-emerald-500/30 transition-all duration-500 cursor-pointer shadow-2xl flex flex-col h-full"
          onClick={() => onNavigate(AppRoute.BEST_EBOOK)}
        >
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-xl shadow-black/50">
            <img 
              src={PRIMARY_EBOOK.coverImage} 
              alt={PRIMARY_EBOOK.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white text-xs font-black uppercase tracking-widest">View Detailed Strategy</span>
            </div>
            <div className="absolute top-4 left-4 bg-emerald-600 text-white text-[8px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-lg">
              Verified & Validated
            </div>
          </div>
          
          <div className="flex-grow">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors">{PRIMARY_EBOOK.title}</h3>
              <span className="text-emerald-500 font-black text-xl">${PRIMARY_EBOOK.price}</span>
            </div>
            <p className="text-slate-500 text-sm font-medium mb-6 line-clamp-3">
              {PRIMARY_EBOOK.description}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/5">
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-500 text-[10px]">
                {[1,2,3,4,5].map(i => <span key={i}>★</span>)}
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{PRIMARY_EBOOK.reviewCount}+ Success Stories</span>
            </div>
            <button className="w-full bg-slate-950 border border-slate-800 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/5 text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
              Unlock Strategy
            </button>
          </div>
        </div>

        {/* Coming Soon Placeholder */}
        <div className="bg-slate-950 border border-dashed border-slate-800 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center opacity-50 grayscale hover:grayscale-0 transition-all group">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-white/5">
            <span className="text-slate-600 text-2xl group-hover:scale-125 transition-transform">🔒</span>
          </div>
          <h3 className="text-lg font-black text-slate-400 mb-2 uppercase tracking-widest">Next Professional System</h3>
          <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Undergoing validation by our million-dollar team</p>
        </div>
      </div>

      {/* Trust Footer */}
      <div className="mt-24 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-emerald-500 text-2xl mb-2">🛡️</div>
          <div className="text-white font-black text-xs uppercase tracking-widest mb-1">Professional Grade</div>
          <p className="text-slate-500 text-[10px] font-medium px-8">Every product is tested by our million-dollar team before release.</p>
        </div>
        <div>
          <div className="text-emerald-500 text-2xl mb-2">📈</div>
          <div className="text-white font-black text-xs uppercase tracking-widest mb-1">Growth Focused</div>
          <p className="text-slate-500 text-[10px] font-medium px-8">Systems designed specifically for faceless audience scaling.</p>
        </div>
        <div>
          <div className="text-emerald-500 text-2xl mb-2">💰</div>
          <div className="text-white font-black text-xs uppercase tracking-widest mb-1">Monetization Ready</div>
          <p className="text-slate-500 text-[10px] font-medium px-8">Direct paths to revenue from zero followers to viral growth.</p>
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
