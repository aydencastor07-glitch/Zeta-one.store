
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay for a professional feel
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="w-full max-w-md">
        <div className="bg-slate-900/50 border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl backdrop-blur-sm">
          <div className="text-center mb-10">
            <div className="inline-block bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-emerald-500/20 mb-6">
              Creator Access
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter mb-2">
              {isNewUser ? 'Initialize Account' : 'Welcome Back'}
            </h1>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              {isNewUser ? 'Create your professional credentials' : 'Enter your empire dashboard'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">
                Professional Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700 font-medium"
                placeholder="name@creator.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Secure Password
                </label>
                {!isNewUser && (
                  <button type="button" className="text-[10px] font-black text-emerald-500/70 hover:text-emerald-500 uppercase tracking-widest transition-colors">
                    Forgot?
                  </button>
                )}
              </div>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-700 font-medium"
                placeholder="••••••••"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-white text-slate-950 font-black py-4 rounded-2xl text-xs uppercase tracking-[0.2em] hover:bg-emerald-50 transition-all shadow-xl shadow-white/5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>{isNewUser ? 'Create Account' : 'Unlock Dashboard'}</span>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <button
              onClick={() => setIsNewUser(!isNewUser)}
              className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
            >
              {isNewUser ? 'Already have a system? Log In' : 'New creator? Create a password'}
            </button>
          </div>
        </div>

        <p className="text-center mt-8 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
          Secured by Zeta Protocol © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default Login;
