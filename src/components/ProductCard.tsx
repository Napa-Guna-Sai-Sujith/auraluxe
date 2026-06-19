import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, Star, ShoppingBag, Eye, Check, X, ShieldAlert } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    selectProduct, 
    formatPrice 
  } = useShop();

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.availableSizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<any>(product.availableColors?.[0]);
  const [addedAnim, setAddedAnim] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  // Discount percentage calculation
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, selectedSize, selectedColor);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  return (
    <>
      <div 
        onClick={() => selectProduct(product)}
        className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/60 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col overflow-hidden cursor-pointer hover:-translate-y-1.5 relative"
      >
        {/* Top Badges overlay */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between pointer-events-none">
          {/* Left badge */}
          <div className="flex flex-col gap-1.5">
            {product.isNew && (
              <span className="pointer-events-auto px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md">
                New Prototype
              </span>
            )}
            {discountPercent > 0 && (
              <span className="pointer-events-auto px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow-md flex items-center gap-1">
                <span>{discountPercent}% OFF</span>
              </span>
            )}
            {!product.inStock && (
              <span className="pointer-events-auto px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/90 text-white shadow-md flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" />
                <span>Sold Out</span>
              </span>
            )}
          </div>

          {/* Right Heart Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
            className="pointer-events-auto w-10 h-10 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:text-rose-500 border border-slate-200 dark:border-slate-800 shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500 animate-scale-in' : ''}`} />
          </button>
        </div>

        {/* Image Box */}
        <div className="relative h-72 w-full overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
          />

          {/* Quick view button floating on hover */}
          <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 pointer-events-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsQuickViewOpen(true);
              }}
              className="pointer-events-auto px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white font-extrabold text-xs shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
            >
              <Eye className="w-4 h-4 text-indigo-500" />
              <span>Quick Preview</span>
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Category & Brand info */}
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase text-[10px]">
                {product.brand}
              </span>
              <div className="flex items-center gap-1 font-bold text-amber-500 dark:text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400 dark:text-slate-500 font-normal">({product.reviewsCount})</span>
              </div>
            </div>

            {/* Product Title */}
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2 mb-2 leading-snug">
              {product.name}
            </h3>

            {/* Tagline or description snippet */}
            <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed font-normal">
              {product.tagline || product.description}
            </p>
          </div>

          {/* Footer Action area */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
            <div>
              <div className="text-xl font-black text-slate-900 dark:text-white flex items-baseline gap-2">
                <span>{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 transition-all duration-300 ${
                !product.inStock
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  : addedAnim
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-105'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 active:scale-95'
              }`}
            >
              {addedAnim ? (
                <>
                  <Check className="w-4 h-4 animate-scale-in" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* QUICK VIEW MODAL */}
      {isQuickViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-hidden grid grid-cols-1 md:grid-cols-2 relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsQuickViewOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-rose-500 hover:text-white transition-all cursor-pointer shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Gallery */}
            <div className="h-80 md:h-full min-h-[320px] bg-slate-100 dark:bg-slate-950 relative flex items-center justify-center overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" />
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-slate-950/80 text-white text-xs font-black backdrop-blur-md border border-slate-800">
                {product.brand}
              </div>
            </div>

            {/* Modal Text content */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-extrabold text-xs uppercase tracking-widest text-indigo-600 dark:text-amber-400">
                    {product.category}
                  </span>
                  <span className="opacity-40">•</span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    {product.rating} ({product.reviewsCount} Reviews)
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
                  {product.name}
                </h2>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                  {product.description}
                </p>

                {/* Size options if applicable */}
                {product.availableSizes && product.availableSizes.length > 0 && (
                  <div className="mb-6">
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider block mb-2">
                      Select Variant Option:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.availableSizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                            selectedSize === sz
                              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-md'
                              : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color options if applicable */}
                {product.availableColors && product.availableColors.length > 0 && (
                  <div className="mb-8">
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider block mb-2">
                      Select Finish / Color:
                    </span>
                    <div className="flex items-center gap-3">
                      {product.availableColors.map((col) => (
                        <button
                          key={col.name}
                          onClick={() => setSelectedColor(col)}
                          title={col.name}
                          className={`w-8 h-8 rounded-full border-2 transition-transform ${
                            selectedColor?.name === col.name ? 'scale-125 border-indigo-500 shadow-lg' : 'border-transparent hover:scale-110'
                          }`}
                          style={{ backgroundColor: col.hex }}
                        />
                      ))}
                      <span className="text-xs font-semibold text-slate-500">{selectedColor?.name}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Add to Cart & Full Details Button */}
              <div>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm font-semibold text-slate-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      addToCart(product, 1, selectedSize, selectedColor);
                      setIsQuickViewOpen(false);
                    }}
                    disabled={!product.inStock}
                    className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50 cursor-pointer"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add To Cart Ready</span>
                  </button>

                  <button
                    onClick={() => {
                      selectProduct(product);
                      setIsQuickViewOpen(false);
                    }}
                    className="py-4 px-6 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    Full Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
