import React from 'react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from './BrandLogo';
import { X, Printer, Download, MessageSquare, CheckCircle, FileText, Building2 } from 'lucide-react';

export const QuoteModal: React.FC = () => {
  const { isQuoteModalOpen, setIsQuoteModalOpen, activeQuote, showToast } = useApp();

  if (!isQuoteModalOpen || !activeQuote) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const msg = `*NOORI MARBLES — QUOTATION ${activeQuote.quoteNumber}*%0A%0A*Project:* ${encodeURIComponent(activeQuote.projectTitle)}%0A*Client:* ${encodeURIComponent(activeQuote.customerName)}%0A*Grand Total:* ₹ ${activeQuote.grandTotal.toLocaleString('en-IN')}%0A*Validity:* Until ${activeQuote.validUntil}%0A%0APlease review the attached quotation.`;
    window.open(`https://wa.me/919820011223?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-[#ECE9E2] overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-none">
        {/* MODAL ACTION BAR (Hidden on Print) */}
        <div className="p-4 bg-[#1E2022] text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#C2A379]" />
            <span className="font-display text-sm font-bold tracking-wide">
              Official Quotation — {activeQuote.quoteNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Share WhatsApp</span>
            </button>

            <button
              onClick={() => setIsQuoteModalOpen(false)}
              className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE QUOTATION SHEET */}
        <div className="flex-1 overflow-y-auto p-8 sm:p-10 text-[#1E2022] print:p-0 space-y-8">
          {/* 1. LETTERHEAD */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b-2 border-[#1E2022] pb-6">
            <div>
              <div className="mb-2">
                <BrandLogo size="md" variant="dark" />
              </div>
              <p className="text-xs text-[#52575C] max-w-sm leading-relaxed mt-2">
                Central Logistics Park, Plot 45-48, Mankoli, Bhiwandi, Thane 421302.<br />
                <b>GSTIN:</b> 27AABCN8821N1ZX | <b>Email:</b> institutional@noorimarbles.com<br />
                <b>Trade Desk:</b> +91 98200 11223
              </p>
            </div>

            <div className="sm:text-right space-y-1">
              <span className="inline-block bg-[#F4EFE6] text-[#937549] text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                Commercial Quotation
              </span>
              <p className="font-mono text-sm font-bold text-[#1E2022] mt-1">{activeQuote.quoteNumber}</p>
              <p className="text-xs text-gray-500">Date: <b>{new Date(activeQuote.createdAt).toLocaleDateString('en-IN')}</b></p>
              <p className="text-xs text-red-600 font-semibold">Valid Until: <b>{activeQuote.validUntil}</b></p>
            </div>
          </div>

          {/* 2. CLIENT & PROJECT METADATA */}
          <div className="grid grid-cols-2 gap-6 bg-[#FAF9F6] p-4 rounded-xl border border-[#ECE9E2] text-xs">
            <div>
              <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider block mb-1">
                Billed / Quoted To:
              </span>
              <p className="font-bold text-sm text-[#1E2022]">{activeQuote.customerName}</p>
              {activeQuote.companyName && <p className="font-semibold text-gray-700">{activeQuote.companyName}</p>}
              <p className="text-gray-600">{activeQuote.customerPhone} • {activeQuote.customerEmail}</p>
              {activeQuote.gstin && <p className="font-mono text-gray-700 mt-1">Client GSTIN: <b>{activeQuote.gstin}</b></p>}
            </div>

            <div className="border-l border-[#E5E1D8] pl-6">
              <span className="text-[10px] font-bold text-[#937549] uppercase tracking-wider block mb-1">
                Project & Delivery Context:
              </span>
              <p className="font-bold text-[#1E2022]">{activeQuote.projectTitle}</p>
              <p className="text-gray-600 mt-1">Sales Executive: <b>{activeQuote.salesExecutive}</b></p>
              <p className="text-gray-600">Dispatch Hub: <b>Central Logistics Hub Bhiwandi</b></p>
            </div>
          </div>

          {/* 3. LINE ITEMS TABLE */}
          <div className="border border-[#ECE9E2] rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#1E2022] text-white">
                  <th className="py-3 px-3 font-semibold">#</th>
                  <th className="py-3 px-3 font-semibold">Material Description</th>
                  <th className="py-3 px-3 font-semibold">SKU</th>
                  <th className="py-3 px-3 font-semibold text-center">Qty</th>
                  <th className="py-3 px-3 font-semibold text-right">Unit Rate (₹)</th>
                  <th className="py-3 px-3 font-semibold text-right">Disc %</th>
                  <th className="py-3 px-3 font-semibold text-right">Taxable (₹)</th>
                  <th className="py-3 px-3 font-semibold text-right">GST 18%</th>
                  <th className="py-3 px-3 font-semibold text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE9E2]">
                {activeQuote.items.map((item, index) => (
                  <tr key={index} className="hover:bg-[#FAF9F6]">
                    <td className="py-3 px-3 text-gray-400 font-mono">{index + 1}</td>
                    <td className="py-3 px-3 font-bold text-[#1E2022]">{item.productName}</td>
                    <td className="py-3 px-3 font-mono text-gray-500 text-[11px]">{item.sku}</td>
                    <td className="py-3 px-3 text-center font-bold">{item.quantity} {item.unit}</td>
                    <td className="py-3 px-3 text-right">₹ {item.rate.toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-right text-gray-500">{item.discountPercent}%</td>
                    <td className="py-3 px-3 text-right font-medium">₹ {item.taxableAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                    <td className="py-3 px-3 text-right text-gray-500">₹ {(item.taxableAmount * 0.18).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                    <td className="py-3 px-3 text-right font-bold text-[#1E2022]">₹ {item.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4. TOTALS & BANK DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            <div className="space-y-3 bg-[#FAF9F6] p-4 rounded-xl border border-[#ECE9E2] text-xs">
              <span className="font-bold text-[#1E2022] uppercase tracking-wider block text-[11px]">
                NEFT / RTGS Bank Transfer Details:
              </span>
              <div className="space-y-1 text-gray-600 font-mono text-[11px]">
                <p>Account Name: <b>Noori Marbles LLP</b></p>
                <p>Bank: <b>HDFC Bank, Fort Branch, Mumbai</b></p>
                <p>A/C No: <b>50200088914201</b> (Current Account)</p>
                <p>IFSC Code: <b>HDFC0000060</b></p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Taxable Subtotal:</span>
                <span className="font-bold">₹ {activeQuote.subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">GST (CGST 9% + SGST 9% / IGST 18%):</span>
                <span className="font-bold">₹ {activeQuote.gstTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Loading & Freight:</span>
                <span className="font-bold">₹ {activeQuote.freightCharges.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2 border-t-2 border-[#1E2022] text-sm">
                <span className="font-display font-extrabold text-[#1E2022]">Final Quotation Value:</span>
                <span className="font-display font-extrabold text-base text-[#937549]">
                  ₹ {activeQuote.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          </div>

          {/* 5. TERMS & CONDITIONS */}
          <div className="border-t border-[#ECE9E2] pt-4 text-[11px] text-gray-500 space-y-1">
            <span className="font-bold uppercase tracking-wider text-gray-700 block">Terms & Conditions:</span>
            {activeQuote.terms.map((t, idx) => (
              <p key={idx}>• {t}</p>
            ))}
          </div>

          {/* SIGNATURE FOOTER */}
          <div className="pt-6 flex justify-between items-end text-xs text-gray-600 border-t border-[#ECE9E2]">
            <div>
              <p className="font-semibold text-[#1E2022]">For Noori Marbles LLP</p>
              <p className="text-[10px] text-gray-400">Authorised Signatory / Trade Specifier</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400">This is a system generated formal quotation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
