import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const CategoryCarousel: React.FC = () => {
  const { categories, navigate } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#FAF9F6] border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Comprehensive Architectural Portfolio</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Shop By Surface & Material Category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-full border border-[#DCD8CE] hover:border-[#1E2022] hover:bg-white text-[#1E2022] transition-colors"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-full border border-[#DCD8CE] hover:border-[#1E2022] hover:bg-white text-[#1E2022] transition-colors"
              title="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* HORIZONTAL CAROUSEL */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/categories/${cat.slug}`)}
              className="w-[280px] sm:w-[320px] shrink-0 bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden group cursor-pointer hover:border-[#C2A379] hover:shadow-xl transition-all duration-300 snap-start flex flex-col justify-between"
            >
              {/* IMAGE */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EFE9]">
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-[11px] font-semibold text-[#C2A379] uppercase tracking-wider block">
                    {cat.itemCount}+ Materials
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {cat.name}
                  </h3>
                </div>
              </div>

              {/* CARD DETAILS */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed mb-4">
                  {cat.shortDescription}
                </p>

                <div className="pt-2 border-t border-[#F4EFE6] flex items-center justify-between text-xs font-bold text-[#1E2022] group-hover:text-[#937549] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
