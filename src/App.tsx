import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { LoadingStartPage } from './components/LoadingStartPage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { ShopView } from './components/ShopView';
import { CategoriesView } from './components/CategoriesView';
import { WishlistView } from './components/WishlistView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { AdminDashboard } from './components/AdminDashboard';

const MainViewEngine: React.FC = () => {
  const { view } = useShop();

  if (view === 'start') {
    return (
      <>
        <ToastContainer />
        <LoadingStartPage />
      </>
    );
  }

  if (view === 'admin') {
    return (
      <>
        <ToastContainer />
        <Navbar />
        <AdminDashboard />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <ToastContainer />
      <Navbar />

      <main className="flex-1">
        {view === 'shop' && <ShopView />}
        {view === 'categories' && <CategoriesView />}
        {view === 'wishlist' && <WishlistView />}
        {view === 'product-detail' && <ProductDetailView />}
        {view === 'cart' && <CartView />}
        {view === 'checkout' && <CheckoutView />}
        {view === 'order-success' && <OrderSuccessView />}
        {view === 'order-tracking' && <OrderTrackingView />}
      </main>

      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ShopProvider>
      <MainViewEngine />
    </ShopProvider>
  );
};

export default App;
