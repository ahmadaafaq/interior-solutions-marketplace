import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Trash2, 
  Plus, 
  Minus, 
  MessageSquare, 
  Sparkles
} from 'lucide-react';
import { EnquiryItem } from '../types';

export const EnquiryPage: React.FC = () => {
  const { 
    enquiryBasket, 
    removeFromEnquiry, 
    updateEnquiryQuantity, 
    createQuotation, 
    setActiveQuote, 
    setIsQuoteModalOpen, 
    currentUser, 
    userMode, 
    navigate
  } = useApp();

  const [projectTitle, setProjectTitle] = useState('Luxury Residential Villa Project');
  const [siteLocation, setSiteLocation] = useState('Bandra West, Mumbai');
  const [clientGstin, setClientGstin] = useState('27AABCS1429B1ZX');
  const [clientCompany, setClientCompany] = useState('Atelier Architects');

  const handleGenerateQuote = () => {
    if (enquiryBasket.length === 0) return;

    const items = enquiryBasket.map((item: EnquiryItem) => {
      const rate = userMode === 'RETAIL' ? item.product.retailPrice : item.product.wholesalePrice;
      const discountPercent = userMode === 'RETAIL' ? 0 : 5;
      const taxableAmount = (rate * item.quantity) * (1 - discountPercent / 100);
      const gstPercent = 18;
      const totalAmount = taxableAmount * 1.18;

      return {
        productId: item.productId,
        productName: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unit: item.unit,
        rate,
        discountPercent,
        taxableAmount,
        gstPercent,
        totalAmount
      };
    });

    const subtotal = items.reduce((sum: number, i: any) => sum + i.taxableAmount, 0);
    const gstTotal = subtotal * 0.18;
    const freightCharges = 3500;
    const grandTotal = subtotal + gstTotal + freightCharges;

    const quote = createQuotation({
      customerId: 'cust-b2b',
      customerName: currentUser?.name || 'Architectural Specifier',
      companyName: clientCompany,
      customerEmail: currentUser?.email || 'specifier@atelier.in',
      customerPhone: currentUser?.phone || '+91 98200 11223',
      gstin: clientGstin,
      projectTitle,
      items,
      subtotal,
      overallDiscount: 0,
      gstTotal,
      freightCharges,
      grandTotal,
      status: 'Draft',
      validUntil: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      terms: [
        'Prices are strictly valid for 15 days from quote issuance.',
        'Payment: 50% advance with order confirmation, balance before truck dispatch.',
        'Material dispatch directly from Central Logistics Hub Bhiwandi.',
        'GST 18% inclusive as per Government of India statutory rules.'
      ],
      salesExecutive: 'Siddharth Rao (AURA Senior Trade Desk)'
    });

    setActiveQuote(quote);
    setIsQuoteModalOpen(true);
  };

  const handleWhatsApp = () => {
    if (enquiryBasket.length === 0) return;
    const itemsList = enquiryBasket.map((i: EnquiryItem, idx: number) => 
      `${idx + 1}. *${i.product.name}* (${i.product.sku})%0A   • Qty: *${i.quantity} ${i.unit}*%0A   • Site: ${siteLocation}`
    ).join('%0A%0A');

    const msg = `*AURA SURFACES — B2B QUOTATION ENQUIRY*%0A%0A*Project:* ${encodeURIComponent(projectTitle)}%0A*Company:* ${encodeURIComponent(clientCompany)}%0A%0A*Bill of Materials:*%0A${itemsList}%0A%0APlease share official trade pricing and dispatch schedule.`;
    window.open(`https://wa.me/919820011223?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Bill of Quantities (BOQ)</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2022]">
            Trade & B2B Quotation Desk
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            Build project material specifications, configure volume quantities, and generate formal printable PDF quotations with 18% GST and statutory terms.
          </p>
        </div>

        {enquiryBasket.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-[#ECE9E2] space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F4EFE6] text-[#937549] mx-auto flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#1E2022]">
              Your Enquiry Basket is Empty
            </h2>
            <p className="text-xs text-[#8C877D]">
              Browse porcelain tiles, Italian marble blocks, sanitaryware suites, and timber boards, and click "Add to Enquiry".
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors"
            >
              Browse Catalogue
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* LEFT: ENQUIRY ITEMS */}
            <div className="lg:col-span-8 space-y-4">
              {/* PROJECT HEADER CARD */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-4">
                <h3 className="font-display font-bold text-sm text-[#1E2022] uppercase tracking-wider">
                  Project & Client Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Project Name</label>
                    <input 
                      type="text" 
                      value={projectTitle} 
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg font-semibold text-[#1E2022] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Firm / Studio Name</label>
                    <input 
                      type="text" 
                      value={clientCompany} 
                      onChange={(e) => setClientCompany(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg font-semibold text-[#1E2022] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Site Delivery Location</label>
                    <input 
                      type="text" 
                      value={siteLocation} 
                      onChange={(e) => setSiteLocation(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg font-semibold text-[#1E2022] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">GSTIN Number</label>
                    <input 
                      type="text" 
                      value={clientGstin} 
                      onChange={(e) => setClientGstin(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg font-mono text-[#1E2022] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* LIST OF MATERIALS */}
              {enquiryBasket.map((item: EnquiryItem) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-[#ECE9E2] flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img 
                      src={item.product.primaryImage} 
                      alt={item.product.name}
                      className="w-20 h-20 rounded-xl object-cover bg-gray-100 border border-[#E5E1D8] shrink-0" 
                    />
                    <div>
                      <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider">
                        {item.product.brand} • {item.product.category}
                      </span>
                      <h3 className="font-display font-bold text-sm text-[#1E2022] leading-snug">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-mono">
                        SKU: {item.product.sku}
                      </p>
                      <p className="text-xs font-semibold text-gray-700 mt-1">
                        Est. Unit Rate: ₹ {(userMode === 'RETAIL' ? item.product.retailPrice : item.product.wholesalePrice).toLocaleString('en-IN')} / {item.unit}
                      </p>
                    </div>
                  </div>

                  {/* QUANTITY & ACTIONS */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 font-medium">Qty:</span>
                      <div className="flex items-center border border-[#DCD8CE] bg-[#FAF9F6] rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateEnquiryQuantity(item.id, Math.max(1, item.quantity - 5))}
                          className="p-1.5 hover:bg-gray-200 text-gray-600"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input 
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateEnquiryQuantity(item.id, parseInt(e.target.value) || 1)}
                          className="w-14 text-center text-xs font-bold py-1 bg-transparent focus:outline-none" 
                        />
                        <button
                          onClick={() => updateEnquiryQuantity(item.id, item.quantity + 5)}
                          className="p-1.5 hover:bg-gray-200 text-gray-600"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-[#1E2022]">
                        {item.unit}
                      </span>
                    </div>

                    <button
                      onClick={() => removeFromEnquiry(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: QUOTE GENERATION ACTION */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-4">
                <h3 className="font-display font-bold text-sm text-[#1E2022] uppercase tracking-wider pb-2 border-b border-[#ECE9E2]">
                  Quotation Actions
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  Generating a formal quotation locks in 15-day pricing, itemizes 18% GST statutory breakdown, and provides official bank RTGS details for direct procurement.
                </p>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleGenerateQuote}
                    className="w-full bg-[#1E2022] hover:bg-[#937549] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#C2A379]" />
                    <span>Generate Official PDF Quote</span>
                  </button>

                  <button
                    onClick={handleWhatsApp}
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Send BOQ via WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
