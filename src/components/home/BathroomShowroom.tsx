import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight, Sparkles, Plus, Check, FileText, ShoppingBag } from 'lucide-react';

interface Hotspot {
  id: string;
  x: number; // %
  y: number; // %
  title: string;
  productId: string;
  productName: string;
  sku: string;
  price: string;
  image: string;
}

const BATHROOM_HOTSPOTS: Hotspot[] = [
  {
    id: 'hs-1',
    x: 28,
    y: 62,
    title: 'Fluted Ceramic Countertop Vessel',
    productId: 'prod-bath-04',
    productName: 'AURA Fluted Artisan Ceramic Countertop Basin',
    sku: 'AUR-BS-ART-FLT01',
    price: '₹ 10,800',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'hs-2',
    x: 35,
    y: 48,
    title: 'PVD Brushed Gold Wall Faucet',
    productId: 'prod-bath-02',
    productName: 'Artize PVD Brushed Gold Concealed Basin Mixer',
    sku: 'AUR-FC-ART-BGD01',
    price: '₹ 14,500',
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'hs-3',
    x: 68,
    y: 28,
    title: '310mm Cube Thermostatic Rainshower',
    productId: 'prod-bath-03',
    productName: 'Grohe Rainshower 310 Cube Thermostatic System',
    sku: 'AUR-SH-GRH-CUB31',
    price: '₹ 52,000',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'hs-4',
    x: 82,
    y: 68,
    title: 'Intelligent Rimless Wall-Hung WC',
    productId: 'prod-bath-01',
    productName: 'Kohler Veil Rimless Wall-Hung WC with Quiet-Close',
    sku: 'AUR-SN-KHR-VL01',
    price: '₹ 24,900',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80'
  }
];

export const BathroomShowroom: React.FC = () => {
  const { products, addToEnquiry, navigate } = useApp();
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(BATHROOM_HOTSPOTS[0]);

  const bathroomProducts = products.filter(p => p.category === 'Bathroom');

  return (
    <section className="py-20 bg-white border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive 3D Room-Set Experience</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
              Curated Master Bathroom Suite
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 max-w-xl">
              Hover and tap the glowing hotspot markers below to inspect ceramic fixtures, concealed diverters, and architectural vanity basins in an active scene.
            </p>
          </div>

          <button
            onClick={() => navigate('/bathroom')}
            className="self-start md:self-auto bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <span>Explore All Bathroom Fixtures</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 1. INTERACTIVE ROOM SCENE WITH HOTSPOTS */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] min-h-[380px] bg-[#141517] border border-[#ECE9E2] shadow-xl mb-12 select-none">
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80" 
            alt="Modern Nordic Spa Master Bathroom"
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/20" />

          {/* HOTSPOT PINS */}
          {BATHROOM_HOTSPOTS.map((hs) => (
            <div
              key={hs.id}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                onClick={() => setActiveHotspot(activeHotspot?.id === hs.id ? null : hs)}
                className={`relative p-2.5 rounded-full backdrop-blur-md shadow-2xl transition-all duration-300 ${
                  activeHotspot?.id === hs.id
                    ? 'bg-[#C2A379] text-[#141517] scale-125 ring-4 ring-white/50'
                    : 'bg-white/90 hover:bg-white text-[#1E2022] hover:scale-110'
                }`}
                title={hs.title}
              >
                <Plus className={`w-3.5 h-3.5 transition-transform ${activeHotspot?.id === hs.id ? 'rotate-45' : ''}`} />
                <span className="absolute -inset-1 rounded-full bg-[#C2A379]/40 animate-ping -z-10" />
              </button>
            </div>
          ))}

          {/* ACTIVE HOTSPOT POPOVER CARD */}
          {activeHotspot && (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:left-6 sm:bottom-6 sm:w-80 bg-white/95 backdrop-blur-xl p-4 rounded-xl border border-[#ECE9E2] shadow-2xl z-30 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="flex gap-3">
                <img 
                  src={activeHotspot.image} 
                  alt={activeHotspot.title}
                  className="w-16 h-16 rounded-lg object-cover bg-gray-100 border border-[#E5E1D8] shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider block">
                    {activeHotspot.title}
                  </span>
                  <h4 className="font-display font-bold text-xs text-[#1E2022] line-clamp-1">
                    {activeHotspot.productName}
                  </h4>
                  <p className="text-xs font-bold text-[#1E2022] mt-1">
                    {activeHotspot.price}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-[#ECE9E2]">
                <button
                  onClick={() => {
                    const prod = products.find(p => p.id === activeHotspot.productId);
                    if (prod) addToEnquiry(prod, 1);
                  }}
                  className="bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] text-[11px] font-bold py-1.5 rounded transition-colors flex items-center justify-center gap-1"
                >
                  <FileText className="w-3 h-3 text-[#937549]" />
                  <span>Enquire</span>
                </button>
                <button
                  onClick={() => {
                    const prod = products.find(p => p.id === activeHotspot.productId);
                    if (prod) navigate(`/products/${prod.slug}`);
                  }}
                  className="bg-[#1E2022] hover:bg-[#937549] text-white text-[11px] font-bold py-1.5 rounded transition-colors flex items-center justify-center gap-1"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 2. FEATURED BATHROOM PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bathroomProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
