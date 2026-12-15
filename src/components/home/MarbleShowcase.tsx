import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Sparkles, MapPin, CheckCircle } from 'lucide-react';

export const MarbleShowcase: React.FC = () => {
  const { products, navigate } = useApp();

  const marbleProducts = products.filter(p => p.category === 'Marble & Stone');

  return (
    <section className="py-20 bg-[#141517] text-white border-b border-[#25282C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C2A379] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Quarry Imports & Stockyard Logistics</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Italian Marble, Indian Granite & Exotic Onyx
            </h2>
            <p className="text-xs sm:text-sm text-[#A6A9B0] mt-1.5 max-w-2xl">
              18-20 mm gangsaw polished whole blocks and bookmatched slabs inspected in Tuscany, Carrara, and Andhra Pradesh quarries.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/marble-stone')}
              className="bg-[#C2A379] hover:bg-[#b08e5e] text-[#141517] text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-all flex items-center gap-2"
            >
              <span>Explore All Stone Slabs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* FULL BLEED EDITORIAL HERO CARD */}
        <div className="relative rounded-2xl overflow-hidden aspect-[21/9] min-h-[300px] mb-12 border border-white/10 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80" 
            alt="Italian Statuario Marble Stockyard"
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent p-8 sm:p-12 flex flex-col justify-center max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold mb-1">
              Bookmatched Italian Slabs
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2 leading-tight">
              Carrara Statuario Extra Grade
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed">
              Available in lots from 3,000 to 15,000 sq ft. Precision vacuum resin treated with zero hairline fissures and crystal mirror polish.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-white">
              <span className="flex items-center gap-1.5 text-[#C2A379]">
                <CheckCircle className="w-4 h-4" /> 18mm Calibrated
              </span>
              <span className="flex items-center gap-1.5 text-[#C2A379]">
                <CheckCircle className="w-4 h-4" /> Bookmatched Veins
              </span>
              <span className="flex items-center gap-1.5 text-[#C2A379]">
                <CheckCircle className="w-4 h-4" /> Bhiwandi Yard Stock
              </span>
            </div>
          </div>
        </div>

        {/* STONE PRODUCT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {marbleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
