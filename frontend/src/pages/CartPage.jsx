import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import MaterialIcon from '../components/common/MaterialIcon';

export default function CartPage() {
  const {
    cartItems,
    updateCartQty,
    removeFromCart,
    clearCart,
    subtotal,
    promoCode,
    setPromoCode,
    discountRate,
    discountAmount,
    deliveryFee,
    totalEstimated,
    freeDeliveryProgress,
    amountToFreeDelivery,
    deliveryLocation,
    showToast,
  } = useStore();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
    showToast('Order confirmed! Express e-cargo dispatch scheduled.');
  };

  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto">
        <div className="mb-space-lg">
          <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
            Cold-Chain Tote
          </span>
          <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
            Your Harvest Tote &amp; Checkout
          </h1>
        </div>

        {orderPlaced ? (
          <div className="rounded-3xl bg-surface-container-lowest p-space-xl shadow-md text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center mx-auto mb-space-md">
              <MaterialIcon name="check_circle" className="text-[36px]" />
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              Harvest Order Dispatched
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 mb-space-lg">
              Your temperature-controlled cotton tote is being packed at our{' '}
              {deliveryLocation} micro-hub. Estimated arrival: 15 minutes.
            </p>
            <Link
              to="/"
              className="inline-flex px-space-xl py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold"
            >
              Return to Market
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-lowest p-space-xl text-center shadow-sm">
            <MaterialIcon
              name="shopping_basket"
              className="text-[48px] text-outline-variant mb-2"
            />
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Your Harvest Tote is empty
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-space-md">
              Discover farm-fresh produce, raw dairy, and sourdough staples.
            </p>
            <Link
              to="/aisles/all"
              className="inline-flex px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold"
            >
              Shop Fresh Harvest
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            {/* Items Column */}
            <div className="lg:col-span-8 space-y-space-md">
              <div className="rounded-2xl bg-surface-container-low p-space-md border border-surface-container">
                <div className="flex items-center justify-between font-label-caps text-label-caps text-on-surface-variant mb-2">
                  <span className="text-primary font-bold">
                    {amountToFreeDelivery <= 0
                      ? 'FREE Cold-Chain Delivery Unlocked!'
                      : `Add $${amountToFreeDelivery.toFixed(2)} more for FREE Cold-Chain Delivery`}
                  </span>
                  <span>${FREE_DELIVERY_THRESHOLD.toFixed(2)} Threshold</span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-secondary h-full rounded-full transition-all duration-500"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-space-md p-space-md rounded-3xl bg-surface-container-lowest shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 bg-surface-container-low"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {item.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.unit} • ${item.price.toFixed(2)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-space-md">
                    <div className="flex items-center gap-2 bg-surface-container-low px-2 py-1 rounded-full">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        className="w-7 h-7 rounded-full bg-surface-container-lowest text-primary font-bold flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-label-md text-label-md font-bold px-2">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        className="w-7 h-7 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-headline-sm text-headline-sm font-bold text-primary min-w-[72px] text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="text-on-surface-variant hover:text-error p-1"
                    >
                      <MaterialIcon name="delete" className="text-[20px]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-surface-container-lowest p-space-lg shadow-md space-y-space-md">
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Order Summary
              </h2>

              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-full shadow-inner">
                <MaterialIcon
                  name="sell"
                  className="text-secondary ml-2 text-[18px]"
                />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (FRESH20)"
                  className="w-full bg-transparent font-label-md text-label-md text-on-surface uppercase font-bold focus:outline-none"
                />
                {discountRate > 0 && (
                  <span className="bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps px-2 py-1 rounded-full font-bold shrink-0">
                    20% Off
                  </span>
                )}
              </div>

              <div className="space-y-2 font-body-md text-body-md text-on-surface-variant pt-2">
                <div className="flex justify-between">
                  <span>Delivering to</span>
                  <span className="font-semibold text-on-surface">
                    {deliveryLocation}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-on-surface">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-secondary">
                    <span>Discount ({promoCode.toUpperCase()})</span>
                    <span className="font-semibold">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Cold-Chain Courier</span>
                  <span className="text-secondary font-bold">
                    {deliveryFee === 0
                      ? 'FREE ($0.00)'
                      : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface font-bold font-headline-sm text-headline-sm pt-3 border-t border-surface-container">
                  <span>Total Estimated</span>
                  <span className="text-primary">${totalEstimated.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold hover:bg-primary-container transition-all flex items-center justify-center gap-space-sm shadow-lg"
              >
                <MaterialIcon name="lock" className="text-[20px]" />
                <span>Complete Encrypted Order</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
