import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { 
  Heart, 
  Share2, 
  ShoppingBag, 
  FileText, 
  Calculator, 
  MessageSquare,
  Plus,
  Minus,
  Download
} from 'lucide-react';
import { Product, SpecificationItem } from '../types';

interface ProductDetailPageProps {
  slug?: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { 
    products, 
    currentRoute, 
    addToCart, 
    addToEnquiry, 
    toggleWishlist, 
    isWishlisted, 
    userMode, 
    navigate,
    showToast 
  } = useApp();

  // Extract slug from route if not directly passed as prop
  const currentSlug = slug || currentRoute.replace('/products/', '').split('?')[0];
  const product = products.find((p: Product) => p.slug === currentSlug) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);

  // Material Calculator States
  const [calcLength, setCalcLength] = useState<number>(15); // ft
  const [calcWidth, setCalcWidth] = useState<number>(12); // ft
  const [wastagePercent, setWastagePercent] = useState<number>(10); // %

  const isSaved = isWishlisted(product.id);
  const displayPrice = userMode === 'RETAIL' ? product.retailPrice : product.wholesalePrice;
  const originalPrice = product.mrp;
  const images = product.images.length > 0 ? product.images : [product.primaryImage];

  // Calculator calculations
  const rawSqFt = calcLength * calcWidth;
  const totalSqFtWithWastage = Math.ceil(rawSqFt * (1 + wastagePercent / 100));

  // Determine coverage per unit
  const coveragePerUnit = product.category === 'Tiles' ? 31.0 : (product.category === 'Plywood & Boards' ? 32.0 : 1.0);
  const calculatedUnitsNeeded = Math.ceil(totalSqFtWithWastage / coveragePerUnit);
  const estimatedCost = calculatedUnitsNeeded * displayPrice;

  // Related products
  const relatedProducts = useMemo(() => {
    return products
      .filter((p: Product) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} at AURA Surfaces & Materials`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  const handleWhatsAppInquiry = () => {
    const text = `Hello AURA Surfaces, I am reviewing the *${product.name}* (SKU: *${product.sku}*).%0A%0A*Specifications:*%0A• Brand: ${product.brand}%0A• Size: ${product.size || 'Standard'}%0A• Finish: ${product.finish || 'Standard'}%0A%0APlease share bulk trade pricing, sample availability, and transit lead time to my site.`;
    window.open(`https://wa.me/919820011223?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-[#937549]">Home</button>
          <span>/</span>
          <button onClick={() => navigate('/products')} className="hover:text-[#937549]">Catalogue</button>
          <span>/</span>
          <button onClick={() => navigate(`/products?category=${encodeURIComponent(product.category)}`)} className="hover:text-[#937549]">
            {product.category}
          </button>
          <span>/</span>
          <span className="font-semibold text-[#1E2022] truncate max-w-xs">{product.name}</span>
        </div>

        {/* 1. TOP PRODUCT SHOWCASE: GALLERY & SPECS OVERVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white rounded-3xl p-6 sm:p-10 border border-[#ECE9E2] shadow-sm mb-12">
          {/* LEFT: HIGH-RES GALLERY */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* MAIN IMAGE */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7F6F2] border border-[#E5E1D8] mb-4">
              <img 
                src={images[activeImageIndex] || product.primaryImage} 
                alt={product.name}
                className="w-full h-full object-cover" 
              />

              {/* FLOATING BADGES */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <span className="bg-[#1E2022] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                  {product.brand}
                </span>
                {product.isFeatured && (
                  <span className="bg-[#937549] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                    Top Spec
                  </span>
                )}
              </div>

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2.5 rounded-full shadow-md backdrop-blur-md transition-colors ${
                    isSaved ? 'bg-red-50 text-red-600' : 'bg-white/90 hover:bg-white text-gray-700'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-700 shadow-md backdrop-blur-md transition-colors"
                  title="Share Specification"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* THUMBNAIL SELECTOR */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx ? 'border-[#937549] shadow-md' : 'border-[#ECE9E2] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: PRICING, SPECS & ACTION HUB */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-[#937549] uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="text-gray-300">•</span>
                <span className="font-mono text-xs text-gray-500 font-semibold">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2022] leading-tight mb-3">
                {product.name}
              </h1>

              {/* PRICING BLOCK */}
              <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#ECE9E2] mb-4">
                <div className="flex items-baseline justify-between mb-1">
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      {userMode === 'RETAIL' ? 'Standard Retail Price' : 'Wholesale B2B Rate'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-[#1E2022] font-display">
                        ₹ {displayPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-semibold text-[#8C877D]">
                        / {product.unit}
                      </span>
                    </div>
                  </div>

                  {originalPrice > displayPrice && (
                    <div className="text-right">
                      <span className="text-xs text-gray-400 line-through block">
                        MRP ₹ {originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Save {Math.round(((originalPrice - displayPrice) / originalPrice) * 100)}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-[11px] text-gray-500 mt-2 pt-2 border-t border-[#ECE9E2] flex items-center justify-between">
                  <span>GST: <b>18% Applicable</b></span>
                  <span>Wholesale MOQ: <b>{product.moq} {product.unit}</b></span>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="text-xs sm:text-sm text-[#52575C] leading-relaxed mb-6">
                {product.description}
              </p>

              {/* KEY ATTRIBUTES PILLS */}
              <div className="grid grid-cols-2 gap-2 text-xs mb-6">
                {product.size && (
                  <div className="bg-white border border-[#E5E1D8] p-2.5 rounded-lg">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Size</span>
                    <span className="font-semibold text-gray-800">{product.size}</span>
                  </div>
                )}
                {product.finish && (
                  <div className="bg-white border border-[#E5E1D8] p-2.5 rounded-lg">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Surface Finish</span>
                    <span className="font-semibold text-gray-800">{product.finish}</span>
                  </div>
                )}
                {product.thickness && (
                  <div className="bg-white border border-[#E5E1D8] p-2.5 rounded-lg">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Thickness</span>
                    <span className="font-semibold text-gray-800">{product.thickness}</span>
                  </div>
                )}
                {product.material && (
                  <div className="bg-white border border-[#E5E1D8] p-2.5 rounded-lg">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Material Grade</span>
                    <span className="font-semibold text-gray-800">{product.material}</span>
                  </div>
                )}
              </div>
            </div>

            {/* ACTIONS & ORDERING */}
            <div className="space-y-3 pt-4 border-t border-[#ECE9E2]">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#DCD8CE] bg-[#FAF9F6] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setPurchaseQuantity(Math.max(1, purchaseQuantity - 1))}
                    className="p-2.5 hover:bg-gray-200 text-gray-600 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={purchaseQuantity}
                    onChange={(e) => setPurchaseQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center text-sm font-bold bg-transparent focus:outline-none"
                  />
                  <button
                    onClick={() => setPurchaseQuantity(purchaseQuantity + 1)}
                    className="p-2.5 hover:bg-gray-200 text-gray-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => addToEnquiry(product, purchaseQuantity)}
                  className="flex-1 bg-[#F4EFE6] hover:bg-[#EAE2D2] text-[#1E2022] py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-[#E5E1D8]"
                >
                  <FileText className="w-4 h-4 text-[#937549]" />
                  <span>Add to Enquiry</span>
                </button>
              </div>

              <button
                onClick={() => addToCart(product, purchaseQuantity)}
                className="w-full bg-[#1E2022] hover:bg-[#937549] text-white py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Now (₹ {(displayPrice * purchaseQuantity).toLocaleString('en-IN')})</span>
              </button>

              <button
                onClick={handleWhatsAppInquiry}
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 px-4 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Consult Material Expert on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. MATERIAL CALCULATOR & ESTIMATOR SECTION */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#ECE9E2] shadow-sm mb-12">
          <div className="flex items-center gap-2.5 text-xs font-bold text-[#937549] uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2022] mb-2">
            Area Coverage & Material Quantity Calculator
          </h2>
          <p className="text-xs text-[#6B7280] mb-8 max-w-xl">
            Input your room dimensions or target area to estimate required units with standard cutting/wastage tolerance.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF9F6] p-6 rounded-2xl border border-[#ECE9E2]">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase block mb-1">
                  Length (Feet)
                </label>
                <input
                  type="number"
                  value={calcLength}
                  onChange={(e) => setCalcLength(Number(e.target.value))}
                  className="w-full bg-white border border-[#E5E1D8] p-2.5 rounded-lg text-sm font-bold text-[#1E2022] focus:outline-none focus:border-[#937549]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase block mb-1">
                  Width (Feet)
                </label>
                <input
                  type="number"
                  value={calcWidth}
                  onChange={(e) => setCalcWidth(Number(e.target.value))}
                  className="w-full bg-white border border-[#E5E1D8] p-2.5 rounded-lg text-sm font-bold text-[#1E2022] focus:outline-none focus:border-[#937549]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 uppercase block mb-1">
                  Wastage Buffer (%)
                </label>
                <select
                  value={wastagePercent}
                  onChange={(e) => setWastagePercent(Number(e.target.value))}
                  className="w-full bg-white border border-[#E5E1D8] p-2.5 rounded-lg text-sm font-bold text-[#1E2022] focus:outline-none"
                >
                  <option value={5}>5% (Straight Lay)</option>
                  <option value={10}>10% (Recommended)</option>
                  <option value={15}>15% (Herringbone / Diamond)</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-[#ECE9E2] space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Gross Room Area:</span>
                <span className="font-bold text-[#1E2022]">{rawSqFt} sq ft</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Total with {wastagePercent}% Wastage:</span>
                <span className="font-bold text-[#937549]">{totalSqFtWithWastage} sq ft</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Required Packaging:</span>
                <span className="font-extrabold text-sm text-[#1E2022]">{calculatedUnitsNeeded} {product.unit}s</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-[#ECE9E2]">
                <span className="font-bold text-gray-700">Estimated Cost:</span>
                <span className="font-display font-extrabold text-base text-[#1E2022]">
                  ₹ {estimatedCost.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                onClick={() => {
                  addToEnquiry(product, calculatedUnitsNeeded);
                  showToast(`Added ${calculatedUnitsNeeded} ${product.unit}s to Enquiry Basket!`);
                }}
                className="w-full bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#C2A379]" />
                <span>Add Calculated Qty to Enquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. TECHNICAL SPECIFICATION TABLE */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#ECE9E2] shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2022]">
              Technical Data & Material Properties
            </h2>

            <button
              onClick={() => showToast('Downloading Technical Data Sheet (PDF)...')}
              className="bg-[#FAF9F6] hover:bg-[#F4EFE6] border border-[#ECE9E2] text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 text-[#1E2022] transition-colors"
            >
              <Download className="w-4 h-4 text-[#937549]" />
              <span>Download Technical TDS Sheet</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#ECE9E2] rounded-xl overflow-hidden">
              <tbody className="divide-y divide-[#ECE9E2]">
                {(product.specifications || []).map((spec: SpecificationItem, idx: number) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F6]'}>
                    <td className="py-3.5 px-4 font-bold text-gray-500 w-1/3 uppercase text-[11px] tracking-wider">
                      {spec.key}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#1E2022]">
                      {spec.value}
                    </td>
                  </tr>
                ))}
                <tr className="bg-white">
                  <td className="py-3.5 px-4 font-bold text-gray-500 uppercase text-[11px] tracking-wider">
                    Logistics Fulfillment Hub
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#1E2022]">
                    {product.warehouseName} (Direct Ready Stock)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-[#1E2022]">
              Complementary Architectural Materials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p: Product) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
