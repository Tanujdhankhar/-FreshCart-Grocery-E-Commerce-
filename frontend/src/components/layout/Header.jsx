import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BRAND_LOGO_URL, DEPARTMENT_NAV, USER_PROFILE } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import MaterialIcon from '../common/MaterialIcon';

const DELIVERY_ZONES = [
  'Brooklyn, NY 11201',
  'Manhattan, NY 10013',
  'Williamsburg, NY 11249',
  'Cobble Hill, NY 11231',
];

export default function Header() {
  const {
    wishlistIds,
    totalItems,
    subtotal,
    deliveryLocation,
    setDeliveryLocation,
    searchQuery,
    setSearchQuery,
    searchCategory,
    setSearchCategory,
    setIsCartDrawerOpen,
  } = useStore();

  const navigate = useNavigate();
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const [departmentsOpen, setDepartmentsOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/aisles/all');
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      {/* Top Announcement Ribbon */}
      <div className="bg-primary text-on-primary py-space-xs px-gutter">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-label-md text-label-md">
          <div className="flex items-center gap-space-sm mx-auto md:mx-0">
            <MaterialIcon name="eco" className="text-secondary-fixed text-[18px]" />
            <span>Free cold-chain delivery on orders over $45</span>
            <span className="opacity-40 hidden md:inline">•</span>
            <span className="hidden md:inline">100% Certified Organic</span>
            <span className="opacity-40 hidden lg:inline">•</span>
            <span className="hidden lg:inline">
              15-Minute Express Delivery in selected areas
            </span>
          </div>
          <div className="hidden md:flex items-center gap-space-md">
            <Link
              className="hover:text-secondary-fixed transition-colors"
              to="/traceability"
            >
              Traceability Hub
            </Link>
            <span className="opacity-40">•</span>
            <Link
              className="hover:text-secondary-fixed transition-colors"
              to="/help"
            >
              Help Center
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="bg-surface-container-lowest/95 backdrop-blur-xl border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-gutter h-20 flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-lg">
            <Link className="flex items-center gap-space-sm group" to="/">
              <img
                alt="Verdant Market Logo"
                className="h-8 w-auto object-contain"
                src={BRAND_LOGO_URL}
              />
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">
                Verdant Market
              </span>
            </Link>

            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setLocationMenuOpen((prev) => !prev)}
                className="flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-surface-container-low hover:bg-surface-container transition-colors text-left"
              >
                <MaterialIcon name="distance" className="text-secondary text-[20px]" />
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                    Deliver to
                  </span>
                  <span className="font-label-md text-label-md text-on-surface font-semibold">
                    {deliveryLocation}
                  </span>
                </div>
                <MaterialIcon
                  name="expand_more"
                  className="text-on-surface-variant text-[18px] ml-space-xs"
                />
              </button>

              {locationMenuOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-surface-container-lowest shadow-xl border border-surface-container p-space-sm z-50">
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase px-space-sm py-1">
                    Select Cold-Chain Zone
                  </p>
                  {DELIVERY_ZONES.map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => {
                        setDeliveryLocation(zone);
                        setLocationMenuOpen(false);
                      }}
                      className={`w-full text-left px-space-sm py-2 rounded-xl font-label-md text-label-md transition-colors flex items-center justify-between ${
                        deliveryLocation === zone
                          ? 'bg-primary-fixed text-on-primary-fixed font-bold'
                          : 'hover:bg-surface-container-low text-on-surface'
                      }`}
                    >
                      <span>{zone}</span>
                      {deliveryLocation === zone && (
                        <MaterialIcon name="check" className="text-[16px]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-2xl mx-space-md hidden md:block"
          >
            <div className="relative flex items-center bg-surface-container-low rounded-full px-space-sm py-1 shadow-inner focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface-container-lowest transition-all">
              <div className="flex items-center pl-space-sm pr-space-xs">
                <select
                  aria-label="Search category"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="bg-transparent font-label-md text-label-md text-on-surface-variant focus:outline-none cursor-pointer pr-space-xs"
                >
                  <option>All Categories</option>
                  <option>Organic Produce</option>
                  <option>Artisanal Dairy</option>
                  <option>Grass-Fed Meats</option>
                  <option>Pantry &amp; Staples</option>
                  <option>Cold-Pressed Juices</option>
                </select>
                <div className="h-4 w-[1px] bg-outline-variant mx-space-xs" />
              </div>
              <div className="flex-1 flex items-center pr-space-md">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search heirloom tomatoes, sourdough, raw milk..."
                  className="w-full bg-transparent border-0 px-space-xs py-space-xs font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search products"
                  className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-primary-container transition-colors shrink-0"
                >
                  <MaterialIcon name="search" className="text-[18px]" />
                </button>
              </div>
            </div>
          </form>

          {/* Right User Actions */}
          <div className="flex items-center gap-space-md">
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-space-sm text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
            >
              <MaterialIcon name="favorite" className="text-[24px]" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-error text-on-error rounded-full font-label-caps text-[10px] flex items-center justify-center font-bold">
                {wishlistIds.length}
              </span>
            </Link>

            <Link
              to="/account"
              className="hidden sm:flex items-center gap-space-sm p-space-xs rounded-full hover:bg-surface-container-low transition-colors"
            >
              <img
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
                src={USER_PROFILE.avatar}
              />
              <div className="hidden lg:flex flex-col text-left pr-space-sm">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                  Welcome
                </span>
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {USER_PROFILE.name}
                </span>
              </div>
            </Link>

            <Link
              to="/cart"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey) return;
              }}
              className="flex items-center gap-space-sm bg-primary-container hover:bg-primary text-on-primary px-space-md py-space-sm rounded-full transition-all shadow-[0_4px_16px_-2px_rgba(22,101,52,0.18)]"
            >
              <MaterialIcon name="shopping_bag" className="text-[20px]" />
              <div className="flex flex-col text-left">
                <span className="font-label-caps text-label-caps text-on-primary-container uppercase">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
                <span className="font-label-md text-label-md font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Department Sub-Navigation Bar */}
      <div className="bg-surface-container-lowest shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-gutter h-12 flex items-center justify-between overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-space-lg shrink-0">
            <button
              type="button"
              onClick={() => {
                setDepartmentsOpen((prev) => !prev);
                navigate('/aisles/all');
              }}
              className="flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-secondary transition-colors pr-space-md border-r border-surface-container"
            >
              <MaterialIcon name="menu" className="text-[20px]" />
              <span>All Departments</span>
            </button>

            <nav className="flex items-center gap-space-lg shrink-0">
              {DEPARTMENT_NAV.map((dept) => {
                const to = dept.isDeals ? '/deals' : `/aisles/${dept.slug}`;
                return (
                  <NavLink
                    key={dept.slug}
                    to={to}
                    className={({ isActive }) =>
                      `font-label-md text-label-md transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-primary font-bold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`
                    }
                  >
                    {dept.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:flex items-center pl-space-md shrink-0">
            <Link
              to="/deals"
              className="flex items-center gap-space-xs px-space-md py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full font-label-caps text-label-caps hover:bg-tertiary-fixed-dim transition-colors"
            >
              <MaterialIcon name="bolt" className="text-[16px]" />
              <span>Up to 40% Off Harvest Week</span>
            </Link>
          </div>
        </div>

        {/* Mobile Quick Search when needed */}
        {departmentsOpen && (
          <div className="md:hidden bg-surface-container-low px-gutter py-space-sm border-t border-surface-container flex items-center justify-between gap-2">
            <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search organic groceries..."
                className="flex-1 bg-surface-container-lowest rounded-full px-space-md py-1.5 font-body-sm text-body-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-space-md py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md"
              >
                Go
              </button>
            </form>
            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              className="px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps font-bold"
            >
              Tote ({totalItems})
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
