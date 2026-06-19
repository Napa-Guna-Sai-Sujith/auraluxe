import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  Plus, 
  Minus, 
  MessageSquare,
  Sparkles,
  ArrowLeft,
  Share2
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProduct, 
    products, 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    setView, 
    reviews, 
    addReview, 
    formatPrice,
    addToast 
  } = useShop();

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <p className="text-xl font-bold mb-4">No product selected.</p>
        <button onClick={() => setView('shop')} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold">
          Return to Shop
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState<string>(selectedProduct.image);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(selectedProduct.availableSizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<any>(selectedProduct.availableColors?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');
  const [addedAnim, setAddedAnim] = useState(false);

  // New review state
  const [newReviewerName, setNewReviewerName] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const allImages = [selectedProduct.image, ...(selectedProduct.additionalImages || [])];

  const matchingReviews = reviews.filter((r) => r.productId === selectedProduct.id);
  const relatedProducts = products
    .filter((p) => p.category === selectedProduct.category && p.id !== selectedProduct.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedSize, selectedColor);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName.trim() || !newReviewComment.trim()) return;
    
    addReview({
      productId: selectedProduct.id,
      userName: newReviewerName,
      comment: newReviewComment,
      rating: newReviewRating,
      userAvatar: `https://images.unsplash.com/photo-${Math.floor(1500000000 + Math.random() * 90000000)}?auto=format&fit=crop&w=200&q=80`
    });

    setNewReviewerName('');
    setNewReviewComment('');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('Link Copied!', 'Product showcase URL copied to your clipboard.', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between pb-8 border-b border-slate-200 dark:border-slate-800 mb-10">
        <button
          onClick={() => setView('shop')}
          className="flex items-center gap-2 text-xs font-black text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back To Catalog</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Main Top Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left Gallery */}
        <div className="flex flex-col gap-4">
          {/* Main Huge Image */}
          <div className="relative h-96 sm:h-[500px] rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center border border-slate-200/80 dark:border-slate-800 shadow-lg">
            <img 
              src={activeImage} 
              alt={selectedProduct.name} 
              className="w-full h-full object-cover object-center animate-fade-in transition-all duration-300"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md text-white font-black text-xs border border-slate-800">
                {selectedProduct.brand}
              </span>
              {selectedProduct.isNew && (
                <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-black text-[10px] shadow-lg">
                  Exclusive Release
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails list */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    activeImage === img ? 'border-indigo-600 dark:border-amber-400 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Product Data & Cart Engine */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-extrabold text-xs uppercase tracking-widest text-indigo-600 dark:text-amber-400">
                {selectedProduct.category}
              </span>
              <span className="opacity-30">•</span>
              <div className="flex items-center gap-1 text-amber-500 font-extrabold text-xs">
                <Star className="w-4 h-4 fill-amber-500" />
                <span>{selectedProduct.rating}</span>
                <span className="text-slate-400">({selectedProduct.reviewsCount} Real Reviews)</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4 leading-tight">
              {selectedProduct.name}
            </h1>

            {selectedProduct.tagline && (
              <p className="text-lg font-semibold text-indigo-600 dark:text-amber-400 mb-6">
                {selectedProduct.tagline}
              </p>
            )}

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-4xl font-black text-slate-900 dark:text-white font-mono">
                {formatPrice(selectedProduct.price)}
              </span>
              {selectedProduct.originalPrice && (
                <span className="text-lg font-bold text-slate-400 line-through">
                  {formatPrice(selectedProduct.originalPrice)}
                </span>
              )}
              {selectedProduct.inStock ? (
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 ml-auto">
                  {selectedProduct.stockQuantity} Ready to Ship
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20 ml-auto">
                  Out of Inventory
                </span>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-8 font-normal">
              {selectedProduct.description}
            </p>

            {/* Size Selectors */}
            {selectedProduct.availableSizes && selectedProduct.availableSizes.length > 0 && (
              <div className="mb-8">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 block mb-3">
                  Choose Variant / Specification:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProduct.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-lg'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selectors */}
            {selectedProduct.availableColors && selectedProduct.availableColors.length > 0 && (
              <div className="mb-10">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 block mb-3">
                  Choose Executive Finish:
                </span>
                <div className="flex items-center gap-4">
                  {selectedProduct.availableColors.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(col)}
                      title={col.name}
                      className={`w-10 h-10 rounded-full border-2 transition-transform cursor-pointer flex items-center justify-center ${
                        selectedColor?.name === col.name ? 'scale-125 border-indigo-600 dark:border-amber-400 shadow-lg shadow-black/20' : 'border-transparent hover:scale-110'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    >
                      {selectedColor?.name === col.name && (
                        <Check className="w-4 h-4 text-white mix-blend-difference" />
                      )}
                    </button>
                  ))}
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">{selectedColor?.name}</span>
                </div>
              </div>
            )}
          </div>

          {/* Add to Cart Container */}
          <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              {/* Quantity Changer */}
              <div className="flex items-center bg-slate-100 dark:bg-slate-900 rounded-2xl p-1.5 border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-mono font-black text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(selectedProduct.stockQuantity, q + 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Main Button */}
              <button
                onClick={handleAddToCart}
                disabled={!selectedProduct.inStock}
                className={`flex-1 py-5 px-8 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer ${
                  !selectedProduct.inStock
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : addedAnim
                    ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 scale-102'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-600/25 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {addedAnim ? (
                  <>
                    <Check className="w-6 h-6 animate-scale-in" />
                    <span>Added To Cart Securely!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-6 h-6" />
                    <span>Add To Exclusive Cart</span>
                  </>
                )}
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                title="Wishlist"
                className={`w-16 h-16 rounded-2xl border flex items-center justify-center transition-all cursor-pointer ${
                  isWishlisted
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-500 shadow-md shadow-rose-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-rose-500 animate-scale-in' : ''}`} />
              </button>
            </div>

            {/* Guarantees Box */}
            <div className="grid grid-cols-3 gap-4 pt-4 text-xs font-bold text-slate-600 dark:text-slate-400 text-center">
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <Truck className="w-4 h-4 text-indigo-500" />
                <span>Global Express</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>3-Year Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <RotateCcw className="w-4 h-4 text-emerald-500" />
                <span>30-Day Reversal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS SECTION (Overview, Specifications, Reviews) */}
      <div className="mb-20">
        <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 gap-4 sm:gap-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-sm sm:text-base font-black transition-all cursor-pointer border-b-2 ${
              activeTab === 'overview'
                ? 'border-indigo-600 dark:border-amber-400 text-indigo-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Overview & Design
          </button>

          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-4 text-sm sm:text-base font-black transition-all cursor-pointer border-b-2 flex items-center gap-2 ${
              activeTab === 'specs'
                ? 'border-indigo-600 dark:border-amber-400 text-indigo-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <span>Technical Specifications</span>
            {selectedProduct.specs && (
              <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-900 text-[10px] font-mono flex items-center justify-center">
                {selectedProduct.specs.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-sm sm:text-base font-black transition-all cursor-pointer border-b-2 flex items-center gap-2 ${
              activeTab === 'reviews'
                ? 'border-indigo-600 dark:border-amber-400 text-indigo-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Customer Feedback</span>
            <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-amber-400 text-[10px] font-mono flex items-center justify-center">
              {matchingReviews.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-4xl space-y-6 animate-fade-in">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Uncompromising Executive Luxury
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {selectedProduct.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-black mb-3">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-base mb-1">Pioneering Prototype Features</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                  Tested under intense spatial and dynamic criteria to ensure unblemished longevity and pristine performance.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-black mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-base mb-1">Authenticity Guaranteed</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                  Each serial unit is securely cataloged in our encrypted registry for immediate executive verification upon delivery.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Specs */}
        {activeTab === 'specs' && (
          <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-4xl animate-fade-in">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
              Precision Engineering Data
            </h3>
            {selectedProduct.specs && selectedProduct.specs.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedProduct.specs.map((sp, idx) => (
                  <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-black text-sm text-slate-400 uppercase tracking-wider w-48">
                      {sp.key}
                    </span>
                    <span className="font-extrabold text-base text-slate-900 dark:text-white font-mono">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500">Standard specifications apply to this prototype item.</p>
            )}
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 animate-fade-in">
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
                Real Customer Feedback ({matchingReviews.length})
              </h3>

              {matchingReviews.length > 0 ? (
                matchingReviews.map((rev) => (
                  <div 
                    key={rev.id} 
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {rev.userAvatar ? (
                          <img src={rev.userAvatar} alt="" className="w-12 h-12 rounded-2xl object-cover shadow-md" />
                        ) : (
                          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center text-lg">
                            {rev.userName.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                            <span>{rev.userName}</span>
                            {rev.verified && (
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase">
                                Verified Buyer
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-400">{rev.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300 dark:text-slate-800'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed pl-15 font-normal">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 dark:text-slate-400 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                  No verified customer reviews have been published for this specific unit. Be the first to share your expert perspective.
                </p>
              )}
            </div>

            {/* Write a review form */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                Submit Real-Time Review
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed font-normal">
                Share your executive evaluation with the worldwide developer and luxury shopper community.
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elena Vance"
                    value={newReviewerName}
                    onChange={(e) => setNewReviewerName(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">
                    Star Rating (1-5)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((st) => (
                      <button
                        type="button"
                        key={st}
                        onClick={() => setNewReviewRating(st)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                          st <= newReviewRating ? 'bg-amber-400 text-slate-950 font-black shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${st <= newReviewRating ? 'fill-slate-950' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">
                    Executive Evaluation
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Detail the spatial accuracy, battery retention, or build quality..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3 rounded-2xl text-xs font-medium border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/25 cursor-pointer"
                >
                  Publish Certified Review
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-16">
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">
            Related Masterpieces in {selectedProduct.category}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
