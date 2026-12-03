import React from 'react';
import MaterialIcon from '../components/common/MaterialIcon';

const FAQS = [
  {
    icon: 'ac_unit',
    q: 'How does the Cold-Chain Guarantee work?',
    a: 'All produce, dairy, and pasture proteins travel from regional micro-farms to our electric micro-hubs and your doorstep strictly under 38°F.',
  },
  {
    icon: 'electric_moped',
    q: 'Which areas support 15-Minute Express Delivery?',
    a: 'Express e-cargo delivery is active across Brooklyn (11201, 11231, 11249) and Lower Manhattan (10013), with 14.8 min average transit.',
  },
  {
    icon: 'recycling',
    q: 'How do I return my Zero-Plastic Cotton Tote?',
    a: 'Leave your empty cotton crate and glass milk bottles on your doorstep before your next morning courier arrives—our riders collect and sanitize them automatically.',
  },
];

export default function HelpPage() {
  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-5xl mx-auto space-y-space-xl">
        <div className="rounded-3xl bg-surface-container-low p-space-xl">
          <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
            Customer Care Concierge
          </span>
          <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
            Help Center &amp; Cold-Chain Standards
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Everything you need to know about our 15-minute electric micro-hub
            deliveries, zero-plastic returns, and organic certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-3xl bg-surface-container-lowest p-space-lg shadow-sm space-y-space-sm"
            >
              <div className="w-11 h-11 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                <MaterialIcon name={item.icon} className="text-[22px]" />
              </div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                {item.q}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
