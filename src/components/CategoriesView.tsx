import React from 'react';
import { useShop } from '../context/ShopContext';
import { LayoutGrid, ArrowRight, ShoppingBag } from 'lucide-react';

export const CategoriesView: React.FC = () => {
  const { categories, products, selectCategory, setView } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Top Heading */}
      <div className="max-w-3xl mb-12">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
          <LayoutGrid className="w-4 h-4" />
          <span>Curated Ecosystem</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
          All Store Departments
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed font-normal">
          Every item in AuraLuxe is meticulously classified into world-class collections engineered for immersive experiences, executive performance, and unmatched architectural precision.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => {
          const matchingCount = products.filter((p) => p.category === cat.slug).length;

          return (
            <div
              key={cat.id}
              onClick={() => {
                selectCategory(cat.slug);
                setView('shop');
              }}
              className="group relative h-96 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/15 transition-all duration-500 cursor-pointer flex flex-col justify-end p-8 bg-slate-900 hover:-translate-y-2"
            >
              {/* Background image */}
              <div className="absolute inset-0 bg-slate-950">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
              </div>

              {/* Badges and text */}
              <div className="relative z-10 flex flex-col justify-between h-full pointer-events-none">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600 dark:bg-amber-400 text-white dark:text-slate-950 flex items-center justify-center font-black shadow-xl group-hover:scale-110 transition-transform">
                    <ShoppingBag className="w-7 h-7" />
                  </div>

                  <span className="px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white font-mono text-xs font-black border border-slate-800">
                    {matchingCount} Items Live
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl font-black text-white mb-3 group-hover:text-indigo-300 dark:group-hover:text-amber-400 transition-colors">
                    {cat.name}
                  </h3>
                  
                  <p className="text-slate-300 text-sm line-clamp-3 mb-6 leading-relaxed font-normal">
                    {cat.description}
                  </p>

                  <div className="inline-flex items-center gap-2 text-xs font-black text-white bg-white/10 dark:bg-slate-950/80 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 dark:border-slate-800 group-hover:bg-indigo-600 dark:group-hover:bg-amber-400 group-hover:text-white dark:group-hover:text-slate-950 transition-all pointer-events-auto">
                    <span>Explore Inventory</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
