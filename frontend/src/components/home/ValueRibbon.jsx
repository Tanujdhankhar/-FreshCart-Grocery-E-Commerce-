import React from 'react';
import MaterialIcon from '../common/MaterialIcon';

const VALUE_PILLARS = [
  {
    icon: 'ac_unit',
    bgClass: 'bg-primary-fixed text-on-primary-fixed',
    title: 'Cold-Chain Guaranteed',
    subtitle: 'Under 38°F all transit',
  },
  {
    icon: 'verified',
    bgClass: 'bg-secondary-fixed text-on-secondary-fixed',
    title: '100% Organic Sourced',
    subtitle: 'Zero pesticides or GMOs',
  },
  {
    icon: 'recycling',
    bgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Zero-Plastic Tote',
    subtitle: 'Returnable cotton bins',
  },
  {
    icon: 'electric_moped',
    bgClass: 'bg-surface-container-high text-primary',
    title: '15-Min Express Slot',
    subtitle: 'Electric micro-hubs',
  },
];

export default function ValueRibbon() {
  return (
    <section className="w-full bg-surface-container-low py-space-sm px-gutter">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-space-md">
        {VALUE_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="flex items-center gap-space-sm p-space-xs rounded-xl bg-surface-container-lowest shadow-sm"
          >
            <div
              className={`w-10 h-10 rounded-full ${pillar.bgClass} flex items-center justify-center shrink-0`}
            >
              <MaterialIcon name={pillar.icon} className="text-[20px]" />
            </div>
            <div className="min-w-0">
              <p className="font-label-md text-label-md text-on-surface truncate">
                {pillar.title}
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                {pillar.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
