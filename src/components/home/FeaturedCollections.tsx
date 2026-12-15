import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Sparkles } from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="py-20 bg-white border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Architectural Edits</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
            Featured Design Collections
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-2">
            Engineered materials grouped by architectural style, tactile finish, and project typology.
          </p>
        </div>

        {/* ASYMMETRIC EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* LARGE LEFT SPOTLIGHT */}
          <div 
            onClick={() => navigate('/tiles')}
            className="md:col-span-7 group relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#141517] cursor-pointer border border-[#ECE9E2] shadow-sm hover:shadow-xl transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" 
              alt="Italian Vitrified Slabs"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 sm:p-10 flex flex-col justify-end text-white">
              <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold mb-1">
                Monolithic Surfaces
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
                1200x2400 mm Italian Porcelain Slabs
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-md line-clamp-2 mb-4">
                Continuous bookmatched veining, seamless joint aesthetics, and high-gloss diamond polish for master living halls and feature walls.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C2A379] group-hover:text-white transition-colors">
                <span>View Slab Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* TWO RIGHT CARDS */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div 
              onClick={() => navigate('/bathroom')}
              className="group relative rounded-2xl overflow-hidden flex-1 bg-[#141517] cursor-pointer border border-[#ECE9E2] shadow-sm hover:shadow-xl transition-all aspect-[16/9]"
            >
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury Bathroom"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C2A379] font-bold mb-0.5">
                  Sanitary & Wellness
                </span>
                <h3 className="font-display text-xl font-bold leading-tight mb-1">
                  Artize & Kohler Wellness Suites
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2A379]">
                  <span>Explore Bathroom Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            <div 
              onClick={() => navigate('/laminates')}
              className="group relative rounded-2xl overflow-hidden flex-1 bg-[#141517] cursor-pointer border border-[#ECE9E2] shadow-sm hover:shadow-xl transition-all aspect-[16/9]"
            >
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" 
                alt="Designer Laminates"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C2A379] font-bold mb-0.5">
                  Interior Cladding
                </span>
                <h3 className="font-display text-xl font-bold leading-tight mb-1">
                  1.25mm Synchronized Veneer Laminates
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2A379]">
                  <span>View Swatch Explorer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
