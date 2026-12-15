import React, { useState } from 'react';
import { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { Heart, Eye, FileText, ShoppingBag, Check, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { 
    userMode, 
    addToCart, 
    addToEnquiry, 
    toggleWishlist, 
    isWishlisted, 
    setActiveQuickViewProduct,
    navigate 
  } = useApp();

  const [isHovered, setIsHovered] = useState(false);
  const isSaved = isWishlisted(product.id);

  const displayPrice = userMode === 'RETAIL' ? product.retailPrice : product.wholesalePrice;
  const originalPrice = product.mrp;

  const handleCardClick = () => {
    navigate(`/products/${product.slug}`);
  };

  return (
    <div 
      className={`group relative bg-white rounded-xl border border-[#ECE9E2] hover:border-[#C2A379] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. IMAGE CONTAINER */}
      <div className="relative aspect-[4/3] bg-[#F7F6F2] overflow-hidden cursor-pointer" onClick={handleCardClick}>
        <img 
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.primaryImage} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* TOP BADGES */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isFeatured && (
            <span className="bg-[#1E2022] text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              Featured
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#937549] text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              New Arrival
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#C2A379] text-[#1E2022] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              Top Spec
            </span>
          )}
        </div>

        {/* TOP RIGHT WISHLIST & QUICKVIEW BUTTONS */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full shadow-md backdrop-blur-md transition-all ${
              isSaved 
                ? 'bg-red-50 text-red-600' 
                : 'bg-white/85 hover:bg-white text-gray-700 hover:text-red-500'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveQuickViewProduct(product);
            }}
            className="p-2 rounded-full bg-white/85 hover:bg-white text-gray-700 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all hover:scale-105"
            title="Quick View Specs"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* BRAND LABEL WATERMARK */}
        <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[11px] font-semibold text-[#1E2022] shadow-2xs">
          {product.brand}
        </div>
      </div>

      {/* 2. PRODUCT DETAILS */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* CATEGORY & SIZE/FINISH */}
          <div className="flex items-center justify-between text-[11px] text-[#8C877D] font-medium mb-1">
            <span>{product.category}</span>
            {product.size && (
              <span className="text-[#1E2022] bg-[#F4EFE6] px-1.5 py-0.5 rounded font-semibold text-[10px]">
                {product.size}
              </span>
            )}
          </div>

          {/* TITLE */}
          <h3 
            onClick={handleCardClick}
            className="font-display font-bold text-sm text-[#1E2022] hover:text-[#937549] cursor-pointer transition-colors line-clamp-2 leading-snug mb-2"
          >
            {product.name}
          </h3>

          {/* ATTRIBUTE TAGS */}
          <div className="flex flex-wrap gap-1.5 mb-3 text-[10px] text-[#6B7280]">
            {product.finish && (
              <span className="bg-[#F8F7F4] border border-[#ECE9E2] px-1.5 py-0.5 rounded">
                {product.finish}
              </span>
            )}
            {product.thickness && (
              <span className="bg-[#F8F7F4] border border-[#ECE9E2] px-1.5 py-0.5 rounded">
                {product.thickness}
              </span>
            )}
            {product.color && (
              <span className="bg-[#F8F7F4] border border-[#ECE9E2] px-1.5 py-0.5 rounded line-clamp-1 max-w-[120px]">
                {product.color}
              </span>
            )}
          </div>
        </div>

        {/* PRICING & STOCK */}
        <div className="pt-2 border-t border-[#F2EFE9]">
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-[#1E2022] font-display">
                  ₹ {displayPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-[#8C877D] font-medium">
                  / {product.unit}
                </span>
              </div>
              {originalPrice > displayPrice && (
                <span className="text-[10px] text-[#9CA3AF] line-through block -mt-0.5">
                  MRP ₹ {originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {userMode !== 'RETAIL' && (
              <span className="text-[9px] bg-[#EBF5EE] text-[#227244] font-bold px-1.5 py-0.5 rounded uppercase">
                B2B MOQ: {product.moq} {product.unit}
              </span>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              onClick={() => addToEnquiry(product, userMode === 'RETAIL' ? 1 : product.moq)}
              className="w-full bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] text-xs font-semibold py-2 px-2 rounded-lg transition-colors flex items-center justify-center gap-1"
              title="Add to B2B Quotation Enquiry"
            >
              <FileText className="w-3.5 h-3.5 text-[#937549]" />
              <span>Enquire</span>
            </button>

            <button
              onClick={() => addToCart(product, 1)}
              className="w-full bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-semibold py-2 px-2 rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm"
              title="Add to Cart for Online Purchase"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
