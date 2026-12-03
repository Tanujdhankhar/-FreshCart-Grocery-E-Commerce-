import React from 'react';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from './MaterialIcon';

const BADGE_STYLES = {
  primary: 'bg-primary-fixed text-on-primary-fixed',
  secondary: 'bg-secondary-fixed text-on-secondary-fixed',
  tertiary: 'bg-tertiary-fixed text-on-tertiary-fixed',
};

export default function ProductCard({ product, variant = 'staple' }) {
  const { addToCart, updateCartQty, getProductQty, toggleWishlist, isWishlisted } =
    useStore();

  const qty = getProductQty(product.id);
  const wishlisted = isWishlisted(product.id);
  const isDeal = variant === 'deal' || Boolean(product.discountBadge);

  return (
    <div
      className="group relative rounded-3xl bg-surface-container-lowest p-space-md shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
      data-product-id={product.id}
    >
      <div>
        <div
          className={`relative w-full ${
            isDeal ? 'h-52 mb-space-md' : 'h-48 mb-space-sm'
          } rounded-2xl overflow-hidden bg-surface-container-low`}
        >
          <img
            src={product.image}
            alt={product.alt || product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {product.discountBadge && (
            <span className="absolute top-3 left-3 bg-error text-on-error font-label-caps text-label-caps uppercase px-2.5 py-1 rounded-full font-bold shadow-sm">
              {product.discountBadge}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-3 right-3 ${
              isDeal ? 'w-9 h-9' : 'w-8 h-8'
            } rounded-full bg-surface-container-lowest/80 backdrop-blur-md hover:text-error flex items-center justify-center transition-colors ${
              wishlisted ? 'text-error' : 'text-on-surface'
            }`}
          >
            <MaterialIcon
              name="favorite"
              className={isDeal ? 'text-[18px]' : 'text-[16px]'}
              filled={wishlisted}
            />
          </button>

          {product.stockBadge && (
            <div className="absolute bottom-2 left-2 bg-surface-container-lowest/90 px-2 py-0.5 rounded-full font-label-caps text-label-caps text-primary font-bold">
              {product.stockBadge}
            </div>
          )}

          {!product.stockBadge && product.badges && product.badges.length > 0 && (
            <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
              {product.badges.map((badge) => (
                <span
                  key={badge.label}
                  className={`${
                    BADGE_STYLES[badge.tone] || BADGE_STYLES.primary
                  } px-2 py-0.5 rounded-full font-label-caps text-[10px] font-bold`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {isDeal ? (
          <>
            {product.rating && (
              <div className="flex items-center gap-1 text-tertiary mb-1">
                <MaterialIcon name="star" className="text-[14px]" filled />
                <span className="font-label-md text-label-md font-bold text-on-surface">
                  {product.rating.toFixed(1)}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  ({product.reviews})
                </span>
                {product.tagBadge && (
                  <span
                    className={`ml-auto font-label-caps text-label-caps px-2 py-0.5 rounded-full ${
                      BADGE_STYLES[product.tagTone] || BADGE_STYLES.primary
                    }`}
                  >
                    {product.tagBadge}
                  </span>
                )}
              </div>
            )}
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold line-clamp-1">
              {product.title}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {product.subtitle}
            </p>
          </>
        ) : (
          <>
            <p className="font-label-caps text-label-caps uppercase text-secondary font-bold">
              {product.producer || product.origin || 'Verdant Partner'}
            </p>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold line-clamp-1">
              {product.title}
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {product.subtitle}
            </p>
          </>
        )}
      </div>

      <div
        className={`mt-space-md ${
          isDeal
            ? 'pt-space-sm border-t border-surface-container'
            : 'pt-space-xs'
        } flex items-center justify-between gap-2`}
      >
        <div>
          <div className="flex items-baseline gap-space-xs">
            <span className="font-headline-md text-headline-md font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="font-body-sm text-body-sm line-through text-on-surface-variant">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {product.saveText && (
            <span className="font-label-caps text-label-caps text-secondary font-bold">
              {product.saveText}
            </span>
          )}
        </div>

        <div className="flex items-center">
          {qty > 0 ? (
            <div className="flex items-center gap-2 bg-surface-container-lowest border border-primary px-2 py-1 rounded-full shadow-sm">
              <button
                type="button"
                onClick={() => updateCartQty(product.id, -1)}
                aria-label="Decrease quantity"
                className="w-6 h-6 rounded-full bg-surface-container-low hover:bg-surface-container text-primary font-bold flex items-center justify-center transition-colors"
              >
                -
              </button>
              <span className="font-label-md text-label-md font-bold px-1 text-primary">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => updateCartQty(product.id, 1)}
                aria-label="Increase quantity"
                className="w-6 h-6 rounded-full bg-primary text-on-primary hover:bg-primary-container font-bold flex items-center justify-center transition-colors"
              >
                +
              </button>
            </div>
          ) : isDeal ? (
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="px-space-md py-space-sm rounded-full bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md font-bold flex items-center gap-1 shadow-sm transition-all"
            >
              <MaterialIcon name="add" className="text-[16px]" />
              <span>Add</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="px-space-md py-space-xs rounded-full bg-surface-container hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md font-bold transition-all"
            >
              + Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
