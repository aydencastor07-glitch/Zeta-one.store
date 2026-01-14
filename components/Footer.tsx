
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold">Z</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">ZETA<span className="text-blue-500">.</span></span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Empowering the next generation of digital entrepreneurs. Our strategies have generated over $1M+ for our team and thousands for our students.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Available 24/7</li>
              <li>Contact Support</li>
              <li>FAQ</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Get weekly monetization tips straight to your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-slate-900 border border-slate-800 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg text-sm font-semibold hover:bg-blue-500">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Zeta. All rights reserved. Professional Entrepreneurship Education.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
