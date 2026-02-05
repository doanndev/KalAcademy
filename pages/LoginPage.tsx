
import React, { useState } from 'react';
import { PageType } from '../types';

interface LoginPageProps {
  onNavigate: (page: PageType) => void;
  onLogin: (user: { name: string; email: string }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('alex@kalacademy.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ name: 'Alex Rivera', email });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-blue-600/10 blur-[80px] rounded-full"></div>
      </div>

      <div className="w-full max-w-md">
        <div 
          className="flex items-center gap-2 justify-center mb-12 cursor-pointer" 
          onClick={() => onNavigate(PageType.LANDING)}
        >
          <div className="bg-primary p-2 rounded-lg text-white">
            <span className="material-symbols-outlined text-3xl">terminal</span>
          </div>
          <span className="text-3xl font-black tracking-tight">Kal Academy</span>
        </div>

        <div className="bg-surface border border-slate-800 p-10 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black mb-2">Welcome Back</h2>
            <p className="text-slate-500 text-sm">Pick up where you left off and keep coding.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 pl-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-background-dark border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-200"
                placeholder="name@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 pl-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-background-dark border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-200"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-slate-800 bg-background-dark text-primary focus:ring-offset-background-dark" />
                <span className="text-slate-500 group-hover:text-slate-300">Remember me</span>
              </label>
              <a href="#" className="text-primary font-bold hover:underline">Forgot Password?</a>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-black rounded-xl shadow-xl shadow-primary/20 transition-all transform active:scale-[0.98]"
            >
              Sign In
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm mb-4">Or continue with</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all">
                <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
                <span className="text-xs font-bold text-slate-300">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined text-lg text-slate-300">hub</span>
                <span className="text-xs font-bold text-slate-300">GitHub</span>
              </button>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Don't have an account? <button onClick={() => onNavigate(PageType.LOGIN)} className="text-primary font-bold hover:underline">Create an account</button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
