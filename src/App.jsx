import React, { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedCakes from './components/FeaturedCakes';
import CustomizationStudio from './components/CustomizationStudio';
import OrderingComparison from './components/OrderingComparison';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';

export default function App() {
  const [selectedFlavour, setSelectedFlavour] = useState('Rasmalai');
  const studioRef = useRef(null);

  const handleSelectFlavourFromCard = (flavourShortName) => {
    setSelectedFlavour(flavourShortName);
    studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-ivory text-chocolate">
      <Navbar />

      <main>
        <HeroSection />
        <FeaturedCakes onSelectFlavour={handleSelectFlavourFromCard} />
        <CustomizationStudio
          selectedFlavour={selectedFlavour}
          onFlavourChange={setSelectedFlavour}
          formRef={studioRef}
        />
        <OrderingComparison />
        <HowItWorks />
      </main>

      <Footer />

      {/* Floating Mobile Sticky CTA */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-chocolate/10 bg-ivory/95 px-4 pt-2.5 backdrop-blur-sm md:hidden">
        <a
          href="#customize"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-base font-medium text-ivory shadow-elevated transition-transform active:scale-[0.98]"
        >
          <Sparkles className="h-4 w-4 text-gold-soft" aria-hidden="true" />
          Customize Your Cake
        </a>
      </div>
    </div>
  );
}
