import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ALL_PRODUCTS,
  DEPARTMENT_META,
  DEPARTMENT_NAV,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import MaterialIcon from '../components/common/MaterialIcon';

const SEARCH_CAT_TO_DEPT = {
  'Organic Produce': 'produce',
  'Artisanal Dairy': 'dairy-bakery',
  'Grass-Fed Meats': 'meat-seafood',
  'Pantry & Staples': 'pantry',
  'Cold-Pressed Juices': 'snacks-beverages',
  'Personal Care': 'personal-care',
};

export default function CategoryPage() {
  const { category = 'all' } = useParams();
  const { searchQuery, setSearchQuery, searchCategory } = useStore();
  const [sortBy, setSortBy] = useState('featured');

  const meta = DEPARTMENT_META[category] || DEPARTMENT_META.all;

  const products = useMemo(() => {
    let list = ALL_PRODUCTS;
    if (category !== 'all') {
      list = list.filter((p) => p.department === category);
    } else if (
      searchCategory !== 'All Categories' &&
      SEARCH_CAT_TO_DEPT[searchCategory]
    ) {
      list = list.filter(
        (p) => p.department === SEARCH_CAT_TO_DEPT[searchCategory]
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          (p.producer && p.producer.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, searchQuery, searchCategory, sortBy]);

  return (
    <div className="w-full px-gutter py-space-xl">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl bg-surface-container-low p-space-xl mb-space-xl flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
              {meta.eyebrow}
            </span>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
              {meta.title}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-2">
              {meta.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-space-sm">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-space-md py-2 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-bold flex items-center gap-1"
              >
                <span>Filter: &ldquo;{searchQuery}&rdquo;</span>
                <MaterialIcon name="close" className="text-[16px]" />
              </button>
            )}
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-space-md py-2 rounded-full bg-surface-container-lowest border border-outline-variant/40 font-label-md text-label-md text-on-surface focus:outline-none"
            >
              <option value="featured">Sort: Harvest Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Department Quick Switcher */}
        <div className="flex items-center gap-space-xs overflow-x-auto pb-space-md mb-space-lg scrollbar-none">
          <Link
            to="/aisles/all"
            className={`px-space-md py-2 rounded-full font-label-md text-label-md whitespace-nowrap transition-all ${
              category === 'all'
                ? 'bg-primary text-on-primary font-bold shadow-sm'
                : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container font-semibold'
            }`}
          >
            All Departments
          </Link>
          {DEPARTMENT_NAV.filter((d) => !d.isDeals).map((dept) => (
            <Link
              key={dept.slug}
              to={`/aisles/${dept.slug}`}
              className={`px-space-md py-2 rounded-full font-label-md text-label-md whitespace-nowrap transition-all ${
                category === dept.slug
                  ? 'bg-primary text-on-primary font-bold shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container font-semibold'
              }`}
            >
              {dept.label}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-lowest p-space-xl text-center shadow-sm">
            <MaterialIcon
              name="search_off"
              className="text-[48px] text-outline-variant mb-2"
            />
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              No matching organic items found
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-space-md">
              Try clearing your search filter or exploring another department.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-space-lg">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
