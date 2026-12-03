import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  ALL_PRODUCTS,
} from '../data/catalog';
import { cartApi, wishlistApi } from '../services/api';

const StoreContext = createContext(null);

export const FREE_DELIVERY_THRESHOLD = 45.0;

// Fallback: start with an empty cart and wishlist (backend will hydrate when user logs in)
const DEFAULT_CART = [];
const DEFAULT_WISHLIST = [];

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState(DEFAULT_CART);
  const [wishlistIds, setWishlistIds] = useState(DEFAULT_WISHLIST);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0); // actual rate from backend
  const [deliveryLocation, setDeliveryLocation] = useState('Select Location');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All Categories');
  const [toastMessage, setToastMessage] = useState('');

  // ── Toast ────────────────────────────────────────────────────────────────────
  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  }, []);

  // ── Sync from backend (called after login/register) ──────────────────────────
  const syncFromBackend = useCallback(async () => {
    try {
      const token = localStorage.getItem('vm_token');
      if (!token) return;

      const [cartRes, wishlistRes] = await Promise.all([
        cartApi.get().catch(() => null),
        wishlistApi.get().catch(() => null),
      ]);

      if (cartRes?.data?.data?.items) {
        const backendItems = cartRes.data.data.items.map((item) => ({
          id: item.product?._id || item.product,
          title: item.product?.title || '',
          unit: item.product?.unit || '1 unit',
          price: item.product?.price ?? item.priceAtAdd,
          quantity: item.quantity,
          image: item.product?.image || '',
        }));
        setCartItems(backendItems);
      }

      if (wishlistRes?.data?.data) {
        setWishlistIds(wishlistRes.data.data);
      }
    } catch {
      // Silently fail — UI falls back to local state
    }
  }, []);

  // ── Cart actions (optimistic local + async backend sync) ─────────────────────
  const addToCart = useCallback(async (product, openDrawer = false) => {
    // Optimistic update
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          unit: product.unit || '1 unit',
          price: Number(product.price),
          quantity: 1,
          image: product.image,
        },
      ];
    });
    if (openDrawer) setIsCartDrawerOpen(true);

    // Sync to backend if logged in
    try {
      const token = localStorage.getItem('vm_token');
      if (token) await cartApi.addItem(product.id, 1);
    } catch { /* ignore — local state remains */ }
  }, []);

  const updateCartQty = useCallback(async (productId, delta) => {
    let newQty = 0;
    setCartItems((prev) => {
      const updated = prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);
      const found = updated.find((i) => i.id === productId);
      newQty = found ? found.quantity : 0;
      return updated;
    });

    try {
      const token = localStorage.getItem('vm_token');
      if (!token) return;
      if (newQty === 0) {
        await cartApi.removeItem(productId);
      } else {
        await cartApi.updateItem(productId, newQty);
      }
    } catch { /* ignore */ }
  }, []);

  const removeFromCart = useCallback(async (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    try {
      const token = localStorage.getItem('vm_token');
      if (token) await cartApi.removeItem(productId);
    } catch { /* ignore */ }
  }, []);

  const clearCart = useCallback(async () => {
    setCartItems([]);
    setPromoCode('');
    setPromoDiscount(0);
    try {
      const token = localStorage.getItem('vm_token');
      if (token) await cartApi.clear();
    } catch { /* ignore */ }
  }, []);

  const getProductQty = useCallback((productId) => {
    const found = cartItems.find((item) => item.id === productId);
    return found ? found.quantity : 0;
  }, [cartItems]);

  // ── Wishlist actions ─────────────────────────────────────────────────────────
  const toggleWishlist = useCallback(async (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    try {
      const token = localStorage.getItem('vm_token');
      if (token) await wishlistApi.toggle(productId);
    } catch { /* ignore */ }
  }, []);

  const isWishlisted = useCallback((productId) => wishlistIds.includes(productId), [wishlistIds]);

  const wishlistProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  // ── Derived cart totals ───────────────────────────────────────────────────────
  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  // Local promo check: also validates via backend when user changes promo code
  const discountRate = promoDiscount;
  const discountAmount = subtotal * discountRate;
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 4.99;
  const totalEstimated = Math.max(0, subtotal - discountAmount + deliveryFee);
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  // Apply promo via backend
  const applyPromoCode = useCallback(async (code) => {
    if (!code.trim()) {
      setPromoCode('');
      setPromoDiscount(0);
      return { success: false, message: 'Enter a promo code.' };
    }
    try {
      const token = localStorage.getItem('vm_token');
      if (!token) {
        // Offline fallback
        if (code.trim().toUpperCase() === 'FRESH20') {
          setPromoCode('FRESH20');
          setPromoDiscount(0.2);
          return { success: true, message: '20% discount applied!' };
        }
        return { success: false, message: 'Invalid promo code.' };
      }
      const res = await cartApi.validatePromo(code);
      setPromoCode(res.data.code);
      setPromoDiscount(res.data.discount);
      return { success: true, message: res.data.message };
    } catch (err) {
      setPromoCode('');
      setPromoDiscount(0);
      return { success: false, message: err.response?.data?.message || 'Invalid promo code.' };
    }
  }, []);

  // Listen for logout events — reset state
  useEffect(() => {
    const handleLogout = () => {
      setCartItems([]);
      setWishlistIds([]);
      setPromoCode('');
      setPromoDiscount(0);
    };
    window.addEventListener('vm:logout', handleLogout);
    return () => window.removeEventListener('vm:logout', handleLogout);
  }, []);

  const value = {
    cartItems,
    wishlistIds,
    wishlistProducts,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    promoCode,
    setPromoCode,
    promoDiscount,
    deliveryLocation,
    setDeliveryLocation,
    searchQuery,
    setSearchQuery,
    searchCategory,
    setSearchCategory,
    toastMessage,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getProductQty,
    toggleWishlist,
    isWishlisted,
    wishlistProducts,
    totalItems,
    subtotal,
    discountRate,
    discountAmount,
    deliveryFee,
    totalEstimated,
    freeDeliveryProgress,
    amountToFreeDelivery,
    applyPromoCode,
    syncFromBackend,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside a StoreProvider');
  return ctx;
}
