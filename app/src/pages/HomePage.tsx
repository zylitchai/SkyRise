import HeroSection from '@/sections/HeroSection';
import DiscoverSection from '@/sections/DiscoverSection';
import ExploreSection from '@/sections/ExploreSection';
import ModernSpacesSection from '@/sections/ModernSpacesSection';
import ProcessSection from '@/sections/ProcessSection';
import TransformationsSection from '@/sections/TransformationsSection';
import StyleRoundupSection from '@/sections/StyleRoundupSection';
import CoreSection from '@/sections/CoreSection';
import ClosingSection from '@/sections/ClosingSection';
import ContactFormSection from '@/sections/ContactFormSection';

export default function HomePage() {
  return (
    <div className="bg-warm-stone">
      <HeroSection />
      <DiscoverSection />
      <ExploreSection />
      <ModernSpacesSection />
      <ProcessSection />
      <TransformationsSection />
      <StyleRoundupSection />
      <CoreSection />
      <ClosingSection />
      <ContactFormSection />
    </div>
  );
}
