import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Truck, 
  CheckCircle
} from 'lucide-react';
import { CartItem, OrderItem } from '../types';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    createOrder, 
    userMode, 
    currentUser, 
    navigate,
    showToast 
  } = useApp();

  const [pincode, setPincode] = useState('400053');
  const [pincodeChecked, setPincodeChecked] = useState(true);
  const [requireGstInvoice, setRequireGstInvoice] = useState(true);
  const [gstin, setGstin] = useState('27AABCS1429B1ZX');
  const [companyName, setCompanyName] = useState('Noori Design Studio');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [placedOrderNumber, setPlacedOrderNumber] = useState('');

  const subtotal = cart.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
  const gstTotal = subtotal * 0.18;
  const freight = subtotal > 50000 ? 0 : 2500;
  const grandTotal = subtotal + gstTotal + freight;

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const items: OrderItem[] = cart.map((i: CartItem) => ({
      productId: i.productId,
      productName: i.product.name,
      sku: i.product.sku,
      quantity: i.quantity,
      unit: i.unit,
      unitPrice: i.price,
      totalPrice: i.price * i.quantity
    }));

    const newOrder = createOrder({
      customerId: 'cust-direct',
      customerName: currentUser?.name || 'Retail Client',
      customerPhone: currentUser?.phone || '+91 98200 11223',
      customerEmail: currentUser?.email || 'client@noorimarbles.com',
      customerType: userMode,
      items,
      subtotal,
      discountAmount: 0,
      taxAmount: gstTotal,
      shippingCharges: freight,
      grandTotal,
      paymentMethod: 'Bank Transfer / NEFT',
      paymentStatus: 'Pending',
      status: 'Confirmed',
      warehouseId: 'WH-MUM-01',
      shippingAddress: `Plot 14, Lotus Grand Avenue, Andheri West, Mumbai - ${pincode} (${requireGstInvoice ? companyName + ' GST: ' + gstin : 'Standard Delivery'})`
    });

    setPlacedOrderNumber(newOrder.orderNumber);
    setIsOrderPlaced(true);
    clearCart();
  };

  if (isOrderPlaced) {
    return (
      <div className="bg-[#FAF9F6] min-h-screen py-16">
        <div className="max-w-xl mx-auto px-4 text-center bg-white p-10 rounded-3xl border border-[#ECE9E2] shadow-xl space-y-6">
          <div className="w-16 h-16 bg-[#EBF5EE] text-[#227244] rounded-full mx-auto flex items-center justify-center">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold text-[#937549] uppercase tracking-wider block mb-1">
              Order Dispatched to Warehouse
            </span>
            <h1 className="font-display text-2xl font-bold text-[#1E2022]">
              Order Confirmed: {placedOrderNumber}
            </h1>
            <p className="text-xs text-gray-500 mt-2">
              Our Bhiwandi Central Logistics team is assembling your material consignment. A formal tax invoice and dispatch docket have been generated.
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-4 rounded-xl text-left text-xs space-y-1.5 border border-[#ECE9E2]">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Value:</span>
              <span className="font-bold text-[#1E2022]">₹ {grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery Pincode:</span>
              <span className="font-semibold text-gray-800">{pincode} (Mumbai Metro Hub)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Logistics Transit:</span>
              <span className="font-semibold text-emerald-700">Dispatched via AURA Express Fleet</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/admin')}
              className="flex-1 bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-colors"
            >
              View in Admin ERP
            </button>
            <button
              onClick={() => navigate('/products')}
              className="flex-1 bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2022]">
            Shopping Bag & Purchase Order
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            Review material items, enter site delivery destination, and proceed to official billing.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-[#ECE9E2] space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F4EFE6] text-[#937549] mx-auto flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#1E2022]">
              Your Shopping Bag is Empty
            </h2>
            <p className="text-xs text-[#8C877D]">
              Explore our architectural porcelain tiles, Italian marble, bathroom sanitaryware, and plywood boards.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* CART ITEMS LIST */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item: CartItem) => (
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
                      <p className="text-xs font-bold text-[#1E2022] mt-1">
                        ₹ {item.price.toLocaleString('en-IN')} / {item.unit}
                      </p>
                    </div>
                  </div>

                  {/* QUANTITY & ACTIONS */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center border border-[#DCD8CE] bg-[#FAF9F6] rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-1.5 hover:bg-gray-200 text-gray-600"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input 
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateCartQuantity(item.id, parseInt(e.target.value) || 1)}
                        className="w-12 text-center text-xs font-bold py-1 bg-transparent focus:outline-none" 
                      />
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-gray-200 text-gray-600"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[90px]">
                      <span className="font-display font-bold text-sm text-[#1E2022] block">
                        ₹ {(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => navigate('/products')}
                  className="text-xs font-bold text-[#937549] hover:underline"
                >
                  ← Add More Materials from Catalogue
                </button>
                <button
                  onClick={clearCart}
                  className="text-xs text-red-500 hover:underline"
                >
                  Clear Bag
                </button>
              </div>
            </div>

            {/* ORDER SUMMARY SIDEBAR */}
            <div className="lg:col-span-4 space-y-6">
              {/* PINCODE & FREIGHT ESTIMATE */}
              <div className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-3">
                <span className="text-xs font-bold text-[#1E2022] uppercase tracking-wider flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#937549]" />
                  <span>Site Delivery Check</span>
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit Pincode"
                    className="flex-1 bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-lg text-xs font-bold text-[#1E2022] focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      setPincodeChecked(true);
                      showToast(`Serviceable via Central Bhiwandi Logistics Hub!`);
                    }}
                    className="bg-[#1E2022] text-white text-xs font-bold px-3 py-2 rounded-lg"
                  >
                    Check
                  </button>
                </div>
                {pincodeChecked && (
                  <p className="text-[11px] text-emerald-700 flex items-center gap-1 font-semibold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Direct Delivery from Central Hub in 2-3 Days
                  </p>
                )}
              </div>

              {/* GST INVOICE TOGGLE */}
              <div className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-3">
                <label className="flex items-center gap-2 text-xs font-bold text-[#1E2022] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requireGstInvoice}
                    onChange={(e) => setRequireGstInvoice(e.target.checked)}
                    className="rounded text-[#937549] focus:ring-0"
                  />
                  <span>Claim GST Input Tax Credit (18%)</span>
                </label>

                {requireGstInvoice && (
                  <div className="space-y-2 pt-2 text-xs">
                    <input
                      type="text"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      placeholder="Company GSTIN (e.g. 27AABCS1429B1ZX)"
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-lg font-mono text-xs focus:outline-none"
                    />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Registered Company / Firm Name"
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-lg text-xs focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* TOTALS CARD */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-3">
                <h3 className="font-display font-bold text-sm text-[#1E2022] uppercase tracking-wider pb-2 border-b border-[#ECE9E2]">
                  Payment Summary
                </h3>

                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Taxable Subtotal:</span>
                    <span className="font-bold text-[#1E2022]">₹ {subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18% Statutory):</span>
                    <span className="font-bold text-[#1E2022]">₹ {gstTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Logistics / Freight:</span>
                    <span className="font-bold text-[#1E2022]">
                      {freight === 0 ? <span className="text-emerald-700">FREE</span> : `₹ ${freight}`}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-t-2 border-[#1E2022] text-sm">
                    <span className="font-display font-extrabold text-[#1E2022]">Grand Total:</span>
                    <span className="font-display font-extrabold text-base text-[#937549]">
                      ₹ {grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#1E2022] hover:bg-[#937549] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors mt-4"
                >
                  <span>Confirm Order & Generate Invoice</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[10px] text-center text-[#8C877D]">
                  Secure transactions with official GST invoicing & verified stock availability.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
