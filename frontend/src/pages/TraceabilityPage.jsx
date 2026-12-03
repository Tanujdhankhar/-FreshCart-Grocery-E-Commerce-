import React from 'react';
import { HERO_IMAGES } from '../data/catalog';
import MaterialIcon from '../components/common/MaterialIcon';

const GROWERS = [
  {
    farm: 'Black Willow Micro-Farm',
    location: 'Columbia County, NY • 42mi away',
    harvest: '5:00 AM Pick • 36°F Transit',
    specialty: 'Heirloom vine tomatoes, culinary herbs, early greens',
  },
  {
    farm: 'Hudson Valley Pastures',
    location: 'Dutchess County, NY • 58mi away',
    harvest: '4:30 AM Bottling • 34°F Transit',
    specialty: 'A2 grass-fed cream-top milk, cultured Normandy butter',
  },
  {
    farm: 'Echo Creek Farm',
    location: 'Ulster County, NY • 64mi away',
    harvest: '5:15 AM Hydro-Cooled • 35°F Transit',
    specialty: 'Tuscan Lacinato kale, spring brassicas, living lettuces',
  },
];

export default function TraceabilityPage() {
  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto space-y-space-xl">
        <div className="relative rounded-3xl overflow-hidden bg-surface-container p-space-xl shadow-md">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-multiply"
            style={{ backgroundImage: `url('${HERO_IMAGES.microFarmsBanner}')` }}
          />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest text-primary font-label-caps text-label-caps font-bold uppercase mb-space-sm">
              <MaterialIcon name="qr_code_scanner" className="text-[16px]" />
              <span>Batch Traceability 3.0</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary font-bold">
              Soil-to-Table Provenance &amp; Micro-Farm Telemetry
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">
              Every Verdant Market crate carries a digital passport logging
              harvest timestamp, soil mineral density, and continuous
              under-38°F cold-chain telemetry.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {GROWERS.map((g) => (
            <div
              key={g.farm}
              className="rounded-3xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-sm"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                <MaterialIcon name="satellite_alt" className="text-[22px]" />
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                {g.farm}
              </h2>
              <p className="font-label-caps text-label-caps text-secondary font-bold">
                {g.location}
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {g.specialty}
              </p>
              <div className="pt-2 border-t border-surface-container font-label-md text-label-md text-primary font-semibold">
                {g.harvest}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
