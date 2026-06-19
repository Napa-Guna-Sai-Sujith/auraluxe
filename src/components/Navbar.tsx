import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  ShieldCheck, 
  Sparkles, 
  Moon, 
  Sun, 
  Truck, 
  ChevronDown,
  LayoutGrid
} from 'lucide-react';
import { Currency, Product } from '../types';

export const Navbar: React.FC = () => {
  const { 
    view, 
    setView, 
    cart, 
    wishlist, 
    searchQuery, 
    setSearchQuery, 
    currency, 
    setCurrency, 
    darkMode, 
    toggleDarkMode, 
    products, 
    selectProduct,
    formatPrice 
  } = useShop();

  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search suggestions or currency menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSuggestionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartValue = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const currencies: { code: Currency; symbol: string; name: string }[] = [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  ];

  // Filter autocomplete suggestions
  const suggestions = searchQuery.trim() === ''
    ? []
    : products.filter(
        (p) => 
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuggestionsOpen(false);
    if (view !== 'shop') {
      setView('shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 dark:bg-indigo-950 text-slate-200 dark:text-indigo-200 text-xs py-2 px-4 font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>EXECUTIVE PRIVILEGE: Free Insured Priority Shipping On All Orders Above {formatPrice(5000)}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setView('order-tracking')}
              className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer underline underline-offset-2"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Track Active Orders</span>
            </button>
            <span className="opacity-30">|</span>
            <button
              onClick={() => setView('start')}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer font-bold"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Welcome Splash Screen</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => setView('start')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-amber-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
              <span>AuraLuxe</span>
              <span className="text-xs font-black px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                VIP
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800">
          <button
            onClick={() => setView('shop')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              view === 'shop' 
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-amber-400 shadow-sm' 
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Store Catalog
          </button>
          <button
            onClick={() => setView('categories')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              view === 'categories' 
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-amber-400 shadow-sm' 
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Categories</span>
          </button>
          <button
            onClick={() => setView('admin')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              view === 'admin' 
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black shadow-md' 
                : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-amber-400'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Executive Dashboard</span>
          </button>
        </nav>

        {/* Dynamic Search Box with Autocomplete */}
        <div className="flex-1 max-w-md hidden md:block relative" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search spatial tech, Swiss skeleton watches, apparel..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSuggestionsOpen(true);
              }}
              onFocus={() => setIsSuggestionsOpen(true)}
              className="w-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white pl-10 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 transition-all shadow-inner"
            />
          </form>

          {/* Autocomplete Dropdown */}
          {isSuggestionsOpen && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-50 animate-slide-up">
              <div className="p-2 bg-slate-50 dark:bg-slate-800/60 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-3 border-b border-slate-100 dark:border-slate-800">
                Products & Quick View
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {suggestions.map((item: Product) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      selectProduct(item);
                      setIsSuggestionsOpen(false);
                    }}
                    className="p-3 hover:bg-indigo-50 dark:hover:bg-slate-800 flex items-center gap-3 cursor-pointer transition-colors"
                  >
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{item.category} • {item.brand}</p>
                    </div>
                    <span className="font-black text-sm text-amber-500 shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Tools & Badges */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-black bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all cursor-pointer"
            >
              <span>{currency}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {isCurrencyOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden z-50 py-1">
                {currencies.map((curr) => (
                  <button
                    key={curr.code}
                    onClick={() => {
                      setCurrency(curr.code);
                      setIsCurrencyOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-bold flex items-center justify-between cursor-pointer hover:bg-indigo-50 dark:hover:bg-slate-800 ${
                      currency === curr.code ? 'text-indigo-600 dark:text-amber-400 bg-slate-50 dark:bg-slate-800/50' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{curr.name}</span>
                    <span className="font-mono text-sm opacity-70">{curr.symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode switcher */}
          <button
            onClick={toggleDarkMode}
            title="Toggle Theme"
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="w-5 h-5 animate-spin-slow" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={() => setView('wishlist')}
            title="Your Saved Collection"
            className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-500 transition-all cursor-pointer"
          >
            <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white font-mono text-[10px] font-black flex items-center justify-center border-2 border-white dark:border-slate-950 animate-scale-in">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={() => setView('cart')}
            className="relative px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 transition-all shadow-lg shadow-indigo-500/25 cursor-pointer hover:scale-105"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] flex items-center justify-center animate-bounce">
                  {totalCartItems}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-black">
              {totalCartValue > 0 ? formatPrice(totalCartValue) : 'Cart'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
