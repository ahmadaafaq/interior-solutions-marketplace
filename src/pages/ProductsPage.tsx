import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { 
  Filter, 
  Search, 
  X, 
  ArrowUpDown, 
  Sparkles 
} from 'lucide-react';
import { Product, Category, Brand } from '../types';

export const ProductsPage: React.FC = () => {
  const { 
    products, 
    categories, 
    brands, 
    currentRoute, 
    userMode 
  } = useApp();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [selectedFinish, setSelectedFinish] = useState<string>('ALL');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'name'>('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync with URL params
  useEffect(() => {
    const url = new URL(window.location.origin + currentRoute);
    const cat = url.searchParams.get('category');
    const br = url.searchParams.get('brand');
    const search = url.searchParams.get('search');
    
    if (cat) setSelectedCategory(cat);
    if (br) setSelectedBrand(br);
    if (search) setSearchTerm(search);
  }, [currentRoute]);

  // Unique finishes and sizes from products
  const finishes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p: Product) => { if (p.finish) set.add(p.finish); });
    return Array.from(set);
  }, [products]);

  const sizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p: Product) => { if (p.size) set.add(p.size); });
    return Array.from(set);
  }, [products]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((p: Product) => {
      // Search term
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchDesc && !matchBrand && !matchCat) return false;
      }

      // Category
      if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;

      // Brand
      if (selectedBrand !== 'ALL' && p.brand !== selectedBrand) return false;

      // Finish
      if (selectedFinish !== 'ALL' && p.finish !== selectedFinish) return false;

      // Size
      if (selectedSize !== 'ALL' && p.size !== selectedSize) return false;

      // Price
      const activePrice = userMode === 'RETAIL' ? p.retailPrice : p.wholesalePrice;
      if (activePrice > maxPrice) return false;

      return true;
    }).sort((a: Product, b: Product) => {
      const priceA = userMode === 'RETAIL' ? a.retailPrice : a.wholesalePrice;
      const priceB = userMode === 'RETAIL' ? b.retailPrice : b.wholesalePrice;

      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, searchTerm, selectedCategory, selectedBrand, selectedFinish, selectedSize, maxPrice, sortBy, userMode]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('ALL');
    setSelectedBrand('ALL');
    setSelectedFinish('ALL');
    setSelectedSize('ALL');
    setMaxPrice(10000);
    setSortBy('featured');
  };

  const hasActiveFilters = selectedCategory !== 'ALL' || selectedBrand !== 'ALL' || selectedFinish !== 'ALL' || selectedSize !== 'ALL' || searchTerm !== '' || maxPrice < 10000;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* HEADER */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#937549] mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Material Library</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E2022] tracking-tight">
            Architectural Surface & Material Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            Browse verified vitrified porcelain tiles, Italian marble, bathroom suites, and plywood boards.
          </p>
        </div>

        {/* CONTROLS BAR: SEARCH, TOTALS & SORT */}
        <div className="bg-white rounded-2xl p-4 border border-[#ECE9E2] mb-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          {/* SEARCH INPUT */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by SKU, tile size, finish, brand, or material..."
              className="w-full bg-[#FAF9F6] border border-[#E5E1D8] pl-10 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:border-[#937549] font-medium"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            {/* MOBILE FILTER TOGGLE */}
            <button
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
              className="md:hidden flex items-center gap-2 bg-[#FAF9F6] border border-[#E5E1D8] px-4 py-2 rounded-xl text-xs font-bold text-[#1E2022]"
            >
              <Filter className="w-4 h-4 text-[#937549]" />
              <span>Filters {hasActiveFilters && '(Active)'}</span>
            </button>

            <span className="text-xs text-[#6B7280] font-medium hidden sm:inline">
              Showing <b className="text-[#1E2022]">{filteredProducts.length}</b> Materials
            </span>

            {/* SORT SELECTOR */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 hidden sm:inline" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF9F6] border border-[#E5E1D8] text-xs font-bold text-[#1E2022] px-3 py-2 rounded-xl focus:outline-none focus:border-[#937549]"
              >
                <option value="featured">Featured / Top Specs</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* MAIN LAYOUT: SIDEBAR + GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* DESKTOP SIDEBAR FILTERS */}
          <aside className={`lg:col-span-3 space-y-6 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl p-6 border border-[#ECE9E2] space-y-6 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#ECE9E2]">
                <h3 className="font-display font-bold text-sm text-[#1E2022] uppercase tracking-wider flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#937549]" />
                  <span>Specification Filters</span>
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] font-bold text-[#937549] hover:underline"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* 1. CATEGORY FILTER */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  Material Category
                </label>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory('ALL')}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                      selectedCategory === 'ALL' ? 'bg-[#1E2022] text-white' : 'hover:bg-[#FAF9F6] text-gray-700'
                    }`}
                  >
                    <span>All Categories</span>
                    <span className="text-[10px] opacity-70">({products.length})</span>
                  </button>
                  {categories.map((c: Category) => {
                    const count = products.filter((p: Product) => p.category === c.name).length;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCategory(c.name)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                          selectedCategory === c.name ? 'bg-[#1E2022] text-white' : 'hover:bg-[#FAF9F6] text-gray-700'
                        }`}
                      >
                        <span>{c.name}</span>
                        <span className="text-[10px] opacity-70">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. BRAND FILTER */}
              <div className="space-y-2 pt-4 border-t border-[#ECE9E2]">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  Brand Manufacturer
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg text-xs font-semibold text-[#1E2022] focus:outline-none focus:border-[#937549]"
                >
                  <option value="ALL">All Brands</option>
                  {brands.map((b: Brand) => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              {/* 3. FINISH FILTER */}
              {finishes.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-[#ECE9E2]">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    Surface Finish
                  </label>
                  <select
                    value={selectedFinish}
                    onChange={(e) => setSelectedFinish(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg text-xs font-semibold text-[#1E2022] focus:outline-none focus:border-[#937549]"
                  >
                    <option value="ALL">All Finishes</option>
                    {finishes.map((f, idx) => (
                      <option key={idx} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* 4. SIZE FILTER */}
              {sizes.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-[#ECE9E2]">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    Dimension / Size
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg text-xs font-semibold text-[#1E2022] focus:outline-none focus:border-[#937549]"
                  >
                    <option value="ALL">All Sizes</option>
                    {sizes.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* 5. PRICE RANGE FILTER */}
              <div className="space-y-2 pt-4 border-t border-[#ECE9E2]">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-gray-400 uppercase tracking-wider text-[11px]">
                    Max Rate (₹)
                  </label>
                  <span className="font-bold text-[#1E2022]">
                    ₹ {maxPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={200}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#937549] cursor-pointer"
                />
              </div>
            </div>
          </aside>

          {/* PRODUCTS GRID */}
          <main className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-[#ECE9E2] space-y-4">
                <Search className="w-12 h-12 text-[#937549] mx-auto opacity-50" />
                <h3 className="font-display font-bold text-lg text-[#1E2022]">
                  No Matching Materials Found
                </h3>
                <p className="text-xs text-[#8C877D] max-w-sm mx-auto">
                  Try adjusting your search criteria, clearing brand/finish filters, or increasing the max budget.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-xl transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
