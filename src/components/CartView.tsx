import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Tag, 
  X,
  Lock
} from 'lucide-react';

export const CartView: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    setView, 
    formatPrice, 
    appliedPromo, 
    applyPromoCode, 
    removePromoCode 
  } = useShop();

  const [promoInput, setPromoInput] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const discountAmount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const total = Math.max(0, subtotal + shippingFee - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput.trim());
    if (success) setPromoInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center flex flex-col items-center justify-center animate-fade-in">
        <div className="w-20 h-20 rounded-3xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-500 mb-6 border border-indigo-500/20">
          <ShoppingBag className="w-10 h-10 animate-bounce" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
          Your Executive Cart is Empty
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base max-w-md mb-10 leading-relaxed font-normal">
          Explore our premier showcase of spatial displays, skeleton chronographs, and organic luxury streetwear to build your order.
        </p>
        <button
          onClick={() => setView('shop')}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm flex items-center gap-3 transition-all shadow-xl shadow-indigo-600/25 hover:scale-105 cursor-pointer"
        >
          <span>Discover Store Inventory</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
            <ShoppingBag className="w-4 h-4" />
            <span>Secure Digital Checkout</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Your Cart Overview
          </h1>
        </div>

        {/* Clear cart option */}
        <button
          onClick={clearCart}
          className="text-xs font-black text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear All {cart.length} Items</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Item Table / List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            {cart.map((item, idx) => (
              <div 
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor?.name}-${idx}`} 
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 dark:text-amber-400 block mb-1">
                      {item.product.brand}
                    </span>
                    <h3 className="font-black text-base text-slate-900 dark:text-white line-clamp-1 mb-1">
                      {item.product.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {item.selectedSize && (
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-extrabold">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded-full border" style={{ backgroundColor: item.selectedColor.hex }} />
                          <span>{item.selectedColor.name}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Price + Quantity + Trash */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="text-right">
                    <span className="text-lg font-black text-slate-900 dark:text-white font-mono block">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="text-[11px] text-slate-400 font-mono">
                        {formatPrice(item.product.price)} each
                      </span>
                    )}
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor?.name)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono font-extrabold text-xs">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor?.name)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor?.name)}
                    title="Remove Item"
                    className="p-2 rounded-xl text-slate-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 font-black flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm mb-0.5">Celebration Coupon Simulator</h4>
                <p className="text-xs text-slate-300">Try <span className="text-amber-400 font-mono underline font-bold">START50</span> for an instant 50% catalog discount!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Checkout Panel */}
        <div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-8 sticky top-28">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white pb-4 border-b border-slate-100 dark:border-slate-800">
              Order Summary
            </h2>

            {/* Apply Promo Form */}
            <div>
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                Executive Promo Code
              </span>
              {appliedPromo ? (
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-black text-xs font-mono">{appliedPromo.code}</span>
                    <span className="text-xs">(-{appliedPromo.discountPercent}%)</span>
                  </div>
                  <button onClick={removePromoCode} className="hover:opacity-70 p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="e.g. VIPLUXE or START50"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3 rounded-2xl text-xs font-mono font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
              <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span className="font-mono text-slate-900 dark:text-white font-bold">{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span>Insured Shipping</span>
                  {shippingFee === 0 && (
                    <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-amber-400 text-[10px] font-extrabold">
                      FREE
                    </span>
                  )}
                </span>
                <span className="font-mono text-slate-900 dark:text-white font-bold">
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </span>
              </div>

              {appliedPromo && (
                <div className="flex justify-between font-bold text-emerald-600 dark:text-emerald-400 animate-fade-in">
                  <span>VIP Discount</span>
                  <span className="font-mono">-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-baseline justify-between">
                <div>
                  <span className="text-xl font-black text-slate-900 dark:text-white block">Total</span>
                  <span className="text-[10px] text-slate-400">Including all VIP digital encrypted taxes</span>
                </div>
                <span className="text-3xl font-black text-indigo-600 dark:text-amber-400 font-mono">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            {/* Proceed to Checkout Trigger */}
            <button
              onClick={() => setView('checkout')}
              className="w-full py-5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-black text-base flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Lock className="w-5 h-5" />
              <span>Proceed Securely To Checkout</span>
            </button>

            {/* Encrypted seals */}
            <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>256-Bit SSL Encrypted</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Executive Buyer Protection</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
