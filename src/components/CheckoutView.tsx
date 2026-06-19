import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  Check, 
  Lock, 
  Truck, 
  ShoppingBag, 
  ArrowLeft,
  DollarSign
} from 'lucide-react';
import { OrderItem } from '../types';

export const CheckoutView: React.FC = () => {
  const { cart, setView, createOrder, formatPrice, appliedPromo } = useShop();

  // Form State
  const [customerName, setCustomerName] = useState('Rajesh Singhania');
  const [email, setEmail] = useState('rajesh.s@tata-exec.co.in');
  const [phone, setPhone] = useState('+91 98201 84920');
  
  const [street, setStreet] = useState('Tower 4, Lodha Park, Worli');
  const [city, setCity] = useState('Mumbai');
  const [state, setState] = useState('Maharashtra');
  const [zipCode, setZipCode] = useState('400018');
  const [country, setCountry] = useState('India');

  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Apple Pay' | 'PayPal' | 'Cash on Delivery'>('Credit Card');
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const discount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const total = Math.max(0, subtotal + shippingFee - discount);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsProcessing(true);

    // Prepare order items
    const orderItems: OrderItem[] = cart.map((ci) => ({
      productId: ci.product.id,
      productName: ci.product.name,
      price: ci.product.price,
      quantity: ci.quantity,
      image: ci.product.image,
      selectedSize: ci.selectedSize,
      selectedColor: ci.selectedColor?.name
    }));

    setTimeout(() => {
      // Trigger magnificent fireworks / confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6366F1', '#A855F7', '#EC4899', '#F59E0B']
        });
      } catch (err) {
        console.error("Confetti execution fallback", err);
      }

      createOrder({
        customerName,
        email,
        phone,
        address: { street, city, state, zipCode, country },
        items: orderItems,
        subtotal,
        shippingFee,
        discount,
        total,
        paymentMethod
      });

      setIsProcessing(false);
      setView('order-success');
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <p className="text-2xl font-black mb-4">No inventory to fulfill.</p>
        <button onClick={() => setView('shop')} className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-extrabold cursor-pointer">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      <button
        onClick={() => setView('cart')}
        className="flex items-center gap-2 text-xs font-black text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return To Cart</span>
      </button>

      <div className="mb-10">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
          <Lock className="w-4 h-4" />
          <span>Encrypted Gateway Execution</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Secure Executive Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Form */}
        <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 space-y-10">
          {/* Step 1: Contact Info */}
          <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs flex items-center justify-center">1</span>
              <span>Executive Contact Vault</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={customerName} 
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Encrypted Dispatch Email</label>
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Secure Phone Identifier</label>
                <input 
                  type="tel" 
                  required 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Shipping Destination */}
          <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs flex items-center justify-center">2</span>
              <span>Worldwide Transit Destination</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Street Address & Executive Suite</label>
                <input 
                  type="text" 
                  required 
                  value={street} 
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">City / Metropolis</label>
                <input 
                  type="text" 
                  required 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">State / Province</label>
                <input 
                  type="text" 
                  required 
                  value={state} 
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Postal / Zip Vault</label>
                <input 
                  type="text" 
                  required 
                  value={zipCode} 
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-1.5">Sovereign Country</label>
                <input 
                  type="text" 
                  required 
                  value={country} 
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Payment Selection */}
          <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs flex items-center justify-center">3</span>
              <span>Encrypted Settlement Channel</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['Apple Pay', 'Credit Card', 'PayPal', 'Cash on Delivery'] as const).map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    paymentMethod === method 
                      ? 'border-indigo-600 dark:border-amber-400 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-md' 
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center font-black">
                      {method === 'Apple Pay' ? <Sparkles className="w-5 h-5 text-indigo-500" /> : method === 'Credit Card' ? <CreditCard className="w-5 h-5" /> : <DollarSign className="w-5 h-5 text-amber-500" />}
                    </div>
                    <span className="font-extrabold text-sm">{method}</span>
                  </div>

                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                    paymentMethod === method ? 'border-indigo-600 bg-indigo-600 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950' : 'border-slate-300 dark:border-slate-700'
                  }`}>
                    {paymentMethod === method && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              ))}
            </div>

            {paymentMethod === 'Credit Card' && (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in">
                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-1">Card Serial digits</label>
                  <input type="text" placeholder="4532 •••• •••• 8910" required className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-800" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Expiration</label>
                    <input type="text" placeholder="12 / 29" required className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-800" />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Security Vault (CVV)</label>
                    <input type="password" placeholder="•••" required className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl text-xs font-mono border border-slate-200 dark:border-slate-800" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-lg flex items-center justify-center gap-3 transition-all shadow-2xl shadow-indigo-600/30 cursor-pointer disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99]"
          >
            {isProcessing ? (
              <>
                <div className="w-6 h-6 rounded-full border-4 border-white/30 border-t-white animate-spin" />
                <span>Executing Central Reserve Settlement...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-6 h-6 text-amber-300" />
                <span>Confirm Exec Order • {formatPrice(total)}</span>
              </>
            )}
          </button>
        </form>

        {/* Right Sidebar: Order Overview */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-xl space-y-8 sticky top-28">
            <h3 className="text-xl font-black flex items-center gap-3 pb-4 border-b border-slate-800">
              <ShoppingBag className="w-5 h-5 text-indigo-400" />
              <span>Executive Cart Summary</span>
            </h3>

            {/* List items */}
            <div className="divide-y divide-slate-800/80 max-h-96 overflow-y-auto pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="py-4 flex items-center gap-4">
                  <div className="relative">
                    <img src={item.product.image} alt="" className="w-16 h-16 rounded-2xl object-cover border border-slate-800" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-white line-clamp-1">{item.product.name}</h4>
                    <p className="text-xs text-slate-400">
                      {item.selectedSize ? `Size ${item.selectedSize}` : item.product.brand}
                    </p>
                  </div>
                  <span className="font-black text-sm font-mono text-indigo-300">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-3 pt-6 border-t border-slate-800 text-xs font-medium text-slate-300">
              <div className="flex justify-between">
                <span>Cart Subtotal</span>
                <span className="font-mono text-white font-bold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Global Transport</span>
                <span className="font-mono text-white font-bold">{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Executive Coupon ({appliedPromo.code})</span>
                  <span className="font-mono">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="pt-4 border-t border-slate-800 flex items-baseline justify-between text-base">
                <span className="font-black text-white">Settlement Total</span>
                <span className="text-2xl font-black text-amber-400 font-mono">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Encrypted Reassurance */}
            <div className="p-4 rounded-2xl bg-indigo-950/50 border border-indigo-800/40 text-xs font-bold text-indigo-200 flex items-center gap-3">
              <Truck className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Full Executive Priority Protection: Insured and monitored live across all India central dispatch corridors.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
