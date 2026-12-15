import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Filter, Sparkles, Check } from 'lucide-react';

export const TilesShowcase: React.FC = () => {
  const { products, navigate } = useApp();
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedFinish, setSelectedFinish] = useState<string>('ALL');

  const tileProducts = products.filter(p => p.category === 'Tiles');

  const filteredTiles = tileProducts.filter(p => {
    const matchesSize = selectedSize === 'ALL' || (p.size && p.size.includes(selectedSize));
    const matchesFinish = selectedFinish === 'ALL' || (p.finish && p.finish.toLowerCase().includes(selectedFinish.toLowerCase()));
    return matchesSize && matchesFinish;
  });

  const sizes = ['ALL', '1200x2400', '800x1600', '600x1200', '600x600', '200x1200'];
  const finishes = ['ALL', 'High Gloss', 'Carving', 'Matt', 'Anti-Skid'];

  return (
    <section className="py-20 bg-[#FAF9F6] border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architectural Tile Studio</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Glazed Vitrified Tiles & Porcelain Slabs
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              From continuous 1200x2400 mm Statuario slabs to high-traffic R11 anti-skid terrace pavers and Scandinavian wood planks.
            </p>
          </div>

          <button
            onClick={() => navigate('/tiles')}
            className="self-start md:self-auto bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2 shrink-0"
          >
            <span>View All Tiles ({tileProducts.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* QUICK INTERACTIVE FILTER CHIPS */}
        <div className="bg-white p-4 rounded-xl border border-[#ECE9E2] mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0 mr-1">
              Size (mm):
            </span>
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                  selectedSize === s 
                    ? 'bg-[#1E2022] text-white shadow-xs' 
                    : 'bg-[#F4EFE6] text-gray-700 hover:bg-[#EAE2D2]'
                }`}
              >
                {s === 'ALL' ? 'All Sizes' : s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0 mr-1">
              Finish:
            </span>
            {finishes.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFinish(f)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                  selectedFinish === f 
                    ? 'bg-[#937549] text-white shadow-xs' 
                    : 'bg-[#F4EFE6] text-gray-700 hover:bg-[#EAE2D2]'
                }`}
              >
                {f === 'ALL' ? 'All Finishes' : f}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTiles.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500">
              No tiles match the selected size/finish filter.
            </div>
          ) : (
            filteredTiles.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
