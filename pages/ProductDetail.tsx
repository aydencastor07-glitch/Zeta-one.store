
import React from 'react';
import { PRIMARY_EBOOK, REVIEWS } from '../constants';

interface ProductDetailProps {
  onBuy: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onBuy }) => {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Visual and Direct Buy */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group w-full mb-8">
            <div className="absolute inset-0 bg-emerald-500/10 blur-[80px] rounded-full"></div>
            <div className="relative rounded-[2rem] overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 mx-auto max-w-[400px]">
               <img src={PRIMARY_EBOOK.coverImage} alt={PRIMARY_EBOOK.title} className="w-full h-auto" />
               <div className="absolute top-6 right-6 bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl">
                 Best Seller
               </div>
            </div>
          </div>
          
          {/* Price and Buy Button directly under the book as requested */}
          <div className="w-full max-w-[400px] text-center space-y-6">
            <div className="flex flex-col items-center">
              <span className="text-emerald-500 font-black text-6xl mb-2 tracking-tighter">${PRIMARY_EBOOK.price}</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">One-Time Payment • Lifetime Access</span>
            </div>
            
            <button 
              onClick={onBuy}
              className="w-full bg-white text-slate-950 hover:bg-emerald-50 hover:text-emerald-700 font-black py-6 rounded-2xl text-2xl transition-all shadow-xl shadow-white/5 active:scale-95 flex items-center justify-center group"
            >
              Buy This Ebook
              <svg className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 flex flex-col items-center">
                <span className="text-emerald-500 text-lg">✓</span>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Instant PDF</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 flex flex-col items-center">
                <span className="text-emerald-500 text-lg">✓</span>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Secure Pay</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 flex flex-col items-center">
                <span className="text-emerald-500 text-lg">✓</span>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Information and Reviews */}
        <div className="lg:col-span-7 space-y-12">
          <section>
            <div className="mb-8">
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tighter">{PRIMARY_EBOOK.title}</h1>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-yellow-500 text-xl">★</span>)}
                </div>
                <div className="h-4 w-px bg-slate-800"></div>
                <span className="text-white font-black">{PRIMARY_EBOOK.rating} / 5.0</span>
                <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">({PRIMARY_EBOOK.reviewCount} Reviews)</span>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-black text-emerald-500 uppercase tracking-[0.3em] mb-4">Detailed Description</h2>
                <p className="text-slate-400 text-xl leading-relaxed font-medium">
                  {PRIMARY_EBOOK.description}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PRIMARY_EBOOK.features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3 bg-slate-900/30 p-5 rounded-2xl border border-white/5">
                    <div className="mt-1 w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-emerald-500 text-xs">✓</span>
                    </div>
                    <span className="text-slate-300 text-sm font-bold">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Customer Reviews Section */}
          <section className="pt-12 border-t border-white/5">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-black text-white mb-2">Student Results</h2>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Join 700+ Success Stories</p>
              </div>
              <button className="text-emerald-500 text-sm font-black uppercase tracking-widest hover:underline decoration-2 underline-offset-4">View All</button>
            </div>
            
            <div className="space-y-6">
              {REVIEWS.slice(0, 10).map((review) => (
                <div key={review.id} className="bg-slate-900/30 border border-white/5 p-8 rounded-[2rem] hover:bg-slate-900/50 transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-slate-500 text-xl">
                        {review.author[0]}
                      </div>
                      <div>
                        <div className="font-black text-white text-lg">{review.author}</div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{review.date}</div>
                      </div>
                    </div>
                    {review.earningsMention && (
                      <div className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-4 py-2 rounded-xl border border-emerald-500/20 uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/5">
                        {review.earningsMention}
                      </div>
                    )}
                  </div>
                  <div className="flex text-yellow-500 text-xs mb-4 space-x-1">
                    {Array.from({ length: review.rating }).map((_, i) => <span key={i}>★</span>)}
                  </div>
                  <p className="text-slate-300 italic font-medium text-lg leading-relaxed">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
