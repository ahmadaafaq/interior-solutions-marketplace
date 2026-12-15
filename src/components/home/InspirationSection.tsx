import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { InspirationProject } from '../../types';

export const InspirationSection: React.FC = () => {
  const { inspirations, navigate } = useApp();

  return (
    <section className="py-20 bg-white border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architectural Lookbook & Realized Projects</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Spaces Curated With Noori Marbles
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              Inspect residential villas, luxury penthouses, corporate headquarters, and boutique resorts built with our surface specifications.
            </p>
          </div>

          <button
            onClick={() => navigate('/inspiration')}
            className="self-start sm:self-auto bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {inspirations.map((proj: InspirationProject) => (
            <div
              key={proj.id}
              onClick={() => navigate('/inspiration')}
              className="group bg-[#FAF9F6] rounded-2xl border border-[#ECE9E2] overflow-hidden hover:border-[#C2A379] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-gray-200">
                <img 
                  src={proj.heroImage} 
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute top-3 left-3 bg-[#1E2022]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded shadow-sm">
                  {proj.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#937549] font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{proj.location}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#1E2022] group-hover:text-[#937549] transition-colors mb-2 leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.productsUsed.slice(0, 2).map((item, idx: number) => (
                      <span key={idx} className="bg-white border border-[#E5E1D8] text-[10px] text-gray-700 px-2 py-0.5 rounded font-medium">
                        {item.productName}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECE9E2] flex items-center justify-between text-xs font-bold text-[#1E2022] group-hover:text-[#937549] transition-colors">
                  <span>View Project Specs</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
