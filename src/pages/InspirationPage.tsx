import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { InspirationProject } from '../types';

export const InspirationPage: React.FC = () => {
  const { inspirations, navigate } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Residential Villa', 'Luxury Penthouse', 'Commercial HQ', 'Boutique Hospitality'];

  const filtered = selectedCategory === 'ALL'
    ? inspirations
    : inspirations.filter((p: InspirationProject) => p.category === selectedCategory);

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Architectural Case Studies & Galleries</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2022] tracking-tight">
            Curated Spaces & Projects
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-2 leading-relaxed">
            Examine how leading Indian interior studios and architectural firms pair our porcelain slabs, bookmatched marble, and concealed bathroom engineering.
          </p>
        </div>

        {/* CATEGORY FILTER PILLS */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1E2022] text-white shadow-md'
                  : 'bg-white border border-[#ECE9E2] text-gray-700 hover:border-[#937549]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((proj: InspirationProject) => (
            <div
              key={proj.id}
              className="bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden hover:border-[#C2A379] hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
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
                  <div className="flex items-center gap-1.5 text-xs text-[#937549] font-bold mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{proj.location} • {proj.style}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#1E2022] group-hover:text-[#937549] transition-colors mb-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      Specified AURA Materials:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.productsUsed.map((mat, idx: number) => (
                        <span key={idx} className="bg-[#FAF9F6] border border-[#ECE9E2] text-[10px] text-gray-700 px-2 py-0.5 rounded font-medium">
                          {mat.productName}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#ECE9E2] flex items-center justify-between">
                  <span className="text-[11px] text-gray-500 font-mono">
                    By {proj.architect || 'Architectural Partner'}
                  </span>
                  <button
                    onClick={() => navigate('/products')}
                    className="text-xs font-bold text-[#1E2022] hover:text-[#937549] flex items-center gap-1"
                  >
                    <span>View Materials</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
