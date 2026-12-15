import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Sparkles, CheckCircle2, LayoutGrid, Box } from 'lucide-react';

interface KitchenLayout {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  features: string[];
}

const KITCHEN_LAYOUTS: KitchenLayout[] = [
  {
    id: 'island',
    name: 'Monolithic Island Kitchen',
    tag: 'Expansive Villas & Open Living',
    description: 'Central cantilevered quartz counter with undermount composite sinks, concealed induction hobs, and 360-degree social dining space.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    features: ['Double Bowl Granite Sink', 'PVD Swivel Pull-Out Tap', 'Soft-Close Blum/Hafele Tandem Boxes', 'Concealed LED Strip Lighting']
  },
  {
    id: 'l-shape',
    name: 'L-Shaped Ergonomic Kitchen',
    tag: 'Modern Apartments & Homes',
    description: 'Optimized working triangle between cooking, refrigeration, and washing zones with blind-corner magic carousel hardware.',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    features: ['Magic Corner 4-Basket Pull-out', 'Zero-Matt Anti-Fingerprint Shutters', '18mm BWP Marine Plywood Carcass', 'Tall Pantry Dispensa Unit']
  },
  {
    id: 'parallel',
    name: 'Parallel Galley Chef Kitchen',
    tag: 'High-Efficiency Culinary Spaces',
    description: 'Dual countertop counters with segregated wet preparation and dry hot cooking stations for maximum workflow velocity.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    features: ['100% Waterproof PVC Base Carcass', 'Continuous Black Galaxy Granite', 'Overhead Hydraulic Bi-Fold Lift-Ups', 'Stainless Steel Wire Organizers']
  }
];

export const KitchenShowroom: React.FC = () => {
  const { products, navigate } = useApp();
  const [activeLayout, setActiveLayout] = useState<string>('island');

  const kitchenProducts = products.filter(p => p.category === 'Kitchen');
  const current = KITCHEN_LAYOUTS.find(l => l.id === activeLayout) || KITCHEN_LAYOUTS[0];

  return (
    <section className="py-20 bg-[#FAF9F6] border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineered Modular Systems</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Modular Kitchens & Architectural Hardware
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              Precision engineered cabinetry, German soft-close mechanisms, Carysil composite granite sinks, and antibacterial zero-reflection acrylic surfaces.
            </p>
          </div>

          <button
            onClick={() => navigate('/kitchen')}
            className="self-start md:self-auto bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <span>Explore All Kitchen Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* LAYOUT SELECTOR TABS */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar">
          {KITCHEN_LAYOUTS.map((layout) => (
            <button
              key={layout.id}
              onClick={() => setActiveLayout(layout.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 ${
                activeLayout === layout.id
                  ? 'bg-[#1E2022] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-[#ECE9E2] hover:border-[#937549]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>{layout.name}</span>
            </button>
          ))}
        </div>

        {/* ACTIVE LAYOUT FEATURE CARD */}
        <div className="bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 mb-12">
          <div className="lg:col-span-7 aspect-[16/10] bg-gray-100 overflow-hidden">
            <img 
              src={current.image} 
              alt={current.name}
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#937549] uppercase tracking-wider block mb-1">
                {current.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#1E2022] mb-3">
                {current.name}
              </h3>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-6">
                {current.description}
              </p>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Architectural Specifications Included:
                </span>
                {current.features.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-[#937549] shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#ECE9E2] mt-6 flex gap-3">
              <button
                onClick={() => navigate('/contact?tab=kitchen-consultation')}
                className="flex-1 bg-[#C2A379] hover:bg-[#b08e5e] text-[#141517] text-xs font-bold uppercase tracking-wider py-3 rounded-lg text-center transition-colors"
              >
                Book Kitchen Design Session
              </button>
            </div>
          </div>
        </div>

        {/* KITCHEN PRODUCTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {kitchenProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
