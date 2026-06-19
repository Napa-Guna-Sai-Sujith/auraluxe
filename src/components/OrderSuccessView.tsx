import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle, Truck, ShoppingBag, Printer, ArrowRight, Sparkles, MapPin, CreditCard } from 'lucide-react';

export const OrderSuccessView: React.FC = () => {
  const { lastCreatedOrder, setView, formatPrice } = useShop();

  if (!lastCreatedOrder) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <p className="text-xl font-bold mb-4">No recent order confirmation found.</p>
        <button onClick={() => setView('shop')} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold">
          Explore Store Catalog
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Top Banner */}
      <div className="text-center flex flex-col items-center mb-12">
        <div className="w-24 h-24 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border-2 border-emerald-500/30 mb-6 shadow-2xl shadow-emerald-500/20">
          <CheckCircle className="w-12 h-12 animate-scale-in" />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Executive Digital Settlement Successful</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
          Thank You, {lastCreatedOrder.customerName.split(' ')[0]}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base max-w-md">
          Your order has been securely transmitted to our central Indian logistics network for priority premium fulfillment.
        </p>
      </div>

      {/* Main Printable Receipt Sheet */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-8 sm:p-12 mb-10 space-y-8 print:shadow-none print:border-none">
        {/* Header summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-slate-100 dark:border-slate-800 gap-4">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Executive Order Identifier</span>
            <span className="text-2xl font-black text-indigo-600 dark:text-amber-400 font-mono">{lastCreatedOrder.id}</span>
          </div>

          <div className="sm:text-right">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Settlement Date</span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200 font-mono">{lastCreatedOrder.date}</span>
          </div>
        </div>

        {/* Info Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/80">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-indigo-600 dark:text-amber-400">
              <MapPin className="w-4 h-4" />
              <span>Worldwide Destination</span>
            </div>
            <p className="font-extrabold text-sm text-slate-900 dark:text-white leading-snug">
              {lastCreatedOrder.customerName} <br />
              {lastCreatedOrder.address.street} <br />
              {lastCreatedOrder.address.city}, {lastCreatedOrder.address.state} {lastCreatedOrder.address.zipCode} <br />
              {lastCreatedOrder.address.country}
            </p>
            <p className="text-xs text-slate-500 font-mono">{lastCreatedOrder.phone}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-indigo-600 dark:text-amber-400">
              <CreditCard className="w-4 h-4" />
              <span>Encrypted Settlement Channel</span>
            </div>
            <p className="font-extrabold text-sm text-slate-900 dark:text-white">
              {lastCreatedOrder.paymentMethod} • Insured Exec Transit
            </p>
            {lastCreatedOrder.trackingNumber && (
              <div className="pt-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Insured Master Waybill:</span>
                <span className="font-mono text-xs font-black text-indigo-600 dark:text-amber-400 bg-white dark:bg-slate-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 inline-block mt-1">
                  {lastCreatedOrder.trackingNumber}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Purchased Items List Table */}
        <div>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-4">
            Secured Serial Items ({lastCreatedOrder.items.length})
          </span>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
            {lastCreatedOrder.items.map((it, idx) => (
              <div key={idx} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={it.image} alt="" className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-800 shrink-0 bg-slate-100 dark:bg-slate-950" />
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white line-clamp-1">{it.productName}</h4>
                    <p className="text-xs text-slate-500">
                      {it.selectedSize && `Size ${it.selectedSize}`} {it.selectedColor && `• ${it.selectedColor}`}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-black font-mono text-base text-slate-900 dark:text-white">
                    {formatPrice(it.price * it.quantity)}
                  </span>
                  <span className="text-xs text-slate-400 font-mono block">
                    {it.quantity}x {formatPrice(it.price)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calculations Footer */}
        <div className="space-y-3 pt-4 text-sm sm:w-80 ml-auto">
          <div className="flex justify-between text-slate-600 dark:text-slate-400 font-medium">
            <span>Subtotal</span>
            <span className="font-mono text-slate-900 dark:text-white font-bold">{formatPrice(lastCreatedOrder.subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400 font-medium">
            <span>Insured Transport</span>
            <span className="font-mono text-slate-900 dark:text-white font-bold">{lastCreatedOrder.shippingFee === 0 ? 'Complimentary' : formatPrice(lastCreatedOrder.shippingFee)}</span>
          </div>
          {lastCreatedOrder.discount > 0 && (
            <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
              <span>VIP Club Discount</span>
              <span className="font-mono">-{formatPrice(lastCreatedOrder.discount)}</span>
            </div>
          )}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-baseline justify-between text-lg">
            <span className="font-black text-slate-900 dark:text-white">Settled Total</span>
            <span className="text-2xl font-black text-indigo-600 dark:text-amber-400 font-mono">{formatPrice(lastCreatedOrder.total)}</span>
          </div>
        </div>
      </div>

      {/* Reassurance Action Triggers */}
      <div className="flex flex-wrap items-center justify-center gap-4 print:hidden">
        <button
          onClick={() => setView('order-tracking')}
          className="flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm transition-all shadow-xl shadow-indigo-600/25 hover:scale-105 cursor-pointer"
        >
          <Truck className="w-5 h-5" />
          <span>Launch Interactive Order Tracker</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>

        <button
          onClick={() => setView('shop')}
          className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>
    </div>
  );
};
