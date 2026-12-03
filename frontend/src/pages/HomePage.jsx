import React from 'react';
import ValueRibbon from '../components/home/ValueRibbon';
import HeroSection from '../components/home/HeroSection';
import AisleExplorer from '../components/home/AisleExplorer';
import FlashDealsSection from '../components/home/FlashDealsSection';
import SpecialtyBanners from '../components/home/SpecialtyBanners';
import StaplesSection from '../components/home/StaplesSection';
import ReviewsSection from '../components/home/ReviewsSection';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <ValueRibbon />
      <HeroSection />
      <AisleExplorer />
      <FlashDealsSection />
      <SpecialtyBanners />
      <StaplesSection />
      <ReviewsSection />
    </div>
  );
}
