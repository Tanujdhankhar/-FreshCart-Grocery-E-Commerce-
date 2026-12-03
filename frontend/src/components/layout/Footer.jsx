import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email address to join the Harvest Club.');
      return;
    }
    showToast(`Welcome to the Harvest Club! $15 credit sent to ${email}.`);
    setEmail('');
  };

  return (
    <footer className="w-full bg-surface-container-low mt-space-xl border-t border-surface-container">
      {/* Newsletter Strip */}
      <div className="bg-surface-container py-space-xl">
        <div className="max-w-7xl mx-auto px-gutter flex flex-col md:flex-row items-center justify-between gap-space-lg">
          <div className="max-w-md">
            <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-wider">
              Join the Harvest Club
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface mt-space-xs">
              Receive $15 off your first botanical delivery
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Weekly curated farm guides, seasonal availability forecasts, and
              exclusive harvest reservations.
            </p>
          </div>

          <div className="w-full md:w-auto flex-1 max-w-md">
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-space-xs bg-surface-container-lowest p-1 rounded-full shadow-sm"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-space-md py-space-sm bg-transparent border-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
              <button
                type="submit"
                className="px-space-lg py-space-sm bg-primary text-on-primary hover:bg-primary-container rounded-full font-label-md text-label-md font-semibold transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
            <span className="block font-body-sm text-body-sm text-on-surface-variant mt-2 pl-space-md">
              No spam, ever. Unsubscribe anytime with one click.
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-gutter py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-space-sm mb-space-md">
              <img
                alt="Verdant Market Logo"
                className="h-8 w-auto object-contain"
                src={BRAND_LOGO_URL}
              />
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">
                Verdant Market
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-space-lg">
              Curating rare biodynamic produce, heritage grains, and regenerative
              agriculture provisions directly from regional micro-farms to your
              door.
            </p>
            <div className="flex items-center gap-space-md">
              {['public', 'forum', 'share', 'mail'].map((icon) => (
                <Link
                  key={icon}
                  to="/help"
                  className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-all"
                >
                  <MaterialIcon name={icon} className="text-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-md">
              Curated Aisles
            </h4>
            <ul className="space-y-space-sm">
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/aisles/produce"
                >
                  Heirloom Produce
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/aisles/dairy-bakery"
                >
                  Wildcrafted Dairy &amp; Eggs
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/aisles/pantry"
                >
                  Artisanal Pantry Goods
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/aisles/meat-seafood"
                >
                  Pasture-Raised Proteins
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/deals"
                >
                  Seasonal Harvest Specials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-md">
              Customer Care
            </h4>
            <ul className="space-y-space-sm">
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/help"
                >
                  Cold-Chain Guarantee
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/help"
                >
                  Express Delivery Zones
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/help"
                >
                  Packaging Return Program
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/help"
                >
                  Support Concierge
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/account"
                >
                  Order Tracking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-md">
              Provenance
            </h4>
            <ul className="space-y-space-sm">
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/traceability"
                >
                  Partner Micro-Farms
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/traceability"
                >
                  Soil Health Metrics
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/traceability"
                >
                  Carbon Neutral Fleet
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/traceability"
                >
                  B-Corp Certification
                </Link>
              </li>
              <li className="font-body-md text-body-md">
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors"
                  to="/help"
                >
                  Download Mobile App
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-space-xl pt-space-lg border-t border-surface-container flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex items-center flex-wrap gap-space-md text-on-surface-variant font-label-md text-label-md">
            <span className="flex items-center gap-1">
              <MaterialIcon name="lock" className="text-[18px] text-secondary" />
              256-Bit SSL Encrypted
            </span>
            <span className="opacity-30">|</span>
            <span>Verified Carbon-Neutral Delivery</span>
            <span className="opacity-30">|</span>
            <span>USDA Organic Certified Facility</span>
          </div>

          <div className="flex items-center gap-space-sm flex-wrap text-on-surface-variant font-label-caps text-label-caps">
            {['VISA', 'MC', 'AMEX', 'APPLE PAY', 'STRIPE', 'RAZORPAY'].map(
              (method) => (
                <span
                  key={method}
                  className="px-2 py-1 rounded bg-surface-container-lowest font-bold text-on-surface border border-outline-variant/30"
                >
                  {method}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-space-md text-center md:text-left text-on-surface-variant font-body-sm text-body-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <span>
            © 2025 Verdant Market Inc. All rights reserved. Crafted for epicurean
            living.
          </span>
          <div className="flex gap-space-md">
            <Link className="hover:text-primary transition-colors" to="/help">
              Privacy Policy
            </Link>
            <Link className="hover:text-primary transition-colors" to="/help">
              Terms of Service
            </Link>
            <Link
              className="hover:text-primary transition-colors"
              to="/traceability"
            >
              Sourcing Standards
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
