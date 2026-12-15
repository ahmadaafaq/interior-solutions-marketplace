import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Heart, ShoppingBag, FileText, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export const QuickViewModal: React.FC = () => {
  const { 
    activeQuickViewProduct, 
    setActiveQuickViewProduct, 
    addToCart, 
    addToEnquiry, 
    userMode, 
    toggleWishlist, 
    isWishlisted,
    navigate 
  } = useApp();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedQty, setSelectedQty] = useState(1);

  if (!activeQuickViewProduct) return null;

  const product = activeQuickViewProduct;
  const isSaved = isWishlisted(product.id);
  const displayPrice = userMode === 'RETAIL' ? product.retailPrice : product.wholesalePrice;
  const originalPrice = product.mrp;
  const images = product.images.length > 0 ? product.images : [product.primaryImage];

  const handleFullDetails = () => {
    setActiveQuickViewProduct(null);
    navigate(`/products/${product.slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-[#ECE9E2] overflow-hidden flex flex-col md:flex-row relative animate-in zoom-in-95 duration-150 max-h-[90vh]"
      >
        <button
          onClick={() => setActiveQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 text-gray-500 hover:text-gray-900 bg-white/80 hover:bg-white rounded-full shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* IMAGE GALLERY */}
        <div className="md:w-1/2 bg-[#F7F6F2] p-6 flex flex-col justify-between">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#E5E1D8] mb-4">
            <img 
              src={images[selectedImageIndex] || product.primaryImage} 
              alt={product.name}
              className="w-full h-full object-cover" 
            />
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx ? 'border-[#937549]' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* PRODUCT DETAILS */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold text-[#937549] uppercase tracking-wider">
                {product.brand}
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-500 font-mono">
                SKU: {product.sku}
              </span>
            </div>

            <h2 className="font-display text-xl font-bold text-[#1E2022] leading-snug mb-3">
              {product.name}
            </h2>

            {/* PRICE */}
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-extrabold text-[#1E2022] font-display">
                ₹ {displayPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#8C877D] font-medium">
                / {product.unit}
              </span>
              {originalPrice > displayPrice && (
                <span className="text-xs text-gray-400 line-through">
                  MRP ₹ {originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
              {product.shortDescription || product.description}
            </p>

            {/* SPEC HIGHLIGHTS */}
            <div className="space-y-1.5 text-xs text-gray-700 bg-[#FAF9F6] p-3 rounded-lg border border-[#ECE9E2] mb-6">
              {product.size && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Dimensions:</span>
                  <span className="font-semibold">{product.size}</span>
                </div>
              )}
              {product.finish && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Surface Finish:</span>
                  <span className="font-semibold">{product.finish}</span>
                </div>
              )}
              {product.material && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Material Grade:</span>
                  <span className="font-semibold">{product.material}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Dispatch Hub:</span>
                <span className="font-semibold">{product.warehouseName}</span>
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="space-y-3 pt-4 border-t border-[#ECE9E2]">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  addToEnquiry(product, selectedQty);
                  setActiveQuickViewProduct(null);
                }}
                className="w-full bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText className="w-4 h-4 text-[#937549]" />
                <span>Add to Enquiry</span>
              </button>

              <button
                onClick={() => {
                  addToCart(product, selectedQty);
                  setActiveQuickViewProduct(null);
                }}
                className="w-full bg-[#1E2022] hover:bg-[#937549] text-white py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online</span>
              </button>
            </div>

            <button
              onClick={handleFullDetails}
              className="w-full text-center text-xs text-[#937549] font-bold hover:underline flex items-center justify-center gap-1 pt-1"
            >
              <span>View Full Technical Specification Sheet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
