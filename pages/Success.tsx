
import React, { useState, useEffect } from 'react';

const Success: React.FC = () => {
  const [purchaseNumber, setPurchaseNumber] = useState(0);

  useEffect(() => {
    // Randomly choose 100 or 650 as requested in prompt, or a realistic number based on them
    const numbers = [100, 650, 420, 88];
    setPurchaseNumber(numbers[Math.floor(Math.random() * numbers.length)]);
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 text-center">
      <div className="bg-slate-900 border border-slate-800 p-12 md:p-24 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-green-500"></div>
        
        <div className="mb-10">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Congratulations!</h1>
          <div className="bg-blue-600/20 border border-blue-500/30 text-blue-400 inline-block px-6 py-2 rounded-full font-bold text-lg mb-8">
            You are the <span className="text-white">#{purchaseNumber}th person</span> to buy an ebook today!
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">You have unlocked an exclusive VIP offer.</h2>
          <p className="text-slate-400 mb-10 leading-relaxed">
            As a top-tier purchaser today, we want to grant you lifetime access to our secret masterclass recordings (valued at $497). To claim this offer and your ebook download link, please register your account below.
          </p>

          <form className="space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">First Name</label>
                <input 
                  type="text" 
                  placeholder="John" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <button className="w-full bg-white text-slate-950 font-black py-4 rounded-xl text-lg hover:bg-slate-100 transition-all shadow-xl shadow-white/5">
              Claim Offer & Download Ebook
            </button>
          </form>

          <p className="mt-8 text-slate-500 text-sm italic">
            "This offer will expire if you close this page. Don't miss out on your bonus masterclass."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Success;
