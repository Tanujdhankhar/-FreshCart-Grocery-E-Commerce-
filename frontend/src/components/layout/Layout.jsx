import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import FloatingCartButton from '../cart/FloatingCartButton';
import { useStore } from '../../context/StoreContext';

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const { toastMessage } = useStore();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className="w-full pt-40 bg-surface min-h-screen flex-1">
        {children || <Outlet />}
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCartButton />

      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 max-w-sm rounded-2xl bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm shadow-2xl font-label-md text-label-md">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
