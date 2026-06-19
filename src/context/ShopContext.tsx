import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  Category, 
  Review, 
  Order, 
  PromoCode, 
  CartItem, 
  ToastMessage, 
  AppView, 
  Currency, 
  OrderStatus 
} from '../types';
import { 
  initialCategories, 
  initialProducts, 
  initialReviews, 
  initialOrders, 
  initialPromoCodes 
} from '../data/mockData';

interface ShopContextType {
  view: AppView;
  setView: (view: AppView) => void;
  categories: Category[];
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: Review[];
  selectedProduct: Product | null;
  selectedCategory: string | null;
  searchQuery: string;
  priceFilter: number;
  brandFilter: string | null;
  ratingFilter: number;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
  currency: Currency;
  appliedPromo: PromoCode | null;
  toasts: ToastMessage[];
  darkMode: boolean;
  adminLiveVisitors: number;
  adminLiveSales: number;
  lastCreatedOrder: Order | null;
  
  // Actions
  selectProduct: (product: Product) => void;
  selectCategory: (categorySlug: string | null) => void;
  setSearchQuery: (query: string) => void;
  setPriceFilter: (price: number) => void;
  setBrandFilter: (brand: string | null) => void;
  setRatingFilter: (rating: number) => void;
  setSortBy: (sort: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest') => void;
  setCurrency: (currency: Currency) => void;
  
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedColor?: { name: string; hex: string }) => void;
  removeFromCart: (productId: string, selectedSize?: string, selectedColorName?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedSize?: string, selectedColorName?: string) => void;
  clearCart: () => void;
  
