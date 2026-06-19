import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, ShieldCheck, Award, Truck, RefreshCw, Headphones, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setView, categories } = useShop();

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900 pt-16 pb-12 selection:bg-indigo-500 selection:text-white">
      {/* Top Reassurance Badges */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8 px-6 rounded-3xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-white mb-0.5">Complimentary Shipping</h4>
              <p className="text-slate-400">Insured global transport on VIP orders</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-white mb-0.5">Swiss Vault Encrypted</h4>
              <p className="text-slate-400">Military-grade transaction protection</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-white mb-0.5">Flawless Returns</h4>
              <p className="text-slate-400">30-day VIP Executive concierge guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-white mb-0.5">24/7 Executive Concierge</h4>
              <p className="text-slate-400">Instant dedicated technical support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Links */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        {/* Brand Col */}
        <div className="lg:col-span-2">
          <div 
            onClick={() => setView('start')} 
            className="flex items-center gap-3 mb-6 cursor-pointer inline-flex"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-amber-400 p-0.5 shadow-lg">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <span className="text-2xl font-black text-white tracking-tight">AuraLuxe</span>
          </div>
          
          <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed font-normal">
            Setting the undisputed standard in high-end spatial computing, master horlogerie, and cutting-edge designer aesthetics. Fulfilling uncompromising excellence since 2026.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Top Executive Store Winner • Global E-Commerce Architecture</span>
          </div>
        </div>

        {/* Categories Col */}
        <div>
          <h4 className="text-sm font-black text-white uppercase tracking-wider mb-6">Departments</h4>
          <ul className="space-y-3">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => {
                    setView('shop');
                  }}
                  className="hover:text-indigo-400 transition-colors cursor-pointer text-sm font-medium"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Portal Col */}
        <div>
          <h4 className="text-sm font-black text-white uppercase tracking-wider mb-6">Executive Portals</h4>
          <ul className="space-y-3 font-medium text-sm">
            <li>
              <button 
                onClick={() => setView('admin')} 
                className="hover:text-amber-400 text-indigo-400 font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Admin Dashboard</span>
                <span className="bg-amber-400 text-slate-950 px-1.5 py-0.2 text-[10px] rounded font-black ml-1">PRO</span>
              </button>
            </li>
            <li>
              <button onClick={() => setView('shop')} className="hover:text-white transition-colors cursor-pointer">
                Full Inventory Shop
              </button>
            </li>
            <li>
              <button onClick={() => setView('order-tracking')} className="hover:text-white transition-colors cursor-pointer">
                Live Order Tracker
              </button>
            </li>
            <li>
              <button onClick={() => setView('wishlist')} className="hover:text-white transition-colors cursor-pointer">
                Personal Wishlist
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter Col */}
        <div>
          <h4 className="text-sm font-black text-white uppercase tracking-wider mb-6">Private Dispatch</h4>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed font-normal">
            Subscribe to our confidential weekly encrypted digest for early access to limited prototype drops and custom coupon codes.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to AuraLuxe Confidential Dispatch!'); }} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                placeholder="executive@domain.com"
                required
                className="w-full bg-slate-900 border border-slate-800 text-white px-4 py-3 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold rounded-lg transition-all flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-600">Strictly no third-party solicitation. Unsubscribe at any time.</p>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600">
        <p>© 2026 AuraLuxe All Rights Reserved. Built with React 19, Vite & Tailwind CSS v4.</p>
        <div className="flex items-center gap-6">
          <span className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-400 transition-colors cursor-pointer">Security Protocol</span>
        </div>
      </div>
    </footer>
  );
};
