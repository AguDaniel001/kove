import React from "react";
import type { Product, ViewMode } from "../../types";
import { LandingHero } from "./components/LandingHero";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { HowItWorks } from "./components/HowItWorks";
import { LandingFooter } from "./components/LandingFooter";

interface LandingPageProps {
  onNavigate: (view: ViewMode) => void;
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  featuredProducts,
  onSelectProduct,
}) => {
  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      <LandingHero onNavigate={onNavigate} />
      <FeaturedProducts
        featuredProducts={featuredProducts}
        onSelectProduct={onSelectProduct}
        onNavigate={onNavigate}
      />
      <HowItWorks />
      <LandingFooter onNavigate={onNavigate} />
    </div>
  );
};
