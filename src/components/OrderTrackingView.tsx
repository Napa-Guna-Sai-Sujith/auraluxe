import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Truck, 
  Search, 
  PackageCheck, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  ArrowLeft,
  Calendar,
  Layers
} from 'lucide-react';
import { Order } from '../types';

export const OrderTrackingView: React.FC = () => {
  const { orders, setView, formatPrice } = useShop();

  const [inputQuery, setInputQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order>(orders[0]);

  const matchingOrders = orders.filter((o) => 
    o.id.toLowerCase().includes(inputQuery.toLowerCase()) || 
    (o.trackingNumber && o.trackingNumber.toLowerCase().includes(inputQuery.toLowerCase())) ||
    o.customerName.toLowerCase().includes(inputQuery.toLowerCase())
  );

  const getStepLevel = (status: Order['status']): number => {
    switch (status) {
      case 'Pending': return 1;
      case 'Processing': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  const activeStep = getStepLevel(selectedOrder?.status || 'Pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      {/* Top Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-6">
        <div>
          <button
            onClick={() => setView('shop')}
            className="flex items-center gap-2 text-xs font-black text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return To Store</span>
          </button>
          
          <div className="flex items-center gap-2 text-indigo-600 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
            <Truck className="w-4 h-4" />
            <span>Central GPS Logistics System</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Live Waybill & Order Tracking
          </h1>
        </div>

        {/* Live Search waybills */}
        <div className="w-full sm:max-w-xs relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search Order ID or Waybill #..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white pl-10 pr-4 py-3 rounded-2xl text-xs font-mono font-bold border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Orders history selection */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>Encrypted Order History ({matchingOrders.length})</span>
          </h3>

          <div className="space-y-3 max-h-[650px] overflow-y-auto pr-2">
            {matchingOrders.map((ord) => (
              <div
                key={ord.id}
                onClick={() => setSelectedOrder(ord)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col gap-3 ${
                  selectedOrder?.id === ord.id 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20 scale-[1.02]' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-900 dark:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-sm tracking-tight">{ord.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    ord.status === 'Delivered' 
                      ? selectedOrder?.id === ord.id ? 'bg-white/20 text-white' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : ord.status === 'Shipped'
                      ? selectedOrder?.id === ord.id ? 'bg-white/20 text-white' : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                      : ord.status === 'Cancelled'
                      ? selectedOrder?.id === ord.id ? 'bg-white/20 text-white' : 'bg-rose-500/10 text-rose-500'
                      : selectedOrder?.id === ord.id ? 'bg-white/20 text-white' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  }`}>
                    {ord.status}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {ord.items.slice(0, 3).map((it, i) => (
                      <img key={i} src={it.image} alt="" className="w-8 h-8 rounded-lg object-cover border-2 border-white dark:border-slate-950 shrink-0 bg-slate-100 dark:bg-slate-800" />
                    ))}
                  </div>
                  <span className="text-xs opacity-80 line-clamp-1 font-medium">{ord.items.map(it => it.productName).join(', ')}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-current/10 text-xs">
                  <span className="flex items-center gap-1 font-mono opacity-80">
                    <Calendar className="w-3 h-3" />
                    <span>{ord.date.substring(0, 10)}</span>
                  </span>
                  <span className="font-black font-mono">{formatPrice(ord.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Selected Order Live Fulfillment Process */}
        <div className="lg:col-span-8">
          {selectedOrder ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-8 sm:p-12 space-y-12">
              {/* Heading data */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-slate-100 dark:border-slate-800 gap-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Waybill Identity Tracker</span>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white font-mono flex items-center gap-3">
                    <span>{selectedOrder.id}</span>
                  </h2>
                  {selectedOrder.trackingNumber && (
                    <span className="text-xs font-extrabold text-indigo-600 dark:text-amber-400 font-mono flex items-center gap-1.5 mt-2">
                      <Truck className="w-3.5 h-3.5" />
                      <span>International Waybill: {selectedOrder.trackingNumber}</span>
                    </span>
                  )}
                </div>

                <div className="sm:text-right">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Recipient Security Summary</span>
                  <p className="font-extrabold text-sm text-slate-800 dark:text-slate-200 mt-1">{selectedOrder.customerName}</p>
                  <p className="text-xs text-slate-500 font-mono">{selectedOrder.address.city}, {selectedOrder.address.country}</p>
                </div>
              </div>

              {/* TIMELINE PROGRESS SYSTEM */}
              {selectedOrder.status !== 'Cancelled' ? (
                <div className="py-6">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-8 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-500" />
                    <span>Fulfillment Milestones Status</span>
                  </h4>

                  <div className="relative">
                    {/* Visual bar line connecting steps */}
                    <div className="absolute top-7 left-8 right-8 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full hidden sm:block">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-700"
                        style={{ width: `${(activeStep - 1) * 33.3}%` }}
                      />
                    </div>

                    {/* Step Nodes */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 relative z-10">
                      {/* Step 1 */}
                      <div className="flex flex-col items-center text-center">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all mb-3 ${
                          activeStep >= 1 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-110' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          <PackageCheck className="w-6 h-6" />
                        </div>
                        <span className="font-black text-sm text-slate-900 dark:text-white">Order Placed</span>
                        <span className="text-xs text-slate-500 mt-0.5">{selectedOrder.date.substring(0, 10)}</span>
                      </div>

                      {/* Step 2 */}
                      <div className="flex flex-col items-center text-center">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all mb-3 ${
                          activeStep >= 2 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-110' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          <Clock className="w-6 h-6" />
                        </div>
                        <span className="font-black text-sm text-slate-900 dark:text-white">Concierge Fulfill</span>
                        <span className="text-xs text-slate-500 mt-0.5">{activeStep >= 2 ? 'Encrypted Validated' : 'Pending Vault'}</span>
                      </div>

                      {/* Step 3 */}
                      <div className="flex flex-col items-center text-center">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all mb-3 ${
                          activeStep >= 3 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-110' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          <Truck className="w-6 h-6" />
                        </div>
                        <span className="font-black text-sm text-slate-900 dark:text-white">In Swiss Transit</span>
                        <span className="text-xs text-slate-500 mt-0.5">{activeStep >= 3 ? 'Courier Insured' : 'Awaiting Dispatch'}</span>
                      </div>

                      {/* Step 4 */}
                      <div className="flex flex-col items-center text-center">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all mb-3 ${
                          activeStep >= 4 ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-110 animate-bounce' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <span className="font-black text-sm text-slate-900 dark:text-white">Delivered & Unlocked</span>
                        <span className="text-xs text-slate-500 mt-0.5">{activeStep >= 4 ? 'Client Received' : 'Estimated 2 Days'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/30 text-rose-800 dark:text-rose-200 text-center space-y-2">
                  <h4 className="text-lg font-black">Order Execution Cancelled</h4>
                  <p className="text-xs">This digital purchase voucher has been voided. All assets reversed and fully refunded.</p>
                </div>
              )}

              {/* Items in this waybill */}
              <div className="pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <span className="text-xs font-black uppercase text-slate-400 tracking-wider block">
                  Serial Inventory Package ({selectedOrder.items.length})
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedOrder.items.map((it, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80 flex items-center gap-4">
                      <img src={it.image} alt="" className="w-16 h-16 rounded-xl object-cover border shrink-0 bg-slate-100 dark:bg-slate-900" />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1">{it.productName}</h5>
                        <p className="text-xs text-slate-500 font-mono">Qty: {it.quantity} • {formatPrice(it.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Secure live updates GPS simulation box */}
              <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <MapPin className="w-4 h-4 animate-ping shrink-0" />
                  <span>LIVE INTERSTATE LOGISTICS SATELLITE FEED</span>
                </div>
                <p className="text-xs text-slate-300 font-mono leading-relaxed font-normal">
                  {selectedOrder.status === 'Delivered'
                    ? `[BlueDart / Delhivery Priority] Confirmation: Priority Package fully authenticated at ${selectedOrder.address.city} central sorting terminal and executed secure OTP hand-off to client.`
                    : selectedOrder.status === 'Shipped'
                    ? `[Express Air Transport] In Transit via priority domestic air freight. Cleared regional express checkpoints for immediate transfer to final destination metropolis courier.`
                    : `[Central Hub Pune / Gurgaon] Masterpiece currently undergoing specialized 100-point inspection and premium bubble-wrap packaging prior to active secure transport dispatch.`}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-slate-500">Select an order from the list on the left to verify active logistics.</p>
          )}
        </div>
      </div>
    </div>
  );
};
