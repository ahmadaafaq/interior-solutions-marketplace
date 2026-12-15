import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const BrandsSection: React.FC = () => {
  const { brands, navigate } = useApp();

  return (
    <section className="py-20 bg-[#FAF9F6] border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Manufacturer Distributorship</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Authorized Brand Partners
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              Official channel partner for world-leading sanitaryware, Italian ceramic slab manufacturers, and certified structural plywood conglomerates.
            </p>
          </div>

          <button
            onClick={() => navigate('/brands')}
            className="self-start sm:self-auto text-xs font-bold text-[#1E2022] hover:text-[#937549] uppercase tracking-wider flex items-center gap-1.5 group"
          >
            <span>View All Partner Brands</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* BRAND LOGO TILES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <div
              key={brand.id}
              onClick={() => navigate(`/products?brand=${encodeURIComponent(brand.name)}`)}
              className="bg-white rounded-xl p-6 border border-[#ECE9E2] hover:border-[#C2A379] hover:shadow-lg transition-all text-center flex flex-col items-center justify-center cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAF9F6] group-hover:bg-[#F4EFE6] text-[#1E2022] font-serif-brand font-bold text-lg flex items-center justify-center mb-3 transition-colors">
                {brand.name.charAt(0)}
              </div>
              <h4 className="font-display font-bold text-sm text-[#1E2022] group-hover:text-[#937549] transition-colors mb-1">
                {brand.name}
              </h4>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                {brand.origin}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
