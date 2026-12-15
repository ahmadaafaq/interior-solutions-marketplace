import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { 
  User, 
  Heart, 
  ShoppingBag, 
  FileText, 
  CheckCircle,
  Eye
} from 'lucide-react';
import { Product, Quotation, Order, OrderItem } from '../types';

export const AccountPage: React.FC = () => {
  const { 
    currentUser, 
    setCurrentUser, 
    wishlist, 
    products, 
    orders, 
    quotations, 
    setActiveQuote, 
    setIsQuoteModalOpen, 
    currentRoute, 
    userMode, 
    navigate,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'quotes' | 'wishlist'>('profile');

  useEffect(() => {
    if (currentRoute.includes('tab=wishlist')) setActiveTab('wishlist');
    else if (currentRoute.includes('tab=orders')) setActiveTab('orders');
    else if (currentRoute.includes('tab=quotes')) setActiveTab('quotes');
  }, [currentRoute]);

  const wishlistedProducts = products.filter((p: Product) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#1E2022]">
              Client Account & Trade Portal
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Manage architectural specifications, saved wishlists, past invoices, and active trade quotations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500">Catalog Pricing:</span>
            <span className="text-xs bg-[#1E2022] text-white font-bold px-3 py-1.5 rounded-lg">
              {userMode} Mode
            </span>
          </div>
        </div>

        {/* TABS HEADER */}
        <div className="flex gap-2 border-b border-[#ECE9E2] pb-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'profile' ? 'bg-[#1E2022] text-white' : 'bg-white text-gray-600 border border-[#ECE9E2]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile & Business</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'wishlist' ? 'bg-[#1E2022] text-white' : 'bg-white text-gray-600 border border-[#ECE9E2]'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'quotes' ? 'bg-[#1E2022] text-white' : 'bg-white text-gray-600 border border-[#ECE9E2]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Commercial Quotes ({quotations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'orders' ? 'bg-[#1E2022] text-white' : 'bg-white text-gray-600 border border-[#ECE9E2]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Invoices ({orders.length})</span>
          </button>
        </div>

        {/* 1. PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-[#ECE9E2] space-y-6">
              <h3 className="font-display font-bold text-lg text-[#1E2022] pb-2 border-b border-[#ECE9E2]">
                Architectural Specifier Details
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-gray-500 uppercase block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={currentUser?.name || 'Ar. Rohan Mehta'} 
                    onChange={(e) => currentUser && setCurrentUser({ ...currentUser, name: e.target.value })}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-xl font-semibold text-[#1E2022]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-500 uppercase block mb-1">Company / Studio</label>
                  <input 
                    type="text" 
                    value={currentUser?.company || 'Atelier Architects LLP'} 
                    onChange={(e) => currentUser && setCurrentUser({ ...currentUser, company: e.target.value })}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-xl font-semibold text-[#1E2022]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-500 uppercase block mb-1">Email</label>
                    <input 
                      type="email" 
                      value={currentUser?.email || 'rohan@atelier.in'} 
                      readOnly
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-xl font-semibold text-[#1E2022]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-500 uppercase block mb-1">Phone</label>
                    <input 
                      type="tel" 
                      value={currentUser?.phone || '+91 98200 88776'} 
                      readOnly
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-3 rounded-xl font-semibold text-[#1E2022]"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => showToast('Profile details updated successfully!')}
                className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl transition-colors"
              >
                Save Details
              </button>
            </div>

            <div className="lg:col-span-6 bg-[#1E2022] text-white p-8 rounded-3xl border border-white/10 space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C2A379] font-bold">
                  B2B Trade Benefits
                </span>
                <h3 className="font-display text-2xl font-bold mt-1 mb-3">
                  AURA Specifier Privileges
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Your registered account qualifies for direct factory MOQ trade pricing, priority sample swatch dispatches within 24 hours, and 30-day interest-free credit terms upon verification.
                </p>

                <div className="space-y-3 pt-6 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <CheckCircle className="w-4 h-4 text-[#C2A379]" />
                    <span>Access to CAD, 3DS Max, and BIM material swatches</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <CheckCircle className="w-4 h-4 text-[#C2A379]" />
                    <span>Direct stock reservations at Bhiwandi Logistics Hub</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <CheckCircle className="w-4 h-4 text-[#C2A379]" />
                    <span>Complimentary dry-lay inspection before dispatch</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-gray-400">Account Type:</span>
                <span className="text-xs font-bold text-[#C2A379] bg-white/10 px-3 py-1 rounded-full">
                  Verified Architectural Studio
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 2. WISHLIST TAB */}
        {activeTab === 'wishlist' && (
          <div>
            {wishlistedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-[#ECE9E2] space-y-4 max-w-md mx-auto">
                <Heart className="w-12 h-12 text-[#937549] mx-auto opacity-50" />
                <h3 className="font-display font-bold text-lg text-[#1E2022]">
                  No Saved Materials in Wishlist
                </h3>
                <p className="text-xs text-gray-500">
                  Tap the heart icon on any surface or tile to bookmark it for future reference.
                </p>
                <button
                  onClick={() => navigate('/products')}
                  className="bg-[#1E2022] text-white text-xs font-bold uppercase px-6 py-2.5 rounded-xl"
                >
                  Browse Catalogue
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistedProducts.map((p: Product) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. QUOTATIONS TAB */}
        {activeTab === 'quotes' && (
          <div className="space-y-4">
            {quotations.map((quote: Quotation) => (
              <div
                key={quote.id}
                className="bg-white p-6 rounded-2xl border border-[#ECE9E2] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-[#937549]">
                      {quote.quoteNumber}
                    </span>
                    <span className="text-[10px] bg-[#FAF9F6] text-gray-600 px-2 py-0.5 rounded font-semibold">
                      {quote.items.length} Materials Included
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#1E2022]">
                    {quote.projectTitle}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Issued: <b>{new Date(quote.createdAt).toLocaleDateString('en-IN')}</b> • Valid until: <b>{quote.validUntil}</b>
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block">Total Value</span>
                    <span className="font-display font-extrabold text-base text-[#1E2022]">
                      ₹ {quote.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setActiveQuote(quote);
                      setIsQuoteModalOpen(true);
                    }}
                    className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View / Print PDF</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.map((order: Order) => (
              <div
                key={order.id}
                className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#ECE9E2]">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#1E2022]">
                      Order #{order.orderNumber}
                    </span>
                    <p className="text-[11px] text-gray-500">
                      Date: {new Date(order.createdAt).toLocaleDateString('en-IN')} • Warehouse: <b>{order.warehouseId}</b>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full">
                      Status: {order.status}
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {order.items.map((item: OrderItem, idx: number) => (
                    <div key={idx} className="py-2.5 flex justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#1E2022]">{item.productName}</span>
                        <span className="text-gray-500 block font-mono text-[11px]">SKU: {item.sku}</span>
                      </div>
                      <div className="text-right">
                        <span>{item.quantity} {item.unit}</span>
                        <span className="font-bold text-[#1E2022] block">₹ {item.totalPrice.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#ECE9E2] flex justify-between items-center text-xs">
                  <span className="text-gray-500">Delivery Address: <b>{order.shippingAddress}</b></span>
                  <div className="text-right">
                    <span className="text-gray-400 mr-2">Grand Total:</span>
                    <span className="font-display font-extrabold text-sm text-[#1E2022]">
                      ₹ {order.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
