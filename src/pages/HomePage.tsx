import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CategoryCarousel } from '../components/home/CategoryCarousel';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { TilesShowcase } from '../components/home/TilesShowcase';
import { MarbleShowcase } from '../components/home/MarbleShowcase';
import { BathroomShowroom } from '../components/home/BathroomShowroom';
import { KitchenShowroom } from '../components/home/KitchenShowroom';
import { PlywoodLaminatesSection } from '../components/home/PlywoodLaminatesSection';
import { BrandsSection } from '../components/home/BrandsSection';
import { InspirationSection } from '../components/home/InspirationSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <CategoryCarousel />
      <FeaturedCollections />
      <TilesShowcase />
      <MarbleShowcase />
      <BathroomShowroom />
      <KitchenShowroom />
      <PlywoodLaminatesSection />
      <BrandsSection />
      <InspirationSection />
      <WhyChooseUs />
    </div>
  );
};
