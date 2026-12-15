import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, ArrowRight, Tag, Sparkles, Building, Layers } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchModalOpen, setIsSearchModalOpen, products, categories, brands, navigate } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const filteredProducts = searchTerm.trim() === '' ? [] : products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.finish?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.size?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  ).slice(0, 8);

  const handleSelectProduct = (slug: string) => {
    navigate(`/products/${slug}`);
    setIsSearchModalOpen(false);
    setSearchTerm('');
  };

  const handleSelectCategory = (categoryName: string) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
    setIsSearchModalOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#ECE9E2] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
      >
        {/* INPUT HEADER */}
        <div className="p-4 sm:p-5 border-b border-[#ECE9E2] flex items-center gap-3 bg-[#FAF9F6]">
          <Search className="w-5 h-5 text-[#937549] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tiles, marble, sanitaryware, plywood, SKUs, brands..."
            className="flex-1 bg-transparent text-sm font-medium text-[#1E2022] placeholder-gray-400 focus:outline-none"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={() => setIsSearchModalOpen(false)}
            className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* BODY RESULTS / SUGGESTIONS */}
        <div className="p-5 max-h-[60vh] overflow-y-auto">
          {searchTerm.trim() === '' ? (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                  Popular Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.name)}
                      className="text-xs bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] font-medium px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5"
                    >
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                  Trending Architectural Searches
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#52575C]">
                  <button onClick={() => setSearchTerm('Statuario 1200x2400')} className="text-left p-2 hover:bg-[#FAF9F6] rounded flex items-center justify-between">
                    <span>1200x2400 mm Statuario Vitrified</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </button>
                  <button onClick={() => setSearchTerm('Italian Marble')} className="text-left p-2 hover:bg-[#FAF9F6] rounded flex items-center justify-between">
                    <span>Imported Italian Marble Slabs</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </button>
                  <button onClick={() => setSearchTerm('BWP 710 Plywood')} className="text-left p-2 hover:bg-[#FAF9F6] rounded flex items-center justify-between">
                    <span>Century 18mm BWP Marine Plywood</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </button>
                  <button onClick={() => setSearchTerm('Rimless WC')} className="text-left p-2 hover:bg-[#FAF9F6] rounded flex items-center justify-between">
                    <span>Kohler Rimless Wall-Hung Commodes</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-10 text-gray-500 space-y-2">
              <p className="text-sm font-semibold">No materials found matching "{searchTerm}"</p>
              <p className="text-xs text-gray-400">Try searching for "Statuario", "Grohe", "Plywood", or "1200x2400"</p>
            </div>
          ) : (
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                Matching Products ({filteredProducts.length})
              </span>
              {filteredProducts.map(p => (
                <div
                  key={p.id}
                  onClick={() => handleSelectProduct(p.slug)}
                  className="p-3 rounded-xl hover:bg-[#FAF9F6] border border-transparent hover:border-[#ECE9E2] cursor-pointer flex items-center gap-3.5 transition-all group"
                >
                  <img 
                    src={p.primaryImage} 
                    alt={p.name}
                    className="w-12 h-12 rounded-lg object-cover bg-gray-100 border border-[#E5E1D8] shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider">
                        {p.brand}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {p.sku}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-xs text-[#1E2022] truncate group-hover:text-[#937549] transition-colors">
                      {p.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                      <span>{p.category}</span>
                      {p.size && <span>• {p.size}</span>}
                      {p.finish && <span>• {p.finish}</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-xs text-[#1E2022] block">
                      ₹ {p.retailPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-gray-400">/ {p.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-3 bg-[#FAF9F6] border-t border-[#ECE9E2] text-[11px] text-gray-500 flex items-center justify-between px-5">
          <span>Press <b>ESC</b> to close</span>
          <button
            onClick={() => {
              navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
              setIsSearchModalOpen(false);
            }}
            className="text-[#937549] font-bold hover:underline"
          >
            View all results in catalogue →
          </button>
        </div>
      </div>
    </div>
  );
};
