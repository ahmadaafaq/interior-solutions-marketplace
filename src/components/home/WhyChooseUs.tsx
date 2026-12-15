import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  ShieldCheck, 
  Truck, 
  Layers, 
  Users, 
  FileCheck, 
  Sparkles,
  Calendar,
  ArrowRight
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { navigate } = useApp();

  const advantages = [
    {
      icon: <Layers className="w-6 h-6 text-[#937549]" />,
      title: 'End-to-End Architectural Portfolio',
      description: 'Single destination for foundation IS:710 plywood, 1200x2400 mm vitrified slabs, imported marble blocks, German sanitaryware, and modular hardware.'
    },
    {
      icon: <Truck className="w-6 h-6 text-[#937549]" />,
      title: 'Direct Central Hub Logistics',
      description: 'Dispatches directly from our 250,000 sq ft central logistics yard in Bhiwandi and regional depots in Delhi NCR and Bengaluru with live truck GPS tracking.'
    },
    {
      icon: <Users className="w-6 h-6 text-[#937549]" />,
      title: 'Dedicated Trade & Retail Desks',
      description: 'Transparent bifurcated pricing structure tailored for retail homeowners, studio architects, certified dealers, and high-volume commercial builders.'
    },
    {
      icon: <FileCheck className="w-6 h-6 text-[#937549]" />,
      title: 'Certified Test Reports & Warranty',
      description: 'Every consignment accompanied by manufacturer batch test certificates, IS compliance reports, and official brand warranty cards.'
    }
  ];

  return (
    <section className="py-20 bg-[#FAF9F6] border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* TOP ADVANTAGES GRID */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Noori Marbles Assurance</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
            Why Architects & Builders Trust Noori Marbles
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-2">
            We bridge the gap between world-class natural stone craftsmanship and seamless industrial-scale project supply.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {advantages.map((adv, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#ECE9E2] hover:border-[#C2A379] hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] flex items-center justify-center mb-4">
                {adv.icon}
              </div>
              <h3 className="font-display font-bold text-base text-[#1E2022] mb-2">
                {adv.title}
              </h3>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                {adv.description}
              </p>
            </div>
          ))}
        </div>

        {/* SHOWROOM EXPERIENCE BANNER */}
        <div className="bg-[#1E2022] text-white rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold">
              Personalized Touch & Feel Sessions
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Visit Our Flagship Surface Experience Center
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Walk through full-scale 1200x2400 mm mockup rooms, live bathroom wellness zones, and timber material labs. Our surface consultants provide complimentary technical sample swatches and CAD-based bill of quantity estimation.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => navigate('/contact')}
                className="bg-[#C2A379] hover:bg-[#b08e5e] text-[#141517] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book VIP Showroom Appointment</span>
              </button>

              <button
                onClick={() => navigate('/contact?tab=quote')}
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg backdrop-blur-md transition-colors"
              >
                <span>Request Project Quotation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
