import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { 
  SlidersHorizontal, 
  Search, 
  RefreshCw, 
  Check, 
  Flame, 
  Star,
  X
} from 'lucide-react';

export const ShopView: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    selectCategory,
    searchQuery,
    setSearchQuery,
    priceFilter,
    setPriceFilter,
    brandFilter,
    setBrandFilter,
    ratingFilter,
    setRatingFilter,
    sortBy,
    setSortBy,
    formatPrice
  } = useShop();

  // Extract unique brands
  const allBrands = Array.from(new Set(products.map((p) => p.brand)));

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCat = selectedCategory ? p.category === selectedCategory : true;
    const matchesPrice = p.price <= priceFilter;
    const matchesBrand = brandFilter ? p.brand === brandFilter : true;
    const matchesRating = p.rating >= ratingFilter;

    return matchesSearch && matchesCat && matchesPrice && matchesBrand && matchesRating;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return b.salesCount - a.salesCount; // 'featured'
  });

  const handleResetFilters = () => {
    selectCategory(null);
    setSearchQuery('');
    setPriceFilter(250000);
    setBrandFilter(null);
    setRatingFilter(0);
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Top Main Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
            <Flame className="w-4 h-4 fill-indigo-600 dark:fill-amber-400" />
            <span>Complete Premium Catalog</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Explore All Masterpieces
          </h1>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-bold text-slate-500 pl-2">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-xs px-3 py-2 rounded-xl border border-transparent focus:outline-none focus:border-indigo-500 cursor-pointer transition-colors"
          >
            <option value="featured">Best Sellers & Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Flawless Customer Ratings</option>
            <option value="newest">Newest Prototype Releases</option>
          </select>
        </div>
      </div>

      {/* Main Container: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* FILTERS SIDEBAR */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-8 sticky top-28">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
                <span>Executive Filters</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Departments */}
            <div>
              <span className="font-black text-xs uppercase tracking-wider text-slate-400 block mb-3">
                Department
              </span>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-2">
                <button
                  onClick={() => selectCategory(null)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    selectedCategory === null
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="font-mono opacity-80">{products.length}</span>
                </button>

                {categories.map((cat) => {
                  const catCount = products.filter((p) => p.category === cat.slug).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => selectCategory(cat.slug)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                        selectedCategory === cat.slug
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="font-mono opacity-80">{catCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-black text-xs uppercase tracking-wider text-slate-400">
                  Max Price Ceiling
                </span>
                <span className="font-black text-sm text-indigo-600 dark:text-amber-400 font-mono">
                  {formatPrice(priceFilter)}
                </span>
              </div>
              <input 
                type="range"
                min={1000}
                max={250000}
                step={2500}
                value={priceFilter}
                onChange={(e) => setPriceFilter(Number(e.target.value))}
                className="w-full accent-indigo-600 dark:accent-amber-400 cursor-pointer h-2 bg-slate-200 dark:bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>{formatPrice(1000)}</span>
                <span>{formatPrice(250000)}</span>
              </div>
            </div>

            {/* Brand Checkbox Selector */}
            <div>
              <span className="font-black text-xs uppercase tracking-wider text-slate-400 block mb-3">
                Manufacturer / Brand
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-2">
                <button
                  onClick={() => setBrandFilter(null)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    brandFilter === null
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Any Brand
                </button>

                {allBrands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBrandFilter(b === brandFilter ? null : b)}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                      brandFilter === b
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{b}</span>
                    {brandFilter === b && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Rating */}
            <div>
              <span className="font-black text-xs uppercase tracking-wider text-slate-400 block mb-3">
                Minimum Customer Rating
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[0, 4.5, 4.8].map((rt) => (
                  <button
                    key={rt}
                    onClick={() => setRatingFilter(rt)}
                    className={`py-2 px-2 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all cursor-pointer ${
                      ratingFilter === rt
                        ? 'bg-amber-400 text-slate-950 shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${ratingFilter === rt ? 'fill-slate-950' : 'text-amber-500 fill-amber-500'}`} />
                    <span>{rt === 0 ? 'All' : `${rt}+`}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCTS GRID AREA */}
        <div className="lg:col-span-3">
          {/* Active Filter Pill Summary */}
          {(selectedCategory || searchQuery || brandFilter || ratingFilter > 0 || priceFilter < 250000) && (
            <div className="flex flex-wrap items-center gap-2 mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-extrabold text-slate-400">Active Tags:</span>
              
              {selectedCategory && (
                <span className="px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
                  <span>Category: {selectedCategory}</span>
                  <button onClick={() => selectCategory(null)} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                </span>
              )}

              {searchQuery && (
                <span className="px-3 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 flex items-center gap-1.5">
                  <span>Query: "{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                </span>
              )}

              {brandFilter && (
                <span className="px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
                  <span>Brand: {brandFilter}</span>
                  <button onClick={() => setBrandFilter(null)} className="hover:opacity-70"><X className="w-3 h-3" /></button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs font-black text-rose-500 hover:text-rose-600 ml-auto cursor-pointer"
              >
                Clear All Tags
              </button>
            </div>
          )}

          {/* Grid matching products */}
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            /* Empty state when filters match nothing */
            <div className="p-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-6">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                No Masterpieces Found
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mb-8 leading-relaxed font-normal">
                No inventory perfectly satisfies your combination of active filters. Try expanding your search terms or broadening the price ceiling.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm transition-all shadow-xl shadow-indigo-600/25 cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
