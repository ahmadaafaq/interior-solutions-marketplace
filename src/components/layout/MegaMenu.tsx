import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Sparkles, Building2, Layers, CheckCircle2 } from 'lucide-react';

interface MegaMenuProps {
  activeMenu: string | null;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ activeMenu, onClose }) => {
  const { categories, brands, navigate } = useApp();

  if (!activeMenu) return null;

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div 
      id="mega-menu-overlay"
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-white/98 backdrop-blur-xl border-b border-[#E8E6DF] shadow-2xl z-50 transition-all duration-300 py-10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {activeMenu === 'categories' && (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-8 grid grid-cols-3 gap-6">
              {categories.slice(0, 6).map(cat => (
                <div key={cat.id} className="space-y-3 group/cat">
                  <button
                    onClick={() => handleNavigate(`/categories/${cat.slug}`)}
                    className="font-display text-base font-semibold text-[#1E2022] hover:text-[#937549] transition-colors flex items-center gap-1.5"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/cat:opacity-100 group-hover/cat:translate-x-1 transition-all" />
                  </button>
                  <ul className="space-y-1.5 border-l border-[#EFECE6] pl-3">
                    {cat.subcategories.map(sub => (
                      <li key={sub.id}>
                        <button
                          onClick={() => handleNavigate(`/products?category=${encodeURIComponent(cat.name)}&subcategory=${encodeURIComponent(sub.name)}`)}
                          className="text-xs text-[#6B7280] hover:text-[#1E2022] hover:font-medium transition-all text-left block"
                        >
                          {sub.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Spotlight Column */}
            <div className="col-span-4 bg-[#F8F7F4] p-6 rounded-xl border border-[#EBE8DF] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#937549] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curated Architecture Slabs</span>
                </div>
                <h4 className="font-display text-lg font-bold text-[#1E2022] mb-2">
                  1200x2400 mm Large Format Porcelain
                </h4>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                  Seamless continuous veining, zero water absorption, and high-impact mirror polish engineered for expansive living spaces and facades.
                </p>
                <div className="space-y-1.5 text-xs text-[#4B5563] mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#937549]" />
                    <span>Italian Bookmatched Statuario</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#937549]" />
                    <span>9mm High Compact Body</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#937549]" />
                    <span>Wholesale & Retail Direct Supply</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleNavigate('/tiles')}
                className="w-full bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-medium uppercase tracking-wider py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore Tile Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeMenu === 'brands' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#EBE8DF] pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E2022]">Authorised Brand Partners</h3>
                <p className="text-xs text-[#6B7280]">Direct manufacturing partnerships with India and Europe's premier architectural houses</p>
              </div>
              <button
                onClick={() => handleNavigate('/brands')}
                className="text-xs font-semibold text-[#937549] hover:underline flex items-center gap-1"
              >
                <span>View All 20+ Brands</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-5 gap-4">
              {brands.slice(0, 10).map(brand => (
                <button
                  key={brand.id}
                  onClick={() => handleNavigate(`/brands/${brand.slug}`)}
                  className="p-4 rounded-xl border border-[#EFECE6] bg-white hover:border-[#937549] hover:shadow-md transition-all text-left flex flex-col justify-between group"
                >
                  <div className="h-10 flex items-center mb-2">
                    <span className="font-display font-bold text-sm text-[#1E2022] group-hover:text-[#937549] transition-colors">
                      {brand.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-[#937549] uppercase tracking-wider block">
                      {brand.category}
                    </span>
                    <span className="text-[11px] text-[#9CA3AF]">
                      {brand.productCount}+ Products Listed
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeMenu === 'inspiration' && (
          <div className="grid grid-cols-3 gap-6">
            <div 
              onClick={() => handleNavigate('/inspiration/villa-serenity-alibaug')}
              className="cursor-pointer group relative rounded-xl overflow-hidden aspect-[4/3] border border-[#EBE8DF]"
            >
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                alt="Villa Serenity"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#C2A379] font-semibold">Residential Architecture</span>
                <h4 className="font-display text-base font-bold">Villa Serenity, Alibaug</h4>
                <p className="text-xs text-white/80 line-clamp-1 mt-0.5">Statuario 1200x2400 slabs & teak finishes</p>
              </div>
            </div>

            <div 
              onClick={() => handleNavigate('/inspiration/zen-bathroom-sanctuary')}
              className="cursor-pointer group relative rounded-xl overflow-hidden aspect-[4/3] border border-[#EBE8DF]"
            >
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80" 
                alt="Spa Sanctuary"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#C2A379] font-semibold">Wellness Suite</span>
                <h4 className="font-display text-base font-bold">Modern Nordic Spa Master Bath</h4>
                <p className="text-xs text-white/80 line-clamp-1 mt-0.5">Concealed brass fixtures & rimless ceramic</p>
              </div>
            </div>

            <div 
              onClick={() => handleNavigate('/inspiration/gurugram-minimalist-penthouse')}
              className="cursor-pointer group relative rounded-xl overflow-hidden aspect-[4/3] border border-[#EBE8DF]"
            >
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80" 
                alt="Sky Sanctuary"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#C2A379] font-semibold">Penthouse Interior</span>
                <h4 className="font-display text-base font-bold">The Sky Sanctuary, Gurugram</h4>
                <p className="text-xs text-white/80 line-clamp-1 mt-0.5">Charcoal louvers & Terrazzo surfaces</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
