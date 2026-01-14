
import React from 'react';

const WhoWeAre: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-black text-white mb-8">We are <span className="text-blue-500">Zeta</span>.</h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-12">
          Zeta is more than just an ebook store. We are a collective of professional creators, entrepreneurs, and system architects who have mastered the digital landscape.
        </p>

        <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-blue-500 pl-4">The Million Dollar Standard</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Every member of the Zeta founding team has crossed the 7-figure revenue mark in their respective niches. We don't teach theory; we teach the exact processes that built our empires. Our collective revenue has exceeded $1,000,000 in just the last 18 months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-blue-500 pl-4">Qualified to Lead</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Why listen to us? Because we've failed more times than most people have even tried. We've spent years optimizing hooks, understanding the psychology of the TikTok algorithm, and building monetization funnels that work while we sleep.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <div className="text-4xl font-black text-blue-500 mb-2">1M+</div>
              <div className="text-slate-300 font-bold uppercase tracking-widest text-sm">Revenue Generated</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <div className="text-4xl font-black text-blue-500 mb-2">700+</div>
              <div className="text-slate-300 font-bold uppercase tracking-widest text-sm">Success Stories</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <div className="text-4xl font-black text-blue-500 mb-2">24/7</div>
              <div className="text-slate-300 font-bold uppercase tracking-widest text-sm">Support Availability</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <div className="text-4xl font-black text-blue-500 mb-2">100%</div>
              <div className="text-slate-300 font-bold uppercase tracking-widest text-sm">Professional Quality</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
