import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Trash2, 
  FileText, 
  MessageSquare, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Sparkles,
  Plus,
  Minus
} from 'lucide-react';
import { ProductUnit } from '../../types';

export const EnquiryDrawer: React.FC = () => {
  const { 
    isEnquiryDrawerOpen, 
    setIsEnquiryDrawerOpen, 
    enquiryBasket, 
    removeFromEnquiry, 
    updateEnquiryQuantity, 
    clearEnquiry, 
    createQuotation, 
    setActiveQuote, 
    setIsQuoteModalOpen, 
    currentUser,
    userMode,
    showToast
  } = useApp();

  const [projectTitle, setProjectTitle] = useState('New Residential / Commercial Project');
  const [siteLocation, setSiteLocation] = useState('Mumbai Site Delivery');
  const [customerGstin, setCustomerGstin] = useState('27AABCS1429B1ZX');

  if (!isEnquiryDrawerOpen) return null;

  const handleCreateQuotation = () => {
    if (enquiryBasket.length === 0) return;

    const items = enquiryBasket.map(item => {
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

    const subtotal = items.reduce((sum, i) => sum + i.taxableAmount, 0);
    const gstTotal = subtotal * 0.18;
    const freightCharges = 3500;
    const grandTotal = subtotal + gstTotal + freightCharges;

    const newQuote = createQuotation({
      customerId: 'cust-temp',
      customerName: currentUser?.name || 'Valued Architectural Client',
      companyName: currentUser?.company || 'Architectural Studio',
      customerEmail: currentUser?.email || 'client@trade.in',
      customerPhone: currentUser?.phone || '+91 98200 11223',
      gstin: customerGstin,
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
      salesExecutive: 'Siddharth Rao (AURA Trade Desk)'
    });

    setActiveQuote(newQuote);
    setIsEnquiryDrawerOpen(false);
    setIsQuoteModalOpen(true);
  };

  const handleWhatsAppEnquiry = () => {
    if (enquiryBasket.length === 0) return;
    const list = enquiryBasket.map((i, idx) => 
      `${idx + 1}. *${i.product.name}* (${i.product.sku})%0A   • Qty: *${i.quantity} ${i.unit}*%0A   • Target Site: ${siteLocation}`
    ).join('%0A%0A');

    const msg = `*AURA SURFACES — B2B QUOTATION ENQUIRY*%0A%0A*Project:* ${encodeURIComponent(projectTitle)}%0A*Client:* ${encodeURIComponent(currentUser?.name || 'Architectural Specifier')}%0A%0A*Requested Materials:*%0A${list}%0A%0APlease provide immediate formal quote & stock availability.`;
    window.open(`https://wa.me/919820011223?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* BACKDROP */}
      <div 
        onClick={() => setIsEnquiryDrawerOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* 1. HEADER */}
          <div className="p-6 border-b border-[#ECE9E2] bg-[#FAF9F6]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#1E2022] text-[#C2A379] rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1E2022]">
                    Trade & B2B Enquiry Basket
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    {enquiryBasket.length} material specification items selected
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsEnquiryDrawerOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 hover:bg-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* PROJECT CONTEXT TAGS */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Project Name</label>
                <input 
                  type="text" 
                  value={projectTitle} 
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full text-xs bg-white border border-[#E5E1D8] px-2.5 py-1.5 rounded focus:outline-none focus:border-[#937549]"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Site Location</label>
                <input 
                  type="text" 
                  value={siteLocation} 
                  onChange={(e) => setSiteLocation(e.target.value)}
                  className="w-full text-xs bg-white border border-[#E5E1D8] px-2.5 py-1.5 rounded focus:outline-none focus:border-[#937549]"
                />
              </div>
            </div>
          </div>

          {/* 2. ITEM LIST */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {enquiryBasket.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#F4EFE6] text-[#937549] mx-auto flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-[#1E2022]">
                  Your Enquiry Basket is Empty
                </h3>
                <p className="text-xs text-[#8C877D] max-w-xs mx-auto">
                  Browse tiles, Italian marble, bathroom sanitaryware, and plywood sheets and click "Add to Enquiry" to build a project bill of quantities.
                </p>
              </div>
            ) : (
              enquiryBasket.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] flex gap-4 relative group"
                >
                  <img 
                    src={item.product.primaryImage} 
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg bg-white border border-[#E5E1D8] shrink-0" 
                  />

                  <div className="flex-1">
                    <div className="flex items-start justify-between pr-6">
                      <div>
                        <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider block">
                          {item.product.brand} • {item.product.category}
                        </span>
                        <h4 className="font-display font-bold text-xs text-[#1E2022] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <span className="text-[11px] text-gray-500 font-mono">
                          SKU: {item.product.sku}
                        </span>
                      </div>
                    </div>

                    {/* QUANTITY & UNIT MODIFIER */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-medium">Req Qty:</span>
                        <div className="flex items-center border border-[#DCD8CE] bg-white rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateEnquiryQuantity(item.id, Math.max(1, item.quantity - 5))}
                            className="p-1 hover:bg-gray-100 text-gray-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <input 
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateEnquiryQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-14 text-center text-xs font-bold py-1 focus:outline-none" 
                          />
                          <button
                            onClick={() => updateEnquiryQuantity(item.id, item.quantity + 5)}
                            className="p-1 hover:bg-gray-100 text-gray-600"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-bold text-[#1E2022]">
                          {item.unit}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-extrabold text-[#1E2022] block font-display">
                          Est. ₹ {((userMode === 'RETAIL' ? item.product.retailPrice : item.product.wholesalePrice) * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromEnquiry(item.id)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* 3. FOOTER ACTIONS */}
          {enquiryBasket.length > 0 && (
            <div className="p-6 border-t border-[#ECE9E2] bg-white space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Total Materials: <b>{enquiryBasket.length} Categories</b></span>
                <button 
                  onClick={clearEnquiry}
                  className="text-red-500 hover:underline text-[11px]"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleWhatsAppEnquiry}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp Quote</span>
                </button>

                <button
                  onClick={handleCreateQuotation}
                  className="w-full bg-[#1E2022] hover:bg-[#937549] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#C2A379]" />
                  <span>Generate PDF Quote</span>
                </button>
              </div>

              <p className="text-[10px] text-center text-[#8C877D]">
                Official PDF quotation contains 18% GST calculation, freight terms, bank details & 15-day price freeze.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
