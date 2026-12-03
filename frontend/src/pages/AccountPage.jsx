import React from 'react';
import { Link } from 'react-router-dom';
import { USER_PROFILE } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import MaterialIcon from '../components/common/MaterialIcon';

const RECENT_ORDERS = [
  {
    id: 'VM-48219',
    date: 'Morning Delivery • 8:14 AM',
    items: 'Organic Hass Avocados, Farmhouse Sourdough Boule + 3 more',
    total: '$42.60',
    status: 'Delivered in 14 min',
  },
  {
    id: 'VM-47903',
    date: 'Nov 21 • 6:45 PM',
    items: 'Grass-Fed Whole Milk Cream-Top, Wildflower Raw Honey',
    total: '$28.99',
    status: 'Zero-Plastic Tote Returned',
  },
];

export default function AccountPage() {
  const { deliveryLocation, wishlistIds, totalItems } = useStore();

  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto space-y-space-xl">
        {/* Member Profile Card */}
        <div className="rounded-3xl bg-surface-container-lowest p-space-xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
          <div className="flex items-center gap-space-lg">
            <img
              src={USER_PROFILE.avatar}
              alt={USER_PROFILE.name}
              className="w-20 h-20 rounded-full object-cover shadow-md"
            />
            <div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps font-bold uppercase mb-2">
                <MaterialIcon name="verified" className="text-[14px]" />
                {USER_PROFILE.tier}
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">
                {USER_PROFILE.name}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {USER_PROFILE.address} • Active Zone: {deliveryLocation}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-space-sm">
            <Link
              to="/wishlist"
              className="px-space-lg py-space-sm rounded-full bg-surface-container-low hover:bg-surface-container font-label-md text-label-md font-bold text-on-surface"
            >
              Wishlist ({wishlistIds.length})
            </Link>
            <Link
              to="/cart"
              className="px-space-lg py-space-sm rounded-full bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-bold"
            >
              Harvest Tote ({totalItems})
            </Link>
          </div>
        </div>

        {/* Recent Deliveries */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
          <div className="lg:col-span-2 rounded-3xl bg-surface-container-lowest p-space-xl shadow-sm space-y-space-md">
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              Recent Cold-Chain Deliveries
            </h2>
            {RECENT_ORDERS.map((order) => (
              <div
                key={order.id}
                className="p-space-md rounded-2xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm"
              >
                <div>
                  <p className="font-label-caps text-label-caps text-secondary font-bold">
                    Order #{order.id} • {order.date}
                  </p>
                  <p className="font-label-md text-label-md text-on-surface font-bold mt-1">
                    {order.items}
                  </p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps font-bold">
                    {order.status}
                  </span>
                </div>
                <span className="font-headline-sm text-headline-sm font-bold text-primary">
                  {order.total}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-surface-container-low p-space-xl space-y-space-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Zero-Plastic Impact
            </h2>
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm">
              <p className="font-headline-lg text-headline-lg font-bold text-primary">
                24 Totes
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Returnable organic cotton crates cycled cleanly with zero
                single-use plastics.
              </p>
            </div>
            <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm">
              <p className="font-headline-lg text-headline-lg font-bold text-secondary">
                14.8 min
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Average electric micro-hub courier delivery time to{' '}
                {deliveryLocation}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
