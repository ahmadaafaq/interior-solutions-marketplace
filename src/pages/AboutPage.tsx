import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  Layers, 
  Truck, 
  Users,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate } = useApp();

  const stats = [
    { label: 'Years of Surface Heritage', value: '28+' },
    { label: 'Central Warehouse Footprint', value: '250,000 sq ft' },
    { label: 'Verified Material SKUs', value: '14,000+' },
    { label: 'Architects & Builder Partners', value: '3,200+' }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HERO */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Heritage of Craftsmanship & Scale</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2022] tracking-tight">
            Architectural Surfaces & Natural Stone Engineered for Generations
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-3 leading-relaxed">
            Founded in 1996, Noori Marbles has grown from a specialized natural stone and Italian marble stockyard into India's premier integrated showroom and supply network for high-performance vitrified porcelain slabs, direct quarry Italian imports, designer bathroom fittings, and structural surfaces.
          </p>
        </div>

        {/* STATS STRIP */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((st, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#ECE9E2] text-center">
              <span className="font-display text-3xl sm:text-4xl font-black text-[#1E2022] block mb-1">
                {st.value}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {st.label}
              </span>
            </div>
          ))}
        </div>

        {/* STORY SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-8 sm:p-12 border border-[#ECE9E2] mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#937549] font-bold">
              Our Vision & Philosophy
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2022]">
              Elevating Indian Built Spaces Through Material Integrity
            </h2>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Every architectural vision is only as resilient as the raw minerals, adhesives, and engineering that form its surfaces. We believe architects and interior designers should never have to negotiate between visual elegance and rigorous laboratory performance standards.
            </p>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              By combining direct partnerships with the world's most progressive manufacturing plants (including Sacmi continuous presses and Carrara gangsaw yards) with our dedicated logistics fleet, we guarantee prompt dispatch, zero transit hairline cracks, and authentic batch test certification.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 border border-[#ECE9E2]">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" 
              alt="Noori Marbles Flagship Gallery"
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* THREE PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-8 rounded-2xl border border-[#ECE9E2] space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] text-[#937549] flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#1E2022]">
              Rigorous Lab Quality Checks
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every batch of vitrified porcelain and plywood undergoes strict modulus of rupture (MOR), water absorption, and boiling water test checks.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#ECE9E2] space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] text-[#937549] flex items-center justify-center font-bold">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#1E2022]">
              250,000 Sq Ft Central Hub
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Automated high-bay pallet racking and overhead gantry cranes in Bhiwandi, Maharashtra ensuring prompt container dispatches.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#ECE9E2] space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] text-[#937549] flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#1E2022]">
              Dedicated Specifier Support
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Our in-house technical architects assist with BOQ take-offs, custom CAD edge details, and on-site dry lay inspections.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#1E2022] text-white p-8 sm:p-12 rounded-3xl text-center space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Ready to Specify Materials for Your Next Project?
          </h2>
          <p className="text-xs text-gray-300 max-w-lg mx-auto">
            Visit one of our design centers in Mumbai, Delhi, or Bengaluru, or request custom sample boxes delivered directly to your studio.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/contact')}
              className="bg-[#C2A379] hover:bg-[#b08e5e] text-[#141517] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg"
            >
              Book Showroom Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
