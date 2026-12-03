import React from 'react';
import { REVIEWS } from '../../data/catalog';
import MaterialIcon from '../common/MaterialIcon';

export default function ReviewsSection() {
  return (
    <section className="w-full px-gutter py-space-xl bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
            Soil to Table Circle
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold mt-space-xs">
            Loved by Chefs, Trusted by Connoisseurs
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Hear from the neighborhood home cooks and Michelin starred
            restaurants cooking with our morning deliveries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-space-lg rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center text-tertiary mb-space-sm">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <MaterialIcon
                      key={idx}
                      name="star"
                      className="text-[18px]"
                      filled
                    />
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface italic mb-space-md">
                  {review.quote}
                </p>
              </div>
              <div className="flex items-center gap-space-sm pt-space-sm border-t border-surface-container">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-label-md text-label-md font-bold text-on-surface">
                    {review.author}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {review.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
