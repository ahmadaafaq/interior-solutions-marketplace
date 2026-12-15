import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Phone, FileText, ArrowUpRight } from 'lucide-react';

export const WhatsAppFloat: React.FC = () => {
  const { enquiryBasket, setIsEnquiryDrawerOpen, navigate, currentRoute } = useApp();

  const handleWhatsApp = () => {
    let text = "Hello AURA Surfaces, I am browsing your showroom catalogue and would like to enquire about material specifications, sample swatches, and quotation.";
    if (enquiryBasket.length > 0) {
      const itemsList = enquiryBasket.map(i => `• ${i.product.name} (Qty: ${i.quantity} ${i.unit})`).join('%0A');
      text = `Hello AURA Surfaces, I have selected the following materials in my enquiry basket:%0A%0A${itemsList}%0A%0APlease share best wholesale/retail pricing and dispatch schedule.`;
    }
    window.open(`https://wa.me/919820011223?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Do not show on admin routes to prevent overlapping with admin UI
  if (currentRoute.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      {/* 1. DESKTOP FLOATING WHATSAPP BUTTON */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {enquiryBasket.length > 0 && (
          <button
            onClick={() => setIsEnquiryDrawerOpen(true)}
            className="bg-[#1E2022] text-white px-4 py-2.5 rounded-full shadow-xl border border-white/10 text-xs font-semibold flex items-center gap-2 hover:bg-[#937549] transition-all hover:scale-105"
          >
            <FileText className="w-4 h-4 text-[#C2A379]" />
            <span>Enquiry Basket ({enquiryBasket.length})</span>
            <span className="bg-[#C2A379] text-[#1E2022] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              Ready
            </span>
          </button>
        )}

        <button
          onClick={handleWhatsApp}
          className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 group"
          title="Chat with AURA Material Consultant on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
          <span className="text-xs font-bold tracking-wide pr-1">WhatsApp Trade Desk</span>
        </button>
      </div>

      {/* 2. MOBILE BOTTOM STICKY ACTION BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-[#1E2022] text-white border-t border-[#33373E] z-40 px-3 py-2.5 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href="tel:+919820011223"
          className="flex-1 bg-[#2C3036] hover:bg-[#383D45] text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#C2A379]" />
          <span>CALL</span>
        </a>

        <button
          onClick={handleWhatsApp}
          className="flex-1 bg-[#25D366] text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-sm"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-current" />
          <span>WHATSAPP</span>
        </button>

        <button
          onClick={() => setIsEnquiryDrawerOpen(true)}
          className="flex-1 bg-[#C2A379] text-[#1E2022] text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>ENQUIRE ({enquiryBasket.length})</span>
        </button>
      </div>
    </>
  );
};
