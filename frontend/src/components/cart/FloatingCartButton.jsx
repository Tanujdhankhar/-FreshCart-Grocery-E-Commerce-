import React from 'react';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

export default function FloatingCartButton() {
  const { totalItems, setIsCartDrawerOpen } = useStore();

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        type="button"
        onClick={() => setIsCartDrawerOpen(true)}
        className="flex items-center gap-space-sm bg-primary text-on-primary px-space-lg py-space-md rounded-full shadow-2xl hover:scale-105 hover:bg-primary-container transition-all"
      >
        <MaterialIcon name="shopping_cart" className="text-[22px]" />
        <span className="font-label-md text-label-md font-bold">View Cart</span>
        <span className="w-6 h-6 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps flex items-center justify-center font-bold">
          {totalItems}
        </span>
      </button>
    </div>
  );
}
