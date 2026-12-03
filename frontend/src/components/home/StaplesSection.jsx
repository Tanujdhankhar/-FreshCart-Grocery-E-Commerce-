import React, { useState } from 'react';
import { STAPLE_PRODUCTS } from '../../data/catalog';
import ProductCard from '../common/ProductCard';

const STAPLE_TABS = [
  { id: 'all', label: 'All Staples' },
  { id: 'produce', label: 'Seasonal Produce' },
  { id: 'dairy', label: 'Dairy & Pasture Eggs' },
  { id: 'pantry', label: 'Artisan Pantry' },
  { id: 'snacks', label: 'Pure Snacks' },
];

export default function StaplesSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts =
    activeTab === 'all'
      ? STAPLE_PRODUCTS
      : STAPLE_PRODUCTS.filter((p) => p.stapleCat === activeTab);

  return (
    <section className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
              Pantry &amp; Fresh Essentials
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
              Top Reordered Staples
            </h2>
          </div>

          <div className="flex items-center gap-space-xs overflow-x-auto pb-1 scrollbar-none">
            {STAPLE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-space-md py-2 rounded-full font-label-md text-label-md transition-all whitespace-nowrap ${
                    isActive
                      ? 'font-bold bg-primary text-on-primary shadow-sm'
                      : 'font-semibold bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-space-lg">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="staple" />
          ))}
        </div>
      </div>
    </section>
  );
}
