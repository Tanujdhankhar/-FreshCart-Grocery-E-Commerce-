import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AISLE_CARDS } from '../../data/catalog';
import MaterialIcon from '../common/MaterialIcon';

export default function AisleExplorer() {
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  return (
    <section
      id="aisles-section"
      className="w-full px-gutter py-space-lg bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-space-lg">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
              Aisle Explorer
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs font-bold">
              Browse Our Organic Aisles
            </h2>
          </div>

          <div className="flex items-center gap-space-xs mt-space-sm sm:mt-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll aisles left"
              className="w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container flex items-center justify-center shadow-sm"
            >
              <MaterialIcon name="chevron_left" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll aisles right"
              className="w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container flex items-center justify-center shadow-sm"
            >
              <MaterialIcon name="chevron_right" className="text-[18px]" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-space-md overflow-x-auto pb-space-sm scrollbar-none"
        >
          {AISLE_CARDS.map((aisle) => (
            <Link
              key={aisle.id}
              to={`/aisles/${aisle.slug}`}
              className="group flex flex-col items-center p-space-md rounded-2xl bg-surface-container-lowest hover:bg-surface-container-high transition-all shadow-sm hover:shadow-md text-center"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mb-space-sm shadow-inner group-hover:scale-110 transition-transform">
                <img
                  src={aisle.image}
                  alt={aisle.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-label-md text-label-md font-bold text-on-surface group-hover:text-primary transition-colors">
                {aisle.title}
              </span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">
                {aisle.count}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
