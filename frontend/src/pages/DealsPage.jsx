import React from 'react';
import FlashDealsSection from '../components/home/FlashDealsSection';
import { DEPARTMENT_EXTRAS } from '../data/catalog';
import ProductCard from '../components/common/ProductCard';
import MaterialIcon from '../components/common/MaterialIcon';

export default function DealsPage() {
  const harvestWeekItems = DEPARTMENT_EXTRAS.filter(
    (item) => item.discountBadge || item.department === 'deals'
  );

  return (
    <div className="flex flex-col w-full">
      <section className="w-full px-gutter pt-space-xl">
        <div className="max-w-7xl mx-auto rounded-3xl bg-tertiary-fixed text-on-tertiary-fixed p-space-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-sm">
          <div>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest text-tertiary font-label-caps text-label-caps font-bold uppercase mb-space-sm">
              <MaterialIcon name="bolt" className="text-[16px]" />
              <span>Harvest Week Specials</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg font-bold">
              Up to 40% Off Peak Morning Lots
            </h1>
            <p className="font-body-md text-body-md mt-1 max-w-xl">
              Direct micro-farm surplus and chef-curated 20-minute meal kits
              priced for zero food waste.
            </p>
          </div>
        </div>
      </section>

      <FlashDealsSection />

      <section className="w-full px-gutter pb-space-xl">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mb-space-lg">
            Chef Meal Kit Drops
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            {harvestWeekItems.map((item) => (
              <ProductCard key={item.id} product={item} variant="deal" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
