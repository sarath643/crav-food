import { Button } from '@/components/ui/button';

import Link from 'next/link';
import HeroSection from '@/components/sections/hero-section';
import FeaturesSection from '@/components/sections/featured-section';
import FeaturedItemSection from '@/components/sections/featured-item-section';
import CTASection from '@/components/sections/cta-section';

export default function HomePage() {
  return (
    <div className='min-h-screen'>
      {/* Hero Section */}

      <HeroSection />

      {/* Features Section */}

      <FeaturesSection />

      {/* Featured Items Section */}

      <FeaturedItemSection />

      {/* CTA Section */}

      <CTASection />
    </div>
  );
}