  toggleWishlist: (productId: string) => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  
  createOrder: (orderData: Omit<Order, 'id' | 'status' | 'date'>) => Order;
  addReview: (reviewData: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  
  // Admin Actions
  addProduct: (productData: Omit<Product, 'id' | 'salesCount' | 'reviewsCount' | 'rating'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  
  addToast: (title: string, message?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  toggleDarkMode: () => void;
  formatPrice: (amount: number) => string;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setViewState] = useState<AppView>('start');
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('auraluxe_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('auraluxe_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('auraluxe_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('auraluxe_wishlist');
    return saved ? JSON.parse(saved) : ['p-wood-1', 'p-tech-1'];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('auraluxe_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('auraluxe_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState(250000);
  const [brandFilter, setBrandFilter] = useState<string | null>(null);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [lastCreatedOrder, setLastCreatedOrder] = useState<Order | null>(null);

  // Simulated live analytics
  const [adminLiveVisitors, setAdminLiveVisitors] = useState(1482);
  const [adminLiveSales, setAdminLiveSales] = useState(2485000);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('auraluxe_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('auraluxe_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('auraluxe_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('auraluxe_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('auraluxe_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('auraluxe_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Dark mode class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll to top when view changes
  const setView = (newView: AppView) => {
    setViewState(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simulate real-time dashboard visitor spikes
  useEffect(() => {
    const interval = setInterval(() => {
      setAdminLiveVisitors((prev) => {
        const delta = Math.floor(Math.random() * 21) - 10; // -10 to +10
        return Math.max(850, prev + delta);
      });
      if (Math.random() > 0.7) {
        setAdminLiveSales((prev) => prev + Math.floor(Math.random() * 12000) + 2500);
      }
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const addToast = (title: string, message?: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // Flawless Currency Converter with Indian Rupee (INR) as primary
  const formatPrice = (amount: number): string => {
    if (currency === 'INR') {
      return `₹${Math.round(amount).toLocaleString('en-IN')}`;
    } else if (currency === 'USD') {
      const converted = amount / 86.5;
      return `$${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (currency === 'EUR') {
      const converted = amount / 91.2;
      return `€${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (currency === 'GBP') {
      const converted = amount / 108.4;
      return `£${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (currency === 'JPY') {
      const converted = amount * 1.8;
      return `¥${Math.round(converted).toLocaleString('ja-JP')}`;
    }

    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  };

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product-detail');
  };

  const selectCategory = (categorySlug: string | null) => {
    setSelectedCategory(categorySlug);
    if (view !== 'shop' && view !== 'categories') {
      setView('shop');
    }
  };

  // Cart Management
  const addToCart = (
    product: Product, 
    quantity = 1, 
    selectedSize?: string, 
    selectedColor?: { name: string; hex: string }
  ) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === selectedSize && 
          item.selectedColor?.name === selectedColor?.name
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, selectedSize, selectedColor }];
      }
    });

    addToast('Added to Cart', `${quantity}x ${product.name} ready for secure Indian checkout!`, 'success');
  };

  const removeFromCart = (productId: string, selectedSize?: string, selectedColorName?: string) => {
    setCart((prevCart) => 
      prevCart.filter(
        (item) => 
          !(item.product.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor?.name === selectedColorName)
      )
    );
    addToast('Removed from Cart', 'Item successfully removed.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number, selectedSize?: string, selectedColorName?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColorName);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => {
        if (
          item.product.id === productId && 
          item.selectedSize === selectedSize && 
          item.selectedColor?.name === selectedColorName
        ) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const isWishlisted = prev.includes(productId);
      if (isWishlisted) {
        addToast('Removed from Wishlist', 'Item removed from your custom collection.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast('Added to Wishlist', 'Item saved to your custom collection!', 'success');
        return [...prev, productId];
      }
    });
  };

  // Promo Code
  const applyPromoCode = (codeText: string): boolean => {
    const promo = initialPromoCodes.find((p) => p.code.toUpperCase() === codeText.toUpperCase());
    if (promo && promo.active) {
      setAppliedPromo(promo);
      addToast('Promo Code Applied!', `${promo.description} active.`, 'success');
      return true;
    } else {
      addToast('Invalid Code', 'Please check the code and try again.', 'error');
      return false;
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    addToast('Promo Removed', 'Discount code removed.', 'info');
  };

  // Create Order
  const createOrder = (orderData: Omit<Order, 'id' | 'status' | 'date'>): Order => {
    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `AL-IND-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      status: 'Processing',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      trackingNumber,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastCreatedOrder(newOrder);
    setAdminLiveSales((prev) => prev + Math.round(newOrder.total));
    clearCart();

    // Increment salesCount and decrement stock for purchased products
    newOrder.items.forEach((orderItem) => {
      setProducts((prevProds) =>
        prevProds.map((prod) => {
          if (prod.id === orderItem.productId) {
            const updatedStock = Math.max(0, prod.stockQuantity - orderItem.quantity);
            return {
              ...prod,
              stockQuantity: updatedStock,
              inStock: updatedStock > 0,
              salesCount: (prod.salesCount || 0) + orderItem.quantity,
            };
          }
          return prod;
        })
      );
    });

    return newOrder;
  };

  // Reviews
  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'verified'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };

    setReviews((prev) => [newReview, ...prev]);

    // Recalculate average rating
    setProducts((prevProds) => 
      prevProds.map((prod) => {
        if (prod.id === reviewData.productId) {
          const prodReviews = [...reviews.filter((r) => r.productId === prod.id), newReview];
          const newAvg = prodReviews.reduce((acc, curr) => acc + curr.rating, 0) / prodReviews.length;
          return {
            ...prod,
            rating: Number(newAvg.toFixed(1)),
            reviewsCount: prod.reviewsCount + 1,
          };
        }
        return prod;
      })
    );

    addToast('Review Submitted', 'Thank you for sharing your real feedback!', 'success');
  };

  // Admin Actions
  const addProduct = (productData: Omit<Product, 'id' | 'salesCount' | 'reviewsCount' | 'rating'>) => {
    const newId = `p-${Date.now()}`;
    const newProduct: Product = {
      ...productData,
      id: newId,
      rating: 5.0,
      reviewsCount: 0,
      salesCount: 0,
      inStock: productData.stockQuantity > 0,
    };

    setProducts((prev) => [newProduct, ...prev]);
    addToast('Product Created', `${newProduct.name} is now live in the catalog.`, 'success');
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => 
      prev.map((prod) => (prod.id === updatedProduct.id ? updatedProduct : prod))
    );
    addToast('Product Updated', `${updatedProduct.name} successfully updated.`, 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== productId));
    removeFromCart(productId);
    addToast('Product Deleted', 'Product successfully removed from store.', 'info');
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    addToast('Order Status Updated', `Order ${orderId} marked as ${newStatus}.`, 'success');
  };

  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
    };
    setCategories((prev) => [...prev, newCat]);
    addToast('Category Created', `New category "${newCat.name}" added successfully.`, 'success');
  };

  return (
    <ShopContext.Provider
      value={{
        view,
        setView,
        categories,
        products,
        cart,
        wishlist,
        orders,
        reviews,
        selectedProduct,
        selectedCategory,
        searchQuery,
        priceFilter,
        brandFilter,
        ratingFilter,
        sortBy,
        currency,
        appliedPromo,
        toasts,
        darkMode,
        adminLiveVisitors,
        adminLiveSales,
        lastCreatedOrder,
        selectProduct,
        selectCategory,
        setSearchQuery,
        setPriceFilter,
        setBrandFilter,
        setRatingFilter,
        setSortBy,
        setCurrency,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        applyPromoCode,
        removePromoCode,
        createOrder,
        addReview,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        addCategory,
        addToast,
        removeToast,
        toggleDarkMode,
        formatPrice,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
