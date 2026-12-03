import React from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENT_EXTRAS, HERO_IMAGES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

export default function SpecialtyBanners() {
  const { addToCart } = useStore();
  const mealKit = DEPARTMENT_EXTRAS.find((p) => p.id === 'meal-kit-1');

  return (
    <section className="w-full px-gutter py-space-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-space-xl">
        {/* Banner 1: Regenerative Provenance & QR Traceability */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg bg-surface-container p-space-xl flex flex-col justify-between min-h-[380px]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply"
            role="img"
            aria-label="Lush green organic regenerative farm rows with rich dark compost soil"
            style={{ backgroundImage: `url('${HERO_IMAGES.microFarmsBanner}')` }}
          />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest text-primary font-label-caps text-label-caps font-bold uppercase tracking-wider mb-space-sm shadow-sm">
              <MaterialIcon name="qr_code_scanner" className="text-[16px]" />
              <span>Batch Traceability 3.0</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-primary font-bold max-w-sm">
              From Our Local Regenerative Micro-Farms
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-md">
              Every crate includes an auditable digital passport detailing soil
              mineral density, harvest timestamp, and carbon capture telemetry.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-space-md pt-space-lg">
            <div className="flex items-center gap-space-sm bg-surface-container-lowest/90 backdrop-blur-md p-space-sm rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary font-bold">
                <MaterialIcon name="satellite_alt" className="text-[24px]" />
              </div>
              <div>
                <p className="font-label-md text-label-md font-bold text-on-surface">
                  Black Willow Micro-Farm
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Columbia County, NY • 42mi away
                </p>
              </div>
            </div>
            <Link
              to="/traceability"
              className="px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold hover:bg-primary-container transition-colors shadow-sm"
            >
              Meet Our 18 Growers
            </Link>
          </div>
        </div>

        {/* Banner 2: Chef-Curated Organic Meal Kits */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg bg-tertiary-fixed p-space-xl flex flex-col justify-between min-h-[380px]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply"
            role="img"
            aria-label="Overhead shot of chef-curated gourmet meal kit prep ingredients neatly organized"
            style={{ backgroundImage: `url('${HERO_IMAGES.mealKitsBanner}')` }}
          />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest text-tertiary font-label-caps text-label-caps font-bold uppercase tracking-wider mb-space-sm shadow-sm">
              <MaterialIcon name="restaurant" className="text-[16px]" />
              <span>Michelin Alum Designed</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-on-tertiary-fixed font-bold max-w-sm">
              Chef-Curated Organic 20-Min Meal Kits
            </h3>
            <p className="font-body-md text-body-md text-on-tertiary-fixed max-w-md mt-2">
              Peeled, trimmed, and pre-portioned gourmet weeknight dinners. Zero
              food waste with zero synthetic additives.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-space-md pt-space-lg">
            <div className="flex items-center gap-space-xs">
              <span className="font-headline-md text-headline-md font-bold text-tertiary">
                $11.50
              </span>
              <span className="font-body-md text-body-md text-on-tertiary-fixed">
                / portion avg.
              </span>
            </div>
            <button
              type="button"
              onClick={() => mealKit && addToCart(mealKit, true)}
              className="px-space-lg py-space-sm rounded-full bg-tertiary-container text-on-primary font-label-md text-label-md font-bold hover:bg-tertiary transition-colors shadow-sm"
            >
              Explore 14 Weekly Menus
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
