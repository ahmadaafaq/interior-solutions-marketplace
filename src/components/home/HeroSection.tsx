import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Building2, ShieldCheck } from 'lucide-react';

interface Slide {
  id: string;
  tagline: string;
  title: string;
  subtitle: string;
  image: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  badge: string;
}

const HERO_SLIDES: Slide[] = [
  {
    id: 's1',
    badge: 'Flagship Collection 2026',
    tagline: 'ARCHITECTURAL SURFACES & MONOLITHIC SLABS',
    title: 'Create Spaces That Last Generations.',
    subtitle: 'Exhaustive portfolio of 1200x2400 mm Italian porcelain slabs, bookmatched Statuario marble, designer sanitaryware, and certified marine timber boards.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    primaryCtaText: 'Explore Porcelain Slabs',
    primaryCtaLink: '/tiles',
    secondaryCtaText: 'Request Project Quote',
    secondaryCtaLink: '/contact?tab=quote'
  },
  {
    id: 's2',
    badge: 'Direct Quarry Import',
    tagline: 'NATURAL STONE & EXOTIC ONYX',
    title: 'Pure Italian Statuario & Backlit Onyx Slabs.',
    subtitle: 'Direct gangsaw polished blocks from Carrara and Tuscan quarries, delivered with precision edge-profiling and site logistics.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
    primaryCtaText: 'View Marble Gallery',
    primaryCtaLink: '/marble-stone',
    secondaryCtaText: 'Schedule Yard Visit',
    secondaryCtaLink: '/contact'
  },
  {
    id: 's3',
    badge: 'Wellness & Sanitary Engineering',
    tagline: 'LUXURY BATHROOM SANCTUARIES',
    title: 'Rimless Ceramic. Thermostatic Precision.',
    subtitle: 'Partnering with Kohler, Grohe, Jaquar Artize, and Simpolo to engineer water-efficient master suites and powder rooms.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=85',
    primaryCtaText: 'Bathroom Showroom',
    primaryCtaLink: '/bathroom',
    secondaryCtaText: 'Download B2B Spec Sheet',
    secondaryCtaLink: '/products?category=Bathroom'
  }
];

export const HeroSection: React.FC = () => {
  const { navigate } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[82vh] min-h-[580px] max-h-[780px] bg-[#141517] overflow-hidden">
      {/* BACKGROUND IMAGE WITH SMOOTH TRANSITION */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover object-center"
          />
          {/* ARCHITECTURAL GRADIENT OVERLAYS */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141517] via-transparent to-black/40" />
        </div>
      ))}

      {/* HERO CONTENT CONTAINER */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-between py-12 sm:py-16 z-10">
        <div className="my-auto max-w-2xl space-y-6">
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-[#C2A379] px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{slide.badge}</span>
          </div>

          {/* TAGLINE */}
          <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#A6A9B0] uppercase">
            {slide.tagline}
          </p>

          {/* MAIN HEADING */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            {slide.title}
          </h1>

          {/* SUBTITLE */}
          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-xl">
            {slide.subtitle}
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={() => navigate(slide.primaryCtaLink)}
              className="bg-[#C2A379] hover:bg-[#b08e5e] text-[#141517] font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg shadow-xl transition-all flex items-center gap-2 hover:translate-x-1"
            >
              <span>{slide.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate(slide.secondaryCtaLink)}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg backdrop-blur-md transition-all flex items-center gap-2"
            >
              <span>{slide.secondaryCtaText}</span>
            </button>
          </div>
        </div>

        {/* BOTTOM CONTROLS & SLIDE INDICATORS */}
        <div className="flex items-center justify-between pt-6 border-t border-white/15 text-white/70 text-xs">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-8 bg-[#C2A379]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
