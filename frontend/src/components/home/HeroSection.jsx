import React, { useEffect, useState } from 'react';
import { FLASH_DEALS, HERO_IMAGES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

export default function HeroSection() {
  const { addToCart } = useStore();
  const [slotSeconds, setSlotSeconds] = useState(41 * 60 + 24);

  useEffect(() => {
    const id = setInterval(() => {
      setSlotSeconds((prev) => (prev <= 1 ? 45 * 60 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mins = Math.floor(slotSeconds / 60);
  const secs = slotSeconds % 60;

  return (
    <section className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
        {/* Hero Copy Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed mb-space-md shadow-sm">
            <MaterialIcon name="verified_user" className="text-[18px]" />
            <span className="font-label-caps text-label-caps uppercase tracking-wider">
              100% Certified Organic &amp; Non-GMO
            </span>
          </div>

          <h1 className="font-display-hero text-display-hero-mobile sm:text-display-hero text-on-surface tracking-tight leading-none mb-space-md">
            Farm-Fresh Organic Food, Delivered to Your Doorstep in{' '}
            <span className="text-primary underline decoration-secondary-fixed decoration-4 underline-offset-8">
              15 Minutes
            </span>
            .
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-space-xl">
            Harvested at 5:00 AM from micro-regional biodynamic farms. Sorted
            with hyper-hygienic precision and couriered via
            temperature-controlled e-cargo fleet directly to your kitchen.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-space-md w-full sm:w-auto mb-space-xl">
            <a
              href="#aisles-section"
              className="w-full sm:w-auto px-space-xl py-space-md rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold shadow-lg hover:bg-primary-container transition-all flex items-center justify-center gap-space-sm group"
            >
              <span>Shop Fresh Harvest</span>
              <MaterialIcon
                name="arrow_forward"
                className="text-[20px] group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#flash-deals"
              className="w-full sm:w-auto px-space-xl py-space-md rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg font-bold shadow-md hover:bg-surface-container transition-all flex items-center justify-center gap-space-sm"
            >
              <MaterialIcon name="bolt" className="text-[20px] text-tertiary" />
              <span>View Flash Deals (-45%)</span>
            </a>
          </div>

          {/* Social Proof Stats Bar */}
          <div className="w-full p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="flex -space-x-3">
                {HERO_IMAGES.avatars.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt="Verified Verdant Market customer"
                    className="w-10 h-10 rounded-full object-cover shadow-sm"
                  />
                ))}
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center font-bold shadow-sm">
                  +28k
                </div>
              </div>
              <div>
                <div className="flex items-center text-tertiary">
                  <MaterialIcon name="star" className="text-[16px]" filled />
                  <MaterialIcon name="star" className="text-[16px]" filled />
                  <MaterialIcon name="star" className="text-[16px]" filled />
                  <MaterialIcon name="star" className="text-[16px]" filled />
                  <MaterialIcon name="star_half" className="text-[16px]" filled />
                  <span className="font-label-md text-label-md font-bold text-on-surface ml-1">
                    4.9/5
                  </span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  28,400+ Verified Epicures
                </span>
              </div>
            </div>

            <div className="h-8 w-[1px] bg-surface-container hidden sm:block" />

            <div className="flex items-center gap-space-sm text-left">
              <MaterialIcon name="speed" className="text-secondary text-[28px]" />
              <div>
                <p className="font-label-md text-label-md font-bold text-on-surface">
                  14.8 Min Avg. Transit
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Cold-storage micro hubs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual Column (5 cols) */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-container-lowest">
            <div
              className="w-full h-[480px] bg-cover bg-center"
              role="img"
              aria-label="Stunning editorial culinary still life of dewy organic ruby strawberries, vibrant red heirloom tomatoes on the vine, rustic sourdough bread, and fresh rosemary bathed in gentle morning sunlight"
              style={{ backgroundImage: `url('${HERO_IMAGES.montage}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent" />
            </div>

            {/* Interactive Price Pin 1: Strawberries */}
            <button
              type="button"
              onClick={() => addToCart(FLASH_DEALS[0], true)}
              className="absolute top-12 left-8 bg-surface-container-lowest/90 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-lg flex items-center gap-space-xs cursor-pointer hover:scale-105 transition-transform"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping" />
              <span className="font-label-md text-label-md font-bold text-primary">
                Driscoll&apos;s Ruby Berry
              </span>
              <span className="font-label-caps text-label-caps bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded-full">
                $3.99/lb
              </span>
            </button>

            {/* Interactive Price Pin 2: Tomatoes */}
            <div className="absolute top-44 right-8 bg-surface-container-lowest/90 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-lg flex items-center gap-space-xs cursor-pointer hover:scale-105 transition-transform">
              <MaterialIcon
                name="nutrition"
                className="text-[16px] text-tertiary"
              />
              <span className="font-label-md text-label-md font-bold text-on-surface">
                Heirloom Vine
              </span>
              <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full">
                Harvested 4h ago
              </span>
            </div>

            {/* Bottom Card Glass Banner */}
            <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-xl p-space-md rounded-2xl shadow-xl flex items-center justify-between">
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <MaterialIcon name="timer" className="text-[24px]" />
                </div>
                <div>
                  <span className="font-label-caps text-label-caps text-secondary uppercase font-bold tracking-wider">
                    Fast Courier Slot
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">
                    Closes in {mins}m {String(secs).padStart(2, '0')}s
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Guaranteed delivery by 12:30 PM
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Quick add Driscoll's Strawberries"
                onClick={() => addToCart(FLASH_DEALS[0], true)}
                className="w-10 h-10 rounded-full bg-primary-container text-on-primary hover:bg-primary flex items-center justify-center shadow-md transition-all active:scale-90"
              >
                <MaterialIcon name="add_shopping_cart" className="text-[20px]" />
              </button>
            </div>
          </div>

          {/* Floating Badge Overlap */}
          <div className="absolute -top-4 -right-4 bg-tertiary-fixed text-on-tertiary-fixed p-space-md rounded-2xl shadow-xl max-w-[200px] hidden sm:flex items-center gap-space-sm rotate-2 hover:rotate-0 transition-transform">
            <MaterialIcon
              name="energy_savings_leaf"
              className="text-[32px] text-tertiary"
            />
            <div className="text-left">
              <p className="font-label-caps text-label-caps uppercase font-bold">
                100% Carbon Neutral
              </p>
              <p className="font-body-sm text-body-sm font-semibold">
                Zero-emission transport
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
