import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  FolderPlus, 
  Tag, 
  Sparkles, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  TrendingUp, 
  Users, 
  DollarSign, 
  ShieldCheck,
  Zap,
  Truck
} from 'lucide-react';
import { Product, OrderStatus } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    categories, 
    orders, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    updateOrderStatus, 
    addCategory, 
    formatPrice, 
    adminLiveVisitors, 
    adminLiveSales
  } = useShop();

  const [adminTab, setAdminTab] = useState<'analytics' | 'products' | 'orders' | 'categories' | 'promos'>('analytics');
  
  // Search inventory in Admin
  const [productSearch, setProductSearch] = useState('');

  // Modals state
  const [isNewProductModal, setIsNewProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdTagline, setNewProdTagline] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(14999);
  const [newProdOrigPrice, setNewProdOrigPrice] = useState<number | undefined>(17999);
  const [newProdCat, setNewProdCat] = useState('wood-craft');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80');
  const [newProdBrand, setNewProdBrand] = useState('AuraLuxe Labs');
  const [newProdStock, setNewProdStock] = useState(25);
  const newProdFeatured = true;

  // New Category Form State
  const [isNewCatModal, setIsNewCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatImg, setNewCatImg] = useState('https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80');

  // Order Detail view inside Admin
  const [selectedAdminOrder, setSelectedAdminOrder] = useState<any>(orders[0]);

  // Global calculations
  const totalGrossRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);

  // Handle New Product Creation
  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    addProduct({
      name: newProdName,
      tagline: newProdTagline,
      description: newProdDesc,
      price: Number(newProdPrice),
      originalPrice: newProdOrigPrice ? Number(newProdOrigPrice) : undefined,
      category: newProdCat,
      image: newProdImage,
      brand: newProdBrand,
      stockQuantity: Number(newProdStock),
      inStock: Number(newProdStock) > 0,
      featured: newProdFeatured,
      isNew: true,
      tags: ['Admin Creation', newProdCat, newProdBrand]
    });

    setIsNewProductModal(false);
    // Reset Form
    setNewProdName('');
    setNewProdTagline('');
    setNewProdDesc('');
  };

  // Handle Edit Submission
  const handleEditProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    updateProduct(editingProduct);
    setEditingProduct(null);
  };

  // Handle New Category Submission
  const handleCreateCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim() || !newCatSlug.trim()) return;

    addCategory({
      name: newCatName,
      slug: newCatSlug.toLowerCase().replace(/\s+/g, '-'),
      description: newCatDesc,
      image: newCatImg,
      iconName: 'ShoppingBag',
      featured: true
    });

    setIsNewCatModal(false);
    setNewCatName('');
    setNewCatSlug('');
    setNewCatDesc('');
  };

  const filteredAdminProducts = products.filter((p) => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
    p.brand.toLowerCase().includes(productSearch.toLowerCase()) || 
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20 selection:bg-indigo-500 selection:text-white">
      {/* Top Swiss Central Suite Header */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-20 z-30 px-6 py-6 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Sovereign Executive Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              AuraLuxe Operations CMS
            </h1>
          </div>

          {/* Quick CMS Action Triggers */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsNewProductModal(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-400/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create New Product</span>
            </button>

            <button
              onClick={() => setIsNewCatModal(true)}
              className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs flex items-center gap-2 transition-all border border-slate-700 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-slate-900">
          <button
            onClick={() => setAdminTab('analytics')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              adminTab === 'analytics'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Executive Analytics & Live Radar</span>
          </button>

          <button
            onClick={() => setAdminTab('products')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              adminTab === 'products'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Product Inventory CMS ({products.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              adminTab === 'orders'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders & Fulfillment ({orders.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('categories')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              adminTab === 'categories'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80'
            }`}
          >
            <FolderPlus className="w-4 h-4" />
            <span>Departments ({categories.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('promos')}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              adminTab === 'promos'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800/80'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>Coupons Commands</span>
          </button>
        </div>

        {/* TAB 1: EXECUTIVE ANALYTICS */}
        {adminTab === 'analytics' && (
          <div className="space-y-10 animate-fade-in">
            {/* Real-time KPI Radar metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Box 1 */}
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Historical Gross</span>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-mono tracking-tight block">
                    {formatPrice(totalGrossRevenue)}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+18.4% compared to prior quarter</span>
                  </span>
                </div>
              </div>

              {/* Box 2: Live Visitors Simulated */}
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-amber-500/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-colors pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Live Active Visitors</span>
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                    <Users className="w-5 h-5 animate-pulse" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-mono tracking-tight block">
                    {adminLiveVisitors}
                  </span>
                  <span className="text-xs text-indigo-300 font-medium block mt-2">
                    Simulated high-frequency fluctuating web traffic
                  </span>
                </div>
              </div>

              {/* Box 3: Live Radar Dollar Flow */}
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Simulated Live Volume</span>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl font-black text-emerald-400 font-mono tracking-tight block">
                    {formatPrice(adminLiveSales)}
                  </span>
                  <span className="text-xs text-slate-400 font-medium block mt-2">
                    Live settlement module incrementing occasionally
                  </span>
                </div>
              </div>

              {/* Box 4: Total Fulfillments */}
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-purple-500/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ledger Orders</span>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-mono tracking-tight block">
                    {orders.length}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 mt-2">
                    <Check className="w-3.5 h-3.5" />
                    <span>100% Secure Encrypted Verification</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Live Analytics Graphic Chart simulation */}
            <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div>
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block mb-1">Interactive Swiss Architecture</span>
                  <h3 className="text-2xl font-black text-white">Live Operations Traffic Breakdown</h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-black">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/80 text-indigo-300 border border-indigo-800/50">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                    <span>Metro Corridors (NCR, Mumbai, BLR) (58%)</span>
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/80 text-amber-300 border border-amber-800/50">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span>Tier 2 Smart Cities (32%)</span>
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-800/50">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span>International Export (10%)</span>
                  </span>
                </div>
              </div>

              {/* Chart simulation bars */}
              <div className="space-y-6 pt-4">
                {categories.map((cat) => {
                  const itemsInCat = products.filter((p) => p.category === cat.slug).length;
                  const percent = Math.round((itemsInCat / products.length) * 100) || 10;

                  return (
                    <div key={cat.id} className="space-y-2">
                      <div className="flex justify-between text-xs font-black text-slate-300">
                        <span className="flex items-center gap-2">
                          <span>{cat.name}</span>
                          <span className="text-[10px] text-slate-500 font-mono">({itemsInCat} items live)</span>
                        </span>
                        <span className="font-mono text-indigo-400">{percent}% of Total Inventory</span>
                      </div>
                      <div className="h-4 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-500" 
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT INVENTORY MANAGER */}
        {adminTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            {/* Active search filter */}
            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-full sm:max-w-md relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by name, brand, catalog slug..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full bg-slate-950 text-white pl-11 pr-4 py-3 rounded-2xl text-xs font-mono font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <span className="text-xs font-bold text-slate-400">
                Displaying <span className="text-white font-mono">{filteredAdminProducts.length}</span> Masterpieces
              </span>
            </div>

            {/* The Main Products Table */}
            <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/60 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <th className="p-5">Masterpiece ID & Image</th>
                      <th className="p-5">Manufacturer</th>
                      <th className="p-5">Retail Price</th>
                      <th className="p-5 text-center">In Stock Switch</th>
                      <th className="p-5 text-center">Live Qty Modifier</th>
                      <th className="p-5 text-right">Operations</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-800/80 text-xs font-semibold">
                    {filteredAdminProducts.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-800/50 transition-colors">
                        {/* Image & Title */}
                        <td className="p-5">
                          <div className="flex items-center gap-4">
                            <img src={prod.image} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-800 shrink-0 bg-slate-950" />
                            <div>
                              <span className="text-[10px] uppercase font-bold text-indigo-400 font-mono block">{prod.id}</span>
                              <p className="font-extrabold text-sm text-white line-clamp-1">{prod.name}</p>
                              <span className="text-[11px] text-slate-400 capitalize">{prod.category}</span>
                            </div>
                          </div>
                        </td>

                        <td className="p-5 text-slate-300 font-bold">{prod.brand}</td>

                        <td className="p-5">
                          <span className="font-black text-amber-400 text-sm font-mono">{formatPrice(prod.price)}</span>
                        </td>

                        {/* In Stock Toggle */}
                        <td className="p-5 text-center">
                          <button
                            onClick={() => updateProduct({ ...prod, inStock: !prod.inStock })}
                            className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider cursor-pointer transition-all ${
                              prod.inStock ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                            }`}
                          >
                            {prod.inStock ? 'In Stock' : 'Out Of Stock'}
                          </button>
                        </td>

                        {/* Live Quick Quantity controls */}
                        <td className="p-5">
                          <div className="flex items-center justify-center gap-2 max-w-[120px] mx-auto bg-slate-950 p-1 rounded-xl border border-slate-800">
                            <button
                              onClick={() => {
                                const newStock = Math.max(0, prod.stockQuantity - 1);
                                updateProduct({ ...prod, stockQuantity: newStock, inStock: newStock > 0 });
                              }}
                              className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 flex items-center justify-center cursor-pointer font-bold"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-mono font-black text-amber-400">{prod.stockQuantity}</span>
                            <button
                              onClick={() => {
                                const newStock = prod.stockQuantity + 1;
                                updateProduct({ ...prod, stockQuantity: newStock, inStock: true });
                              }}
                              className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 flex items-center justify-center cursor-pointer font-bold"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Operations buttons */}
                        <td className="p-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setEditingProduct(prod)}
                              title="Edit Details"
                              className="p-2 rounded-xl bg-slate-800 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer text-slate-300"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => {
                                if (window.confirm(`Are you absolutely certain you want to remove ${prod.name} from the encrypted catalog?`)) {
                                  deleteProduct(prod.id);
                                }
                              }}
                              title="Delete Item"
                              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer text-slate-300"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS CENTRAL CMS */}
        {adminTab === 'orders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-fade-in">
            {/* Order Table / List */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl font-black text-white mb-2">Live Encrypted Ledger Waybills</h3>

              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    onClick={() => setSelectedAdminOrder(ord)}
                    className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col gap-4 ${
                      selectedAdminOrder?.id === ord.id 
                        ? 'bg-indigo-950/80 border-indigo-500 shadow-2xl shadow-indigo-500/10' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-base font-black text-amber-400">{ord.id}</span>
                        <span className="text-xs text-slate-400">{ord.date}</span>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        ord.status === 'Delivered' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : ord.status === 'Shipped'
                          ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/40'
                          : ord.status === 'Cancelled'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      }`}>
                        {ord.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="font-black text-white block">{ord.customerName}</span>
                        <span className="text-slate-400 font-mono">{ord.email}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black text-white font-mono">{formatPrice(ord.total)}</span>
                        <span className="text-slate-400 block text-[11px]">{ord.items.length} Serial Items</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Selected Order Operations panel */}
            <div className="lg:col-span-5">
              {selectedAdminOrder ? (
                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl space-y-8 sticky top-28">
                  <div className="border-b border-slate-800 pb-6">
                    <span className="text-xs font-black text-indigo-400 uppercase tracking-widest block mb-1">Waybill Settlement Engine</span>
                    <h4 className="text-2xl font-black text-white font-mono">{selectedAdminOrder.id}</h4>
                    {selectedAdminOrder.trackingNumber && (
                      <span className="text-xs font-mono text-slate-400 mt-1 block">Insured Waybill: {selectedAdminOrder.trackingNumber}</span>
                    )}
                  </div>

                  {/* Modify status command buttons */}
                  <div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-3">
                      Update Fulfillment Status Command
                    </span>

                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as OrderStatus[]).map((st) => (
                        <button
                          key={st}
                          onClick={() => {
                            updateOrderStatus(selectedAdminOrder.id, st);
                            setSelectedAdminOrder((prev: any) => ({ ...prev, status: st }));
                          }}
                          className={`py-3 px-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                            selectedAdminOrder.status === st
                              ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 scale-102'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          <span>{st}</span>
                          {selectedAdminOrder.status === st && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Customer Transit destination block */}
                  <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-indigo-400 font-black uppercase tracking-wider">
                      <Truck className="w-4 h-4" />
                      <span>Insured Consignee Vault</span>
                    </div>
                    <p className="font-bold text-white leading-relaxed">
                      {selectedAdminOrder.customerName} <br />
                      {selectedAdminOrder.address.street} <br />
                      {selectedAdminOrder.address.city}, {selectedAdminOrder.address.state} {selectedAdminOrder.address.zipCode} <br />
                      {selectedAdminOrder.address.country}
                    </p>
                  </div>

                  {/* Purchased Serial unit break down */}
                  <div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-3">
                      Secured Assets ({selectedAdminOrder.items.length})
                    </span>

                    <div className="divide-y divide-slate-800 max-h-60 overflow-y-auto pr-2">
                      {selectedAdminOrder.items.map((it: any, idx: number) => (
                        <div key={idx} className="py-3 flex items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={it.image} alt="" className="w-12 h-12 rounded-xl object-cover border border-slate-800 shrink-0 bg-slate-950" />
                            <div className="min-w-0">
                              <h5 className="font-extrabold text-white line-clamp-1">{it.productName}</h5>
                              <span className="text-[11px] text-slate-500 font-mono">Qty: {it.quantity} • {formatPrice(it.price)}</span>
                            </div>
                          </div>

                          <span className="font-black text-amber-400 font-mono shrink-0">
                            {formatPrice(it.price * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* TAB 4: DEPARTMENTS (CATEGORIES CMS) */}
        {adminTab === 'categories' && (
          <div className="space-y-10 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-white">Active Catalog Departments</h3>
              <button
                onClick={() => setIsNewCatModal(true)}
                className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-2 cursor-pointer transition-all shadow-xl shadow-amber-400/20"
              >
                <FolderPlus className="w-4 h-4 stroke-[3]" />
                <span>Create New Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <div key={cat.id} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between h-80 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-slate-950">
                    <img src={cat.image} alt="" className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                  </div>

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-md bg-indigo-500/20 text-indigo-400 font-mono font-black text-xs border border-indigo-500/40">
                        /{cat.slug}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-3xl font-black text-white mb-2">{cat.name}</h4>
                      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed font-normal">{cat.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: COUPON COMMAND CMS */}
        {adminTab === 'promos' && (
          <div className="max-w-4xl space-y-8 animate-fade-in">
            <h3 className="text-2xl font-black text-white">Active Promotional Encrypted Tokens</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { code: 'START50', pct: 50, desc: '50% Massive Opening Celebration Tokens', active: true },
                { code: 'VIPLUXE', pct: 20, desc: '20% Executive VIP Concierge privilege', active: true },
                { code: 'AURA10',  pct: 10, desc: '10% Generic standard promotional tokens', active: true },
              ].map((pm) => (
                <div key={pm.code} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                      <span className="text-2xl font-black text-white font-mono">{pm.code}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                      Active Voucher
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 font-semibold">{pm.desc}</p>
                  
                  <div className="pt-4 border-t border-slate-800 flex justify-between font-mono text-xs text-slate-400">
                    <span>Discount Vector:</span>
                    <span className="font-extrabold text-amber-400">-{pm.pct}% Overall Settlement</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL: CREATE BRAND NEW PRODUCT */}
      {isNewProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 sm:p-12 relative"
          >
            <button
              onClick={() => setIsNewProductModal(false)}
              className="absolute top-6 right-6 p-2.5 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Catalog Expansion Command</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight mb-8">
              Create New High-End Product
            </h2>

            <form onSubmit={handleCreateProductSubmit} className="space-y-8">
              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Product Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AuraLuxe Cybernetic Audio Pods"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Promotional Tagline / Highlight</label>
                  <input
                    type="text"
                    placeholder="e.g. Quad-driver acoustic matrix with titanium drivers."
                    value={newProdTagline}
                    onChange={(e) => setNewProdTagline(e.target.value)}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-semibold border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Active Retail Price (₹ INR)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 text-amber-400 px-4 py-3.5 rounded-2xl text-sm font-mono font-black border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Strikethrough Original Price (₹ INR)</label>
                  <input
                    type="number"
                    min={1}
                    value={newProdOrigPrice || ''}
                    onChange={(e) => setNewProdOrigPrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full bg-slate-950 text-slate-400 px-4 py-3.5 rounded-2xl text-sm font-mono font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Department / Category Slug</label>
                  <select
                    value={newProdCat}
                    onChange={(e) => setNewProdCat(e.target.value)}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-black border border-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>{c.name} ({c.slug})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Manufacturer / Brand</label>
                  <input
                    type="text"
                    required
                    value={newProdBrand}
                    onChange={(e) => setNewProdBrand(e.target.value)}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Initial Serial Stock Quantity</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full bg-slate-950 text-emerald-400 px-4 py-3.5 rounded-2xl text-sm font-mono font-black border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Live Image URL with instant preview */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Spectacular Image URL (Unsplash / CDN)</label>
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <input
                      type="url"
                      required
                      value={newProdImage}
                      onChange={(e) => setNewProdImage(e.target.value)}
                      className="flex-1 w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-mono font-medium border border-slate-800 focus:outline-none focus:border-indigo-500"
                    />
                    {newProdImage && (
                      <img src={newProdImage} alt="Preview" className="w-16 h-16 rounded-2xl object-cover border border-slate-800 shrink-0 bg-slate-950" />
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Full Executive Overview & Specs Description</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe spatial processing, titanium construction, battery retention..."
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-normal leading-relaxed border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Submit triggers */}
              <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewProductModal(false)}
                  className="px-8 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs cursor-pointer transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-amber-400/20 hover:scale-105 cursor-pointer"
                >
                  Confirm & Broadcast Live
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT EXISTING PRODUCT */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 sm:p-12 relative"
          >
            <button
              onClick={() => setEditingProduct(null)}
              className="absolute top-6 right-6 p-2.5 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-indigo-400 font-extrabold text-xs uppercase tracking-widest mb-2">
              <Edit3 className="w-4 h-4" />
              <span>Modification Portal</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight mb-8">
              Edit {editingProduct.name}
            </h2>

            <form onSubmit={handleEditProductSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Product Title</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Retail Price (₹ INR)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full bg-slate-950 text-amber-400 px-4 py-3.5 rounded-2xl text-sm font-mono font-black border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Live Stock Quantity</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editingProduct.stockQuantity}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stockQuantity: Number(e.target.value), inStock: Number(e.target.value) > 0 })}
                    className="w-full bg-slate-950 text-emerald-400 px-4 py-3.5 rounded-2xl text-sm font-mono font-black border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Full Description</label>
                  <textarea
                    required
                    rows={4}
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-normal leading-relaxed border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-8 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Discard Changes
                </button>

                <button
                  type="submit"
                  className="px-10 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-indigo-600/25 cursor-pointer"
                >
                  Save Modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD BRAND NEW CATEGORY */}
      {isNewCatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl max-w-xl w-full p-8 sm:p-12 relative"
          >
            <button
              onClick={() => setIsNewCatModal(false)}
              className="absolute top-6 right-6 p-2.5 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-indigo-400 font-extrabold text-xs uppercase tracking-widest mb-2">
              <FolderPlus className="w-4 h-4" />
              <span>Ecosystem Architecture</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight mb-8">
              Add New Department
            </h2>

            <form onSubmit={handleCreateCategorySubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Department Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Architectural Robotics"
                  value={newCatName}
                  onChange={(e) => {
                    setNewCatName(e.target.value);
                    if (!newCatSlug) {
                      setNewCatSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }
                  }}
                  className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-bold border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2">URL Slug Identifier</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. architectural-robotics"
                  value={newCatSlug}
                  onChange={(e) => setNewCatSlug(e.target.value)}
                  className="w-full bg-slate-950 text-indigo-400 px-4 py-3.5 rounded-2xl text-xs font-mono font-black border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Department Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the executive precision and advanced robotics capability..."
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-normal border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Unsplash Image URL</label>
                <div className="flex items-center gap-4">
                  <input
                    type="url"
                    required
                    value={newCatImg}
                    onChange={(e) => setNewCatImg(e.target.value)}
                    className="flex-1 bg-slate-950 text-white px-4 py-3.5 rounded-2xl text-xs font-mono font-medium border border-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                  {newCatImg && (
                    <img src={newCatImg} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-800 shrink-0 bg-slate-950" />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-6 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewCatModal(false)}
                  className="px-8 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-10 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-indigo-600/25 cursor-pointer"
                >
                  Confirm Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
