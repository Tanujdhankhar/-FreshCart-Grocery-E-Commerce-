import React, { useEffect, useState } from 'react';
import { FLASH_DEALS } from '../../data/catalog';
import MaterialIcon from '../common/MaterialIcon';
import ProductCard from '../common/ProductCard';

export default function FlashDealsSection() {
  const [totalSeconds, setTotalSeconds] = useState(6 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const id = setInterval(() => {
      setTotalSeconds((prev) => (prev <= 1 ? 7 * 3600 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');

  return (
    <section id="flash-deals" className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Real-Time Countdown */}
        <div className="p-space-lg rounded-3xl bg-gradient-to-r from-primary via-primary-container to-secondary text-on-primary mb-space-lg shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
          <div>
            <div className="flex items-center gap-space-xs text-secondary-fixed mb-1">
              <MaterialIcon name="bolt" className="text-[20px]" />
              <span className="font-label-caps text-label-caps uppercase tracking-widest font-bold">
                Limited Harvest Drops
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-primary font-bold">
              Flash Deals of the Day
            </h2>
            <p className="font-body-md text-body-md text-on-primary-container">
              Deeply discounted regional lots directly from peak morning yield.
            </p>
          </div>

          <div className="flex items-center gap-space-sm bg-surface-container-lowest/15 backdrop-blur-md px-space-md py-space-sm rounded-2xl">
            <span className="font-label-md text-label-md uppercase tracking-wider text-secondary-fixed font-semibold mr-2">
              Deals End In:
            </span>
            <div className="flex items-center gap-space-xs text-center font-bold">
              <div className="bg-surface-container-lowest text-primary px-space-sm py-1 rounded-xl shadow-inner min-w-[44px]">
                <span className="font-headline-sm text-headline-sm">{hrs}</span>
                <span className="block font-label-caps text-[10px] uppercase text-on-surface-variant">
                  Hrs
                </span>
              </div>
              <span className="font-headline-sm text-on-primary">:</span>
              <div className="bg-surface-container-lowest text-primary px-space-sm py-1 rounded-xl shadow-inner min-w-[44px]">
                <span className="font-headline-sm text-headline-sm">{mins}</span>
                <span className="block font-label-caps text-[10px] uppercase text-on-surface-variant">
                  Min
                </span>
              </div>
              <span className="font-headline-sm text-on-primary">:</span>
              <div className="bg-surface-container-lowest text-primary px-space-sm py-1 rounded-xl shadow-inner min-w-[44px]">
                <span className="font-headline-sm text-headline-sm">{secs}</span>
                <span className="block font-label-caps text-[10px] uppercase text-on-surface-variant">
                  Sec
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Deals Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {FLASH_DEALS.map((deal) => (
            <ProductCard key={deal.id} product={deal} variant="deal" />
          ))}
        </div>
      </div>
    </section>
  );
}
