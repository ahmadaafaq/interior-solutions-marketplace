import React from 'react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../common/BrandLogo';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  ArrowUpRight, 
  ShieldCheck, 
  FileText, 
  Sparkles,
  Download
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  return (
    <footer className="bg-[#141517] text-[#A6A9B0] pt-16 pb-12 border-t border-[#25282C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* TOP BRAND STATEMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#25282C]">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="light" size="lg" />
            <p className="text-xs text-[#8E929B] leading-relaxed max-w-md pt-2">
              India's premier luxury natural stone purveyor and architectural surfaces destination. Providing direct quarry imported Italian marble, exotic onyx, large-format porcelain slabs, granite, and certified materials for residences, luxury villas, commercial developments, and discerning architectural studios.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[11px] text-[#C2A379] font-semibold tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct Quarry Imports • Stockyards & B2B Logistics</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs">
            {/* COLUMN 1 */}
            <div className="space-y-3">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                Materials & Stone
              </h4>
              <ul className="space-y-2">
                <li><button onClick={() => navigate('/marble-stone')} className="hover:text-white transition-colors">Imported Italian Statuario</button></li>
                <li><button onClick={() => navigate('/marble-stone')} className="hover:text-white transition-colors">Backlit Exotic Onyx Slabs</button></li>
                <li><button onClick={() => navigate('/tiles')} className="hover:text-white transition-colors">Vitrified Slabs (1200x2400)</button></li>
                <li><button onClick={() => navigate('/bathroom')} className="hover:text-white transition-colors">Luxury Bath & Sanitaryware</button></li>
                <li><button onClick={() => navigate('/kitchen')} className="hover:text-white transition-colors">Granite Quartz & Countertops</button></li>
                <li><button onClick={() => navigate('/plywood-boards')} className="hover:text-white transition-colors">IS:710 Marine BWP Plywood</button></li>
                <li><button onClick={() => navigate('/laminates')} className="hover:text-white transition-colors">1.25mm Textured Veneers</button></li>
              </ul>
            </div>

            {/* COLUMN 2 */}
            <div className="space-y-3">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                Trade & B2B
              </h4>
              <ul className="space-y-2">
                <li><button onClick={() => navigate('/contact?tab=quote')} className="hover:text-white transition-colors">Request Project Quotation</button></li>
                <li><button onClick={() => navigate('/contact?tab=dealer')} className="hover:text-white transition-colors">Dealer & Distributorship</button></li>
                <li><button onClick={() => navigate('/contact?tab=architect')} className="hover:text-white transition-colors">Architect Spec Program</button></li>
                <li><button onClick={() => navigate('/enquiry')} className="hover:text-white transition-colors">B2B Enquiry Basket</button></li>
                <li><button onClick={() => navigate('/brands')} className="hover:text-white transition-colors">Authorized Brand Directory</button></li>
                <li><button onClick={() => navigate('/inspiration')} className="hover:text-white transition-colors">Project Gallery & Lookbook</button></li>
                <li><button onClick={() => navigate('/admin')} className="hover:text-[#C2A379] font-medium transition-colors flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Staff Admin Panel</button></li>
              </ul>
            </div>

            {/* COLUMN 3 */}
            <div className="space-y-3">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                Experience Centers
              </h4>
              <div className="space-y-2 text-[11px] text-[#8E929B]">
                <div>
                  <p className="font-semibold text-white">Mumbai Flagship Gallery</p>
                  <p>Laxmi Industrial Estate, Andheri West</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Delhi NCR Marble Yard</p>
                  <p>MG Road, Sultanpur, New Delhi</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Bengaluru Regional Depot</p>
                  <p>Hosur Main Road, Bommasandra</p>
                </div>
                <div className="pt-2">
                  <a href="tel:+919820011223" className="text-[#C2A379] font-bold hover:underline flex items-center gap-1">
                    <Phone className="w-3 h-3" /> +91 98200 11223
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM METADATA BAR */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#6B7280]">
          <div>
            © {new Date().getFullYear()} Noori Marbles LLP. All rights reserved. GSTIN: 27AABCN8821N1ZX.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/about')} className="hover:text-white transition-colors">About Noori Marbles</button>
            <button onClick={() => navigate('/contact')} className="hover:text-white transition-colors">Showroom Locator</button>
            <button onClick={() => navigate('/contact?tab=quote')} className="hover:text-white transition-colors">Terms of Quotation</button>
            <span className="text-[#C2A379]">Excellence in Natural Stone & Architectural Slabs</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
