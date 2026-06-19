import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Sparkles, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Award, 
  Star,
  Eye,
  ShoppingCart
} from 'lucide-react';

export const LoadingStartPage: React.FC = () => {
  const { 
    categories, 
    products, 
    selectCategory, 
    selectProduct, 
    addToCart, 
    setView, 
    formatPrice,
    adminLiveVisitors 
  } = useShop();
  
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStepText, setLoadingStepText] = useState('Synchronizing High-End Digital Catalog...');
  const [isLoaded, setIsLoaded] = useState(false);

  // Loading sequence simulator
  useEffect(() => {
    const texts = [
      'Synchronizing High-End Digital Catalog...',
      'Calibrating Spatial Audio & Luxury Watch Inventory...',
      'Validating VIP Executive Club Discounts...',
      'Optimizing Ultra-Velocity Payment Gateways...',
      'Welcome to AuraLuxe Experience.'
    ];

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setIsLoaded(true), 600);
      }
      setLoadingProgress(progress);

      if (progress < 25) setLoadingStepText(texts[0]);
      else if (progress < 50) setLoadingStepText(texts[1]);
      else if (progress < 75) setLoadingStepText(texts[2]);
      else if (progress < 95) setLoadingStepText(texts[3]);
      else setLoadingStepText(texts[4]);
    }, 180);

    return () => clearInterval(interval);
  }, []);

  // Featured sample products for Start Page showcase
  const featuredSamples = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Absolute background ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* PHASE 1: LOADING SCREEN */}
      {!isLoaded ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 animate-fade-in">
          {/* Pulsing AuraLuxe Hexagon Logo */}
          <div className="relative mb-10">
            <div className="absolute inset-0 bg-indigo-500/30 blur-2xl rounded-full animate-ping" style={{ animationDuration: '3s' }} />
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-amber-400 p-1 shadow-2xl shadow-indigo-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center flex-col">
                <Sparkles className="w-12 h-12 text-amber-400 animate-float" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-200">
            AuraLuxe
          </h1>
          <p className="text-indigo-400 font-medium tracking-widest text-xs uppercase mb-12 text-center">
            The Pinnacle of Modern E-Commerce
          </p>

          {/* Elegant loading progress container */}
          <div className="w-full max-w-md bg-slate-900/80 p-6 rounded-3xl border border-slate-800 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between text-xs font-semibold mb-3 text-slate-400">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                {loadingStepText}
              </span>
              <span className="text-indigo-400 font-mono text-sm">{loadingProgress}%</span>
            </div>

            {/* Progress bar */}
            <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 rounded-full transition-all duration-200 shadow-lg"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
          </div>

          {/* Quick Skip button if impatient */}
          <button
            onClick={() => setIsLoaded(true)}
            className="mt-8 text-xs text-slate-500 hover:text-slate-300 transition-colors underline underline-offset-4 cursor-pointer"
          >
            Skip Initialization Sequence
          </button>
        </div>
      ) : (
        /* PHASE 2: WELCOME START PAGE & CATEGORIES SHOWCASE */
        <div className="flex-1 flex flex-col z-10 min-h-screen">
          {/* Ultra Premium Top Bar */}
          <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-amber-400 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                  </div>
                </div>
                <div>
                  <span className="text-xl font-extrabold tracking-tight text-white">AuraLuxe</span>
                  <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase ml-2 px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-800/50 hidden sm:inline-block">
                    Executive Suite
                  </span>
                </div>
              </div>

              {/* Start Page Action Links */}
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={() => setView('admin')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-indigo-400 hover:bg-indigo-950 hover:text-indigo-300 border border-slate-800 hover:border-indigo-800 transition-all duration-300 shadow-md cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Admin Dashboard</span>
                </button>
                
                <button
                  onClick={() => setView('shop')}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white transition-all duration-300 shadow-lg shadow-indigo-500/25 cursor-pointer hover:scale-105"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Enter Store</span>
                </button>
              </div>
            </div>
          </header>

          {/* Celebration Live Banner */}
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 text-slate-950 font-black text-xs sm:text-sm py-2 px-4 text-center shadow-lg overflow-hidden flex items-center justify-center gap-3">
            <Zap className="w-4 h-4 animate-bounce shrink-0" />
            <span>GRAND OPENING INR CELEBRATION: USE CODE <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded-md font-mono underline ml-1">START50</span> FOR 50% OFF YOUR FIRST RUPEE ORDER!</span>
            <Zap className="w-4 h-4 animate-bounce shrink-0" />
          </div>

          {/* Main Hero Section */}
          <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-300 text-xs font-semibold mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Simulated Live Traffic: {adminLiveVisitors} VIP shoppers active now</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-center tracking-tight max-w-5xl mb-6 leading-none">
              Immersive Luxury & <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-amber-400">
                Flawless Engineering.
              </span>
            </h1>

            <p className="text-slate-400 text-base sm:text-xl text-center max-w-3xl mb-12 font-normal leading-relaxed">
              Explore our exquisitely curated collection of high-performance spatial devices, Swiss automatic chronographs, and sustainable designer streetwear.
            </p>

            {/* Main Action Triggers */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-20 w-full max-w-md">
              <button
                onClick={() => setView('shop')}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Shop Catalog</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setView('categories')}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-extrabold text-base border border-slate-800 transition-all cursor-pointer"
              >
                <span>All Categories ({categories.length})</span>
              </button>
            </div>

            {/* SECTION: CATEGORIES AFTER CLICKING (Fulfilling User Prompt Requirement) */}
            <div className="w-full mb-24">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
                    <Award className="w-4 h-4" />
                    <span>Curated Departments</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Choose a Category to Explore
                  </h2>
                </div>
                <button
                  onClick={() => setView('categories')}
                  className="text-indigo-400 hover:text-indigo-300 text-sm font-bold flex items-center gap-1 group cursor-pointer"
                >
                  <span>See All</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Spectacular Category Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => {
                      selectCategory(cat.slug);
                      setView('shop');
                    }}
                    className="group relative h-72 rounded-3xl overflow-hidden border border-slate-800/80 hover:border-indigo-500/60 shadow-xl transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1.5 flex flex-col justify-end p-6 bg-slate-900"
                  >
                    {/* Background image with spectacular gradient overlay */}
                    <div className="absolute inset-0">
                      <img 
                        src={cat.image} 
                        alt={cat.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-75"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                    </div>

                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600/90 text-white flex items-center justify-center mb-4 shadow-lg group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors duration-300">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      
                      <h3 className="text-2xl font-black text-white mb-2 group-hover:text-indigo-300 transition-colors">
                        {cat.name}
                      </h3>
                      
                      <p className="text-slate-300 text-xs line-clamp-2 mb-4 leading-relaxed font-normal">
                        {cat.description}
                      </p>

                      <div className="flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-amber-400 transition-colors">
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION: SAMPLE PRODUCTS WITH RANDOM PRICES AS REQUESTED */}
            <div className="w-full mb-20">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Featured Sample Products</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Example Items With Realistic Prices
                  </h2>
                </div>
                
                <button
                  onClick={() => setView('shop')}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Browse Full Store ({products.length} Items)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Sample Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredSamples.map((product) => (
                  <div
                    key={product.id}
                    className="bg-slate-900/90 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
                  >
                    {/* Image Box */}
                    <div className="relative h-60 overflow-hidden bg-slate-950">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                      />
                      
                      {/* Brand tag */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] font-extrabold tracking-wider text-slate-300 border border-slate-800">
                        {product.brand}
                      </div>

                      {/* Stock status */}
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 backdrop-blur-md">
                        {product.inStock ? `${product.stockQuantity} in Stock` : 'Sold Out'}
                      </div>
                    </div>

                    {/* Info text */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                          <span className="capitalize">{product.category}</span>
                          <span className="flex items-center gap-1 font-bold text-amber-400">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            {product.rating} ({product.reviewsCount})
                          </span>
                        </div>
                        <h3 
                          onClick={() => selectProduct(product)}
                          className="font-extrabold text-base text-white group-hover:text-indigo-300 transition-colors line-clamp-1 mb-1 cursor-pointer"
                        >
                          {product.name}
                        </h3>
                        <p className="text-slate-400 text-xs line-clamp-2 mb-4 font-normal">
                          {product.description}
                        </p>
                      </div>

                      {/* Prices & Quick Cart */}
                      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                        <div>
                          <div className="text-lg font-black text-amber-400">
                            {formatPrice(product.price)}
                          </div>
                          {product.originalPrice && (
                            <div className="text-xs text-slate-500 line-through font-semibold">
                              {formatPrice(product.originalPrice)}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => selectProduct(product)}
                            title="View Details"
                            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          <button
                            onClick={() => addToCart(product)}
                            disabled={!product.inStock}
                            title="Add to Cart"
                            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold transition-all shadow-md shadow-indigo-600/30 cursor-pointer flex items-center gap-1.5 text-xs px-3"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            <span className="hidden sm:inline">Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Admin Callout Banner */}
            <div className="w-full bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-8 sm:p-12 rounded-3xl border border-indigo-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black shadow-xl shrink-0">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">
                    Executive Admin Dashboard Included
                  </h3>
                  <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                    Test our highly sophisticated administrative portal. Manage your product stock levels, see simulated live visitor statistics, adjust pricing instantly, or fulfill sample customer orders.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setView('admin')}
                className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm flex items-center gap-3 transition-all cursor-pointer hover:scale-105 shadow-xl shadow-amber-400/20 shrink-0"
              >
                <span>Launch Admin Suite</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </main>
          
          <footer className="border-t border-slate-900 py-8 px-6 text-center text-xs text-slate-500">
            <p>© 2026 AuraLuxe Executive Premium Store Platform. All digital systems encrypted and simulated.</p>
          </footer>
        </div>
      )}
    </div>
  );
};
