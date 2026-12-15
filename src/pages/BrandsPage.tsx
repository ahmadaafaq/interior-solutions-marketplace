import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Brand, Product } from '../types';

export const BrandsPage: React.FC = () => {
  const { brands, products, navigate } = useApp();

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Authorized Channel Distribution</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2022] tracking-tight">
            Partner Brand Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-2 leading-relaxed">
            Noori Marbles is an authorized direct distributor for premier international and domestic surface manufacturers, guaranteeing 100% genuine factory-packed goods with statutory warranties.
          </p>
        </div>

        {/* BRANDS DIRECTORY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand: Brand) => {
            const brandProducts = products.filter((p: Product) => p.brand === brand.name);

            return (
              <div
                key={brand.id}
                className="bg-white rounded-2xl border border-[#ECE9E2] p-6 hover:border-[#C2A379] hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#ECE9E2] text-[#1E2022] font-serif font-bold text-xl flex items-center justify-center">
                      {brand.name.charAt(0)}
                    </div>
                    <span className="text-[10px] bg-[#F4EFE6] text-[#937549] font-bold px-2.5 py-1 rounded-full uppercase">
                      {brand.origin}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#1E2022] mb-2">
                    {brand.name}
                  </h3>

                  <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                    {brand.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="bg-[#FAF9F6] border border-[#ECE9E2] text-[10px] text-gray-700 px-2 py-0.5 rounded font-medium">
                      {brand.category}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#ECE9E2] flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium">
                    {brandProducts.length} materials in stock
                  </span>
                  <button
                    onClick={() => navigate(`/products?brand=${encodeURIComponent(brand.name)}`)}
                    className="text-xs font-bold text-[#1E2022] hover:text-[#937549] flex items-center gap-1"
                  >
                    <span>View Brand Lineup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
