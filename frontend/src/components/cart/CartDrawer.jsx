import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

export default function CartDrawer() {
  const {
    cartItems,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    totalItems,
    subtotal,
    promoCode,
    setPromoCode,
    discountRate,
    discountAmount,
    deliveryFee,
    totalEstimated,
    freeDeliveryProgress,
    amountToFreeDelivery,
    showToast,
  } = useStore();

  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    showToast('Proceeding to 256-bit encrypted botanical checkout.');
    navigate('/cart');
  };

  return (
    <div
      id="cart-drawer-overlay"
      onClick={() => setIsCartDrawerOpen(false)}
      className={`fixed inset-0 bg-on-surface/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
        isCartDrawerOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        id="cart-drawer-panel"
        onClick={(e) => e.stopPropagation()}
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-surface-container-lowest shadow-2xl flex flex-col transition-transform duration-300 ${
          isCartDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-space-lg border-b border-surface-container flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <MaterialIcon
              name="shopping_basket"
              className="text-primary text-[24px]"
            />
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Your Harvest Tote
            </h3>
            <span className="bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps px-2 py-0.5 rounded-full">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close cart drawer"
            className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="px-space-lg py-space-sm bg-surface-container-low border-b border-surface-container">
          <div className="flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant mb-1">
            {amountToFreeDelivery <= 0 ? (
              <span className="text-primary font-bold">
                FREE Cold-Chain Delivery Unlocked!
              </span>
            ) : (
              <span className="text-primary font-bold">
                Add ${amountToFreeDelivery.toFixed(2)} for FREE Cold-Chain Delivery
              </span>
            )}
            <span>${FREE_DELIVERY_THRESHOLD.toFixed(2)} Threshold</span>
          </div>
          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div
              className="bg-secondary h-full rounded-full transition-all duration-500"
              style={{ width: `${freeDeliveryProgress}%` }}
            />
          </div>
        </div>

        {/* Scrollable Cart Item List */}
        <div className="flex-1 overflow-y-auto p-space-lg space-y-space-md">
          {cartItems.length === 0 ? (
            <div className="text-center py-space-xl">
              <MaterialIcon
                name="shopping_basket"
                className="text-[48px] text-outline-variant mb-2"
              />
              <p className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Your Harvest Tote is empty
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-space-md">
                Add morning-harvested produce or pantry staples to get started.
              </p>
              <Link
                to="/aisles/all"
                onClick={() => setIsCartDrawerOpen(false)}
                className="inline-flex items-center gap-1 px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold"
              >
                Browse Aisles
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-space-md p-space-sm rounded-2xl bg-surface-container-low"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-label-md text-label-md font-bold text-on-surface truncate">
                      {item.title}
                    </h5>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="text-on-surface-variant hover:text-error transition-colors"
                    >
                      <MaterialIcon name="delete" className="text-[16px]" />
                    </button>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.unit} • ${item.price.toFixed(2)} ea
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-surface-container-lowest flex items-center justify-center font-bold text-on-surface hover:bg-surface-container"
                    >
                      -
                    </button>
                    <span className="font-label-md text-label-md font-bold px-1">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-surface-container-lowest flex items-center justify-center font-bold text-on-surface hover:bg-surface-container"
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="font-headline-sm text-headline-sm font-bold text-primary">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer Summary */}
        <div className="p-space-lg bg-surface-container-low border-t border-surface-container space-y-space-sm">
          <div className="flex items-center gap-2 bg-surface-container-lowest p-1 rounded-full shadow-inner">
            <MaterialIcon
              name="sell"
              className="text-secondary ml-2 text-[18px]"
            />
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Promo code (try FRESH20)"
              className="w-full bg-transparent font-label-md text-label-md text-on-surface uppercase font-bold focus:outline-none"
            />
            {discountRate > 0 && (
              <span className="bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps px-2 py-1 rounded-full font-bold shrink-0">
                20% Applied
              </span>
            )}
          </div>

          <div className="space-y-1 font-body-sm text-body-sm text-on-surface-variant pt-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-label-md text-label-md text-on-surface font-semibold">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-secondary">
                <span>Discount ({promoCode.toUpperCase()})</span>
                <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Cold-Chain Courier</span>
              <span className="text-secondary font-bold">
                {deliveryFee === 0 ? 'FREE ($0.00)' : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-on-surface font-bold font-headline-sm text-headline-sm pt-2 border-t border-surface-container">
              <span>Total Estimated</span>
              <span className="text-primary">${totalEstimated.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={cartItems.length === 0}
            className="w-full py-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold hover:bg-primary-container disabled:opacity-50 transition-all flex items-center justify-center gap-space-sm shadow-lg mt-space-md"
          >
            <MaterialIcon name="lock" className="text-[20px]" />
            <span>Proceed to Checkout (${totalEstimated.toFixed(2)})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
