import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, Layers, Cpu } from 'lucide-react';

interface LaminateSwatch {
  id: string;
  name: string;
  finish: string;
  colorCode: string;
  image: string;
  thickness: string;
  grade: string;
}

const SWATCHES: LaminateSwatch[] = [
  {
    id: 'sw-1',
    name: 'Fluted American Walnut Veneer',
    finish: 'Synchronized Deep Woodgrain',
    colorCode: '#5A3D28',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    thickness: '1.25 mm',
    grade: 'Zero-Formaldehyde Interior Cladding'
  },
  {
    id: 'sw-2',
    name: 'Zero-Matt Graphite Slate',
    finish: 'Anti-Fingerprint Thermal Repair',
    colorCode: '#2B2E33',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    thickness: '1.0 mm',
    grade: 'High-Impact Antibacterial Grade'
  },
  {
    id: 'sw-3',
    name: 'Brushed Metallic Champagne Copper',
    finish: 'Pure Aluminum Foil Surface',
    colorCode: '#B87333',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
    thickness: '1.0 mm',
    grade: 'Architectural Vertical Accent Grade'
  },
  {
    id: 'sw-4',
    name: 'Nordic Smoked White Oak',
    finish: 'Saw-Cut Raw Timber Feel',
    colorCode: '#9C8E7D',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
    thickness: '1.25 mm',
    grade: 'Synchronized Natural Grain'
  }
];

export const PlywoodLaminatesSection: React.FC = () => {
  const { products, navigate } = useApp();
  const [selectedSwatch, setSelectedSwatch] = useState<LaminateSwatch>(SWATCHES[0]);

  const timberProducts = products.filter(p => p.category === 'Plywood & Boards' || p.category === 'Laminates & Veneers');

  return (
    <section className="py-20 bg-white border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Certified Structural Timber & High-Pressure Laminates</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Plywood, HDHMR Boards & Architectural Laminates
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              IS:710 certified 100% Gurjan marine plywood, Action TESA HDHMR moisture resistant boards, CenturyPly Club Prime, and designer 1.25mm acrylic laminates.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => navigate('/plywood-boards')}
              className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>Plywood Slabs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/laminates')}
              className="bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-lg transition-colors"
            >
              <span>Laminates</span>
            </button>
          </div>
        </div>

        {/* 1. INTERACTIVE SWATCH EXPLORER */}
        <div className="bg-[#FAF9F6] rounded-2xl border border-[#ECE9E2] p-6 sm:p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LARGE PREVIEW IMAGE */}
            <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden bg-gray-200 border border-[#E5E1D8] shadow-md relative">
              <img 
                src={selectedSwatch.image} 
                alt={selectedSwatch.name}
                className="w-full h-full object-cover transition-all duration-500" 
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-[#1E2022] shadow-sm">
                <span>Texture: {selectedSwatch.finish}</span>
              </div>
            </div>

            {/* SWATCH SELECTION & SPECS */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[11px] font-bold text-[#937549] uppercase tracking-wider block mb-1">
                  Interactive Surface Texture Explorer
                </span>
                <h3 className="font-display text-2xl font-bold text-[#1E2022] mb-2">
                  {selectedSwatch.name}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Grade: <b>{selectedSwatch.grade}</b> • Calibrated Thickness: <b>{selectedSwatch.thickness}</b>
                </p>
              </div>

              {/* SWATCH CHIPS */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Select Architectural Swatch:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SWATCHES.map((swatch) => (
                    <button
                      key={swatch.id}
                      onClick={() => setSelectedSwatch(swatch)}
                      className={`p-2 rounded-xl border text-left transition-all ${
                        selectedSwatch.id === swatch.id
                          ? 'border-[#937549] bg-white ring-2 ring-[#937549]/20 shadow-md'
                          : 'border-[#ECE9E2] bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div 
                        className="w-full h-8 rounded-lg mb-2 border border-black/10" 
                        style={{ backgroundColor: swatch.colorCode }}
                      />
                      <span className="text-[11px] font-bold text-[#1E2022] line-clamp-1 block">
                        {swatch.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* TIMBER GRADING QUICK MATRIX */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
                <div className="bg-white p-3 rounded-lg border border-[#ECE9E2]">
                  <span className="font-bold text-[#1E2022] block font-mono text-sm">IS:710</span>
                  <span className="text-[10px] text-gray-500">72-Hour Boiling Waterproof</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-[#ECE9E2]">
                  <span className="font-bold text-[#1E2022] block font-mono text-sm">E0 Grade</span>
                  <span className="text-[10px] text-gray-500">Zero Formaldehyde Safe</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-[#ECE9E2]">
                  <span className="font-bold text-[#1E2022] block font-mono text-sm">100% Core</span>
                  <span className="text-[10px] text-gray-500">Calibrated Gurjan Hardwood</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {timberProducts.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
