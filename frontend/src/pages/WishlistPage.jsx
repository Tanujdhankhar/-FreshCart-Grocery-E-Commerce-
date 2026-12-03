import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import MaterialIcon from '../components/common/MaterialIcon';

export default function WishlistPage() {
  const { wishlistProducts, addToCart } = useStore();

  const handleAddAllToTote = () => {
    wishlistProducts.forEach((item) => addToCart(item, false));
  };

  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl bg-surface-container-low p-space-xl mb-space-xl flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
              Saved Harvest List
            </span>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
              Your Wishlist ({wishlistProducts.length})
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Keep track of your favorite biodynamic produce, raw dairy, and
              artisan pantry items.
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <button
              type="button"
              onClick={handleAddAllToTote}
              className="px-space-lg py-space-sm rounded-full bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <MaterialIcon name="add_shopping_cart" className="text-[18px]" />
              <span>Add All to Harvest Tote</span>
            </button>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-lowest p-space-xl text-center shadow-sm">
            <MaterialIcon
              name="favorite_border"
              className="text-[48px] text-outline-variant mb-2"
            />
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              No saved items yet
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-space-md">
              Tap the heart icon on any product card to save it for quick
              reordering.
            </p>
            <Link
              to="/"
              className="inline-flex px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold"
            >
              Explore Market
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-space-lg">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
