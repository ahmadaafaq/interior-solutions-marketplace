import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order, Quotation, Customer, Warehouse, OrderStatus, SpecificationItem } from '../types';
import { AdminChatbot } from '../components/admin/AdminChatbot';
import { 
  ShieldCheck, 
  Package, 
  ShoppingBag, 
  FileText, 
  Users, 
  Building2, 
  Plus, 
  Search,
  Filter,
  Bot,
  AlertTriangle,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
  Layers,
  CheckCircle2,
  Phone,
  Eye,
  ArrowRight
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { 
    products, 
    categories, 
    brands, 
    orders, 
    quotations, 
    customers, 
    warehouses, 
    addProduct, 
    updateProduct, 
    updateOrderStatus,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'quotes' | 'customers' | 'warehouses' | 'ai-copilot'>('inventory');
  const [searchTerm, setSearchTerm] = useState('');
  
  // INVENTORY FILTERS
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStockHealth, setSelectedStockHealth] = useState<'ALL' | 'LOW' | 'OUT' | 'HEALTHY'>('ALL');
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>('ALL');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'name-asc' | 'stock-low' | 'stock-high' | 'price-high' | 'price-low'>('name-asc');

  // ORDERS FILTERS
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');
  const [orderChannelFilter, setOrderChannelFilter] = useState<string>('ALL');
  const [orderSearchTerm, setOrderSearchTerm] = useState('');

  // QUOTES FILTERS
  const [quoteFilter, setQuoteFilter] = useState<'ALL' | 'HIGH_VALUE' | 'EXPIRING'>('ALL');
  const [quoteSearchTerm, setQuoteSearchTerm] = useState('');

  // CUSTOMER FILTERS
  const [customerTypeFilter, setCustomerTypeFilter] = useState<string>('ALL');
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');

  // MODALS & COPILOT DRAWER
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFloatingCopilotOpen, setIsFloatingCopilotOpen] = useState(false);

  // New product form state
  const [newProd, setNewProd] = useState<Partial<Product> & { specifications?: SpecificationItem[] }>({
    name: '',
    sku: 'NM-NEW-' + Math.floor(100 + Math.random() * 900),
    brand: 'Noori Signature',
    category: 'Tiles',
    size: '1200x2400 mm',
    finish: 'High Gloss Diamond Polish',
    material: 'Glazed Vitrified Porcelain',
    thickness: '9 mm',
    retailPrice: 2800,
    wholesalePrice: 2150,
    mrp: 3500,
    unit: 'BOX',
    moq: 20,
    stock: 250,
    warehouseId: 'wh-main-mumbai',
    warehouseName: 'Central Logistics Hub - Bhiwandi',
    primaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Premium architectural glazed vitrified porcelain slab engineered for high-end residential interiors.',
    specifications: [
      { key: 'Water Absorption', value: '< 0.05%' },
      { key: 'Breaking Strength', value: '> 2000 N' }
    ],
    tags: ['Tiles', 'Vitrified', 'Porcelain']
  });

  // KPI calculations
  const totalStockValue = products.reduce((sum: number, p: Product) => sum + (p.stock * p.wholesalePrice), 0);
  const totalOrdersValue = orders.reduce((sum: number, o: Order) => sum + o.grandTotal, 0);
  const lowStockCount = products.filter(p => p.stock <= p.minStockThreshold || p.stock < 30).length;

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: products.length };
    products.forEach(p => {
      const cat = p.category || 'Other';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Major predefined category definitions for easy 1-click filtering
  const majorCategories = [
    { id: 'ALL', label: 'All Materials', count: products.length },
    { id: 'Plywood & Boards', label: '🌲 Plywood & Boards', count: categoryCounts['Plywood & Boards'] || 0 },
    { id: 'Tiles', label: '🧱 Tiles & Slabs', count: categoryCounts['Tiles'] || 0 },
    { id: 'Marble & Stone', label: '🏛️ Marble & Stone', count: categoryCounts['Marble & Stone'] || 0 },
    { id: 'Bathroom & Sanitaryware', label: '🚿 Sanitaryware & Bath', count: (categoryCounts['Bathroom & Sanitaryware'] || 0) + (categoryCounts['Bathroom'] || 0) },
    { id: 'Kitchen & Modular Systems', label: '🍳 Kitchen Sinks & Modular', count: (categoryCounts['Kitchen & Modular Systems'] || 0) + (categoryCounts['Kitchen'] || 0) },
    { id: 'Laminates', label: '🎨 Laminates & Sunmica', count: (categoryCounts['Laminates'] || 0) + (categoryCounts['Laminates & Sunmica'] || 0) },
    { id: 'PVC & WPC Panels', label: '🪵 PVC & WPC Panels', count: categoryCounts['PVC & WPC Panels'] || 0 },
    { id: 'Adhesives & Construction', label: '🧪 Adhesives & Grouts', count: categoryCounts['Adhesives & Construction'] || 0 },
  ];

  // FILTERED PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((p: Product) => {
      // Search term
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matchesSearch = 
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          (p.size && p.size.toLowerCase().includes(q));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory !== 'ALL') {
        const catLower = selectedCategory.toLowerCase();
        const pCatLower = p.category.toLowerCase();
        if (catLower.includes('plywood') && !pCatLower.includes('plywood') && !pCatLower.includes('board')) return false;
        if (catLower.includes('tile') && !pCatLower.includes('tile')) return false;
        if (catLower.includes('marble') && !pCatLower.includes('marble') && !pCatLower.includes('stone')) return false;
        if (catLower.includes('bath') && !pCatLower.includes('bath') && !pCatLower.includes('sanitary')) return false;
        if (catLower.includes('kitchen') && !pCatLower.includes('kitchen')) return false;
        if (catLower.includes('laminate') && !pCatLower.includes('laminate')) return false;
        if (catLower.includes('pvc') && !pCatLower.includes('pvc') && !pCatLower.includes('wpc')) return false;
        if (catLower.includes('adhesive') && !pCatLower.includes('adhesive') && !pCatLower.includes('chemical')) return false;
      }

      // Stock health filter
      if (selectedStockHealth === 'LOW' && p.stock > p.minStockThreshold && p.stock >= 30) return false;
      if (selectedStockHealth === 'OUT' && p.stock > 0) return false;
      if (selectedStockHealth === 'HEALTHY' && (p.stock <= p.minStockThreshold || p.stock < 30)) return false;

      // Warehouse filter
      if (selectedWarehouse !== 'ALL') {
        if (p.warehouseId !== selectedWarehouse && !p.warehouseName.toLowerCase().includes(selectedWarehouse.toLowerCase())) {
          return false;
        }
      }

      // Brand filter
      if (selectedBrand !== 'ALL' && p.brand !== selectedBrand) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'stock-low') return a.stock - b.stock;
      if (sortBy === 'stock-high') return b.stock - a.stock;
      if (sortBy === 'price-high') return b.wholesalePrice - a.wholesalePrice;
      if (sortBy === 'price-low') return a.wholesalePrice - b.wholesalePrice;
      return 0;
    });
  }, [products, searchTerm, selectedCategory, selectedStockHealth, selectedWarehouse, selectedBrand, sortBy]);

  // FILTERED ORDERS
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (orderStatusFilter !== 'ALL' && o.status !== orderStatusFilter) return false;
      if (orderChannelFilter !== 'ALL' && o.customerType !== orderChannelFilter) return false;
      if (orderSearchTerm) {
        const q = orderSearchTerm.toLowerCase();
        return o.orderNumber.toLowerCase().includes(q) ||
               o.customerName.toLowerCase().includes(q) ||
               o.customerEmail.toLowerCase().includes(q) ||
               o.shippingAddress.toLowerCase().includes(q);
      }
      return true;
    });
  }, [orders, orderStatusFilter, orderChannelFilter, orderSearchTerm]);

  // FILTERED QUOTATIONS
  const filteredQuotations = useMemo(() => {
    return quotations.filter(q => {
      if (quoteFilter === 'HIGH_VALUE' && q.grandTotal < 100000) return false;
      if (quoteFilter === 'EXPIRING') {
        const validDate = new Date(q.validUntil);
        const diffDays = Math.ceil((validDate.getTime() - Date.now()) / (1000 * 3600 * 24));
        if (diffDays > 7 || diffDays < 0) return false;
      }
      if (quoteSearchTerm) {
        const s = quoteSearchTerm.toLowerCase();
        return q.quoteNumber.toLowerCase().includes(s) ||
               q.projectTitle.toLowerCase().includes(s) ||
               q.customerName.toLowerCase().includes(s) ||
               (q.companyName && q.companyName.toLowerCase().includes(s));
      }
      return true;
    });
  }, [quotations, quoteFilter, quoteSearchTerm]);

  // FILTERED CUSTOMERS
  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      if (customerTypeFilter !== 'ALL' && c.type !== customerTypeFilter) return false;
      if (customerSearchTerm) {
        const s = customerSearchTerm.toLowerCase();
        return c.name.toLowerCase().includes(s) ||
               c.email.toLowerCase().includes(s) ||
               c.phone.includes(s) ||
               (c.companyName && c.companyName.toLowerCase().includes(s)) ||
               (c.gstin && c.gstin.toLowerCase().includes(s));
      }
      return true;
    });
  }, [customers, customerTypeFilter, customerSearchTerm]);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name) return;

    const slug = newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    addProduct({
      name: newProd.name || 'New Material',
      slug,
      sku: newProd.sku || 'NM-' + Date.now(),
      barcode: '8901234' + Math.floor(100000 + Math.random() * 900000),
      brand: newProd.brand || 'Noori Signature',
      category: newProd.category || 'Tiles',
      subcategory: 'Glazed Porcelain',
      size: newProd.size,
      finish: newProd.finish,
      material: newProd.material,
      thickness: newProd.thickness,
      retailPrice: Number(newProd.retailPrice) || 1000,
      wholesalePrice: Number(newProd.wholesalePrice) || 800,
      mrp: Number(newProd.mrp) || 1200,
      unit: newProd.unit || 'BOX',
      moq: Number(newProd.moq) || 1,
      stock: Number(newProd.stock) || 100,
      minStockThreshold: 20,
      warehouseId: newProd.warehouseId || 'wh-main-mumbai',
      warehouseName: newProd.warehouseName || 'Central Logistics Hub - Bhiwandi',
      primaryImage: newProd.primaryImage || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      images: [newProd.primaryImage || ''],
      description: newProd.description || 'Architectural surface material',
      shortDescription: newProd.description?.slice(0, 100) || 'Architectural surface material',
      specifications: newProd.specifications || [],
      isAvailable: true,
      isFeatured: true,
      isNew: true,
      tags: ['Architectural', newProd.category || 'Surfaces']
    });

    setIsAddModalOpen(false);
    showToast('New material SKU successfully listed in catalogue!');
  };

  const handleApplyCopilotFilter = (params: {
    tab?: 'inventory' | 'orders' | 'quotes' | 'customers' | 'warehouses';
    category?: string;
    stockStatus?: string;
    searchQuery?: string;
  }) => {
    if (params.tab) {
      setActiveTab(params.tab);
    }
    if (params.category) {
      setSelectedCategory(params.category);
    }
    if (params.stockStatus === 'low') {
      setSelectedStockHealth('LOW');
    }
    if (params.searchQuery) {
      setSearchTerm(params.searchQuery);
    }
  };

  const handleResetInventoryFilters = () => {
    setSelectedCategory('ALL');
    setSelectedStockHealth('ALL');
    setSelectedWarehouse('ALL');
    setSelectedBrand('ALL');
    setSearchTerm('');
    setSortBy('name-asc');
    showToast('Inventory filters reset to default');
  };

  const isAnyInventoryFilterActive = 
    selectedCategory !== 'ALL' || 
    selectedStockHealth !== 'ALL' || 
    selectedWarehouse !== 'ALL' || 
    selectedBrand !== 'ALL' || 
    searchTerm !== '';

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 border-b border-[#EAE7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* TOP ADMIN HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#1E2022] text-[#C2A379] rounded-xl shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2022]">
                  Noori Marbles Staff ERP & Inventory Management
                </h1>
                <span className="bg-[#EBF5EE] text-[#227244] text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Central Hub Active
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Multi-warehouse stock allocation, category inventory control, order fulfillment, and AI showroom management.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* AI COPILOT LAUNCH BUTTON */}
            <button
              onClick={() => {
                setActiveTab('ai-copilot');
              }}
              className="bg-gradient-to-r from-[#1E2022] to-[#2D3035] hover:from-[#937549] hover:to-[#C2A379] text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-2 border border-[#C2A379]/30 shadow-sm"
            >
              <Bot className="w-4 h-4 text-[#C2A379]" />
              <span>ERP AI Copilot</span>
              <span className="bg-[#C2A379] text-[#1E2022] text-[9px] font-black px-1.5 py-0.2 rounded-full">
                AI
              </span>
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add Material SKU</span>
            </button>
          </div>
        </div>

        {/* 1. TOP KPI DASHBOARD CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div 
            onClick={() => { setActiveTab('inventory'); setSelectedCategory('ALL'); }}
            className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-1 hover:border-[#937549] transition-all cursor-pointer shadow-xs"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                Total Active SKUs
              </span>
              <Package className="w-4 h-4 text-[#937549]" />
            </div>
            <span className="font-display text-2xl font-black text-[#1E2022]">
              {products.length} Items
            </span>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-emerald-700 font-semibold">
                Across 8 Major Categories
              </span>
              {lowStockCount > 0 && (
                <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.2 rounded font-bold">
                  {lowStockCount} Low
                </span>
              )}
            </div>
          </div>

          <div 
            onClick={() => setActiveTab('inventory')}
            className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-1 hover:border-[#937549] transition-all cursor-pointer shadow-xs"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                Stock Valuation (Wholesale)
              </span>
              <Building2 className="w-4 h-4 text-[#937549]" />
            </div>
            <span className="font-display text-2xl font-black text-[#1E2022]">
              ₹ {(totalStockValue / 100000).toFixed(2)} Lakhs
            </span>
            <span className="text-[10px] text-gray-500 font-semibold block">
              Bhiwandi, Delhi & BLR Depots
            </span>
          </div>

          <div 
            onClick={() => setActiveTab('orders')}
            className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-1 hover:border-[#937549] transition-all cursor-pointer shadow-xs"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                Fulfillment Pipeline
              </span>
              <ShoppingBag className="w-4 h-4 text-[#937549]" />
            </div>
            <span className="font-display text-2xl font-black text-[#1E2022]">
              {orders.length} Active Orders
            </span>
            <span className="text-[10px] text-[#937549] font-semibold block">
              Total ₹ {totalOrdersValue.toLocaleString('en-IN')}
            </span>
          </div>

          <div 
            onClick={() => setActiveTab('quotes')}
            className="bg-white p-5 rounded-2xl border border-[#ECE9E2] space-y-1 hover:border-[#937549] transition-all cursor-pointer shadow-xs"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                Quotation Pipeline
              </span>
              <FileText className="w-4 h-4 text-[#937549]" />
            </div>
            <span className="font-display text-2xl font-black text-[#1E2022]">
              {quotations.length} Issued BOQs
            </span>
            <span className="text-[10px] text-gray-500 font-semibold block">
              15-Day Price Freeze Enforced
            </span>
          </div>
        </div>

        {/* 2. ERP NAVIGATION TABS */}
        <div className="flex gap-2 border-b border-[#ECE9E2] pb-4 mb-6 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'inventory' ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-600 border border-[#ECE9E2] hover:bg-[#FAF9F6]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Inventory Master ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'orders' ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-600 border border-[#ECE9E2] hover:bg-[#FAF9F6]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders & Dispatch ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'quotes' ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-600 border border-[#ECE9E2] hover:bg-[#FAF9F6]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Formal Quotations ({quotations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'customers' ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-600 border border-[#ECE9E2] hover:bg-[#FAF9F6]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Trade Clients ({customers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('warehouses')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'warehouses' ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-600 border border-[#ECE9E2] hover:bg-[#FAF9F6]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Logistics Hubs ({warehouses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-copilot')}
            className={`text-xs px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'ai-copilot' 
                ? 'bg-gradient-to-r from-[#937549] to-[#C2A379] text-white shadow-md' 
                : 'bg-[#F4EFE6] text-[#937549] border border-[#E2CAA4] hover:bg-[#EAE2D5]'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>🤖 AI Showroom Copilot</span>
          </button>
        </div>

        {/* TAB CONTENT 1: INVENTORY MASTER WITH CATEGORY FILTERS */}
        {activeTab === 'inventory' && (
          <div className="space-y-4">
            
            {/* 1-CLICK CATEGORY FILTER PILLS BAR */}
            <div className="bg-white p-3 sm:p-4 rounded-2xl border border-[#ECE9E2] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#937549]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E2022]">
                    Category Division Filter
                  </span>
                </div>
                
                {isAnyInventoryFilterActive && (
                  <button
                    onClick={handleResetInventoryFilters}
                    className="text-[11px] font-bold text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All Filters</span>
                  </button>
                )}
              </div>

              {/* PILLS */}
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {majorCategories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-xs py-2 px-3.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                        isSelected
                          ? 'bg-[#1E2022] text-white shadow-xs ring-2 ring-[#937549]/30'
                          : 'bg-[#FAF9F6] text-gray-700 hover:bg-[#F2EFE8] border border-[#E5E1D8]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-semibold ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* SECONDARY ADVANCED FILTERS BAR */}
              <div className="pt-3 border-t border-[#ECE9E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {/* SEARCH INPUT */}
                <div className="relative lg:col-span-2">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search SKU, name, brand, material, size..."
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#937549] font-medium"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600">✕</button>
                  )}
                </div>

                {/* STOCK HEALTH FILTER */}
                <div>
                  <select
                    value={selectedStockHealth}
                    onChange={(e) => setSelectedStockHealth(e.target.value as any)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#937549]"
                  >
                    <option value="ALL">All Stock Levels</option>
                    <option value="LOW">⚠️ Low Stock Alert (Reorder)</option>
                    <option value="OUT">❌ Out of Stock (0 Units)</option>
                    <option value="HEALTHY">✅ Healthy Stock (&gt; 30)</option>
                  </select>
                </div>

                {/* LOGISTICS YARD FILTER */}
                <div>
                  <select
                    value={selectedWarehouse}
                    onChange={(e) => setSelectedWarehouse(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#937549]"
                  >
                    <option value="ALL">All Logistics Depots</option>
                    {warehouses.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>

                {/* BRAND FILTER */}
                <div>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#937549]"
                  >
                    <option value="ALL">All Brand Partners</option>
                    {brands.map(b => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* LIVE RESULTS COUNT & SUMMARY */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 pt-1 gap-2">
                <div className="flex items-center gap-2">
                  <span>Showing <b className="text-[#1E2022]">{filteredProducts.length}</b> of <b>{products.length}</b> Materials</span>
                  {selectedCategory !== 'ALL' && (
                    <span className="bg-[#FAF9F6] text-[#937549] font-bold px-2 py-0.5 rounded border border-[#E5E1D8]">
                      Category: {selectedCategory}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#FAF9F6] border border-[#E5E1D8] text-xs font-semibold px-2 py-1 rounded-lg focus:outline-none"
                  >
                    <option value="name-asc">Alphabetical (A - Z)</option>
                    <option value="stock-low">Stock (Lowest First)</option>
                    <option value="stock-high">Stock (Highest First)</option>
                    <option value="price-high">Wholesale Price (High to Low)</option>
                    <option value="price-low">Wholesale Price (Low to High)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* INVENTORY TABLE */}
            <div className="bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#ECE9E2] text-gray-500 font-bold uppercase text-[10px]">
                      <th className="py-3.5 px-4">Material / SKU</th>
                      <th className="py-3.5 px-4">Category & Division</th>
                      <th className="py-3.5 px-4">Brand Partner</th>
                      <th className="py-3.5 px-4 text-right">Retail Rate</th>
                      <th className="py-3.5 px-4 text-right">Wholesale Rate</th>
                      <th className="py-3.5 px-4 text-center">Hub Stock Level</th>
                      <th className="py-3.5 px-4">Logistics Yard</th>
                      <th className="py-3.5 px-4 text-right">Stock Adjust</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE9E2]">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-gray-500">
                          <Package className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                          <p className="font-bold text-sm text-gray-700">No materials matched your filter criteria</p>
                          <p className="text-xs text-gray-400 mt-1">Try resetting the category or search keyword</p>
                          <button
                            onClick={handleResetInventoryFilters}
                            className="mt-3 bg-[#1E2022] text-white text-xs font-bold px-4 py-2 rounded-xl"
                          >
                            Reset Filters
                          </button>
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((p: Product) => (
                        <tr key={p.id} className="hover:bg-[#FAF9F6]/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img src={p.primaryImage} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100 border border-[#ECE9E2] shrink-0" />
                              <div className="max-w-xs">
                                <span className="font-bold text-[#1E2022] line-clamp-1">{p.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] text-gray-500">{p.sku}</span>
                                  {p.size && <span className="text-[10px] text-gray-400">• {p.size}</span>}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <span className="font-semibold text-gray-800 block">{p.category}</span>
                            <span className="text-[11px] text-gray-400">{p.subcategory || 'Standard Division'}</span>
                          </td>

                          <td className="py-3 px-4">
                            <span className="font-bold text-[#937549]">{p.brand}</span>
                          </td>

                          <td className="py-3 px-4 text-right font-bold text-[#1E2022]">
                            ₹ {p.retailPrice.toLocaleString('en-IN')} <span className="text-[10px] text-gray-400 font-normal">/{p.unit}</span>
                          </td>

                          <td className="py-3 px-4 text-right font-bold text-[#937549]">
                            ₹ {p.wholesalePrice.toLocaleString('en-IN')} <span className="text-[10px] text-gray-400 font-normal">/{p.unit}</span>
                          </td>

                          <td className="py-3 px-4 text-center">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              p.stock > 100 
                                ? 'bg-[#EBF5EE] text-[#227244]' 
                                : p.stock > p.minStockThreshold 
                                  ? 'bg-blue-50 text-blue-700'
                                  : p.stock > 0 
                                    ? 'bg-amber-50 text-amber-700' 
                                    : 'bg-red-50 text-red-600'
                            }`}>
                              {p.stock.toLocaleString('en-IN')} {p.unit}s
                            </span>
                          </td>

                          <td className="py-3 px-4 text-gray-600 text-[11px]">
                            {p.warehouseName.replace('Central Logistics Hub - ', '')}
                          </td>

                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  updateProduct(p.id, { stock: Math.max(0, p.stock - 25) });
                                  showToast(`Stock reduced by 25 for ${p.sku}`);
                                }}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded text-[10px] font-bold transition-colors"
                                title="Minus 25 Units"
                              >
                                -25
                              </button>
                              <button
                                onClick={() => {
                                  updateProduct(p.id, { stock: p.stock + 50 });
                                  showToast(`Stock increased by 50 for ${p.sku}`);
                                }}
                                className="bg-[#1E2022] hover:bg-[#937549] text-white px-2 py-1 rounded text-[10px] font-bold transition-colors"
                                title="Add 50 Units"
                              >
                                +50
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 2: ORDERS & DISPATCH WITH FILTERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {/* ORDER FILTERS */}
            <div className="bg-white p-4 rounded-2xl border border-[#ECE9E2] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* STATUS PILLS */}
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {['ALL', 'Confirmed', 'Processing', 'Dispatched', 'Delivered'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`text-xs py-1.5 px-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                      orderStatusFilter === st
                        ? 'bg-[#1E2022] text-white shadow-xs'
                        : 'bg-[#FAF9F6] text-gray-700 hover:bg-[#F2EFE8] border border-[#E5E1D8]'
                    }`}
                  >
                    {st === 'ALL' ? 'All Orders' : st}
                  </button>
                ))}
              </div>

              {/* SEARCH */}
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={orderSearchTerm}
                  onChange={(e) => setOrderSearchTerm(e.target.value)}
                  placeholder="Search order #, client, address..."
                  className="w-full bg-[#FAF9F6] border border-[#E5E1D8] pl-8 pr-3 py-1.5 rounded-lg text-xs focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            {/* ORDERS TABLE */}
            <div className="bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#ECE9E2] text-gray-500 font-bold uppercase text-[10px]">
                      <th className="py-3.5 px-4">Order # / Date</th>
                      <th className="py-3.5 px-4">Client & Persona</th>
                      <th className="py-3.5 px-4">Materials Qty</th>
                      <th className="py-3.5 px-4">Delivery Yard / Address</th>
                      <th className="py-3.5 px-4 text-right">Value (₹)</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                      <th className="py-3.5 px-4 text-right">Fulfillment Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE9E2]">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-gray-500">
                          No orders matched your filter.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((o: Order) => (
                        <tr key={o.id} className="hover:bg-[#FAF9F6]/80">
                          <td className="py-3.5 px-4">
                            <span className="font-mono font-bold text-[#1E2022] block">{o.orderNumber}</span>
                            <span className="text-[10px] text-gray-400">{new Date(o.createdAt).toLocaleDateString('en-IN')}</span>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-gray-900 block">{o.customerName}</span>
                              <span className="text-[9px] bg-gray-100 font-mono px-1 rounded">{o.customerType}</span>
                            </div>
                            <span className="text-[11px] text-gray-500">{o.customerEmail} • {o.customerPhone}</span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-medium text-gray-800">{o.items.length} Material Line Items</span>
                          </td>

                          <td className="py-3.5 px-4 text-[11px] text-gray-600 font-medium max-w-xs truncate">
                            {o.shippingAddress}
                          </td>

                          <td className="py-3.5 px-4 text-right font-display font-bold text-[#1E2022]">
                            ₹ {o.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              o.status === 'Delivered' 
                                ? 'bg-[#EBF5EE] text-[#227244]' 
                                : o.status === 'Dispatched' 
                                  ? 'bg-blue-50 text-blue-700' 
                                  : 'bg-amber-50 text-amber-700'
                            }`}>
                              {o.status}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <select
                              value={o.status}
                              onChange={(e) => {
                                updateOrderStatus(o.id, e.target.value as OrderStatus);
                                showToast(`Order ${o.orderNumber} status updated to ${e.target.value}`);
                              }}
                              className="bg-[#FAF9F6] border border-[#E5E1D8] text-[11px] font-semibold p-1.5 rounded-lg focus:outline-none"
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Processing">Processing at Hub</option>
                              <option value="Dispatched">Dispatched on Fleet</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 3: QUOTES WITH FILTERS */}
        {activeTab === 'quotes' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#ECE9E2] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setQuoteFilter('ALL')}
                  className={`text-xs py-1.5 px-3 rounded-xl font-bold ${
                    quoteFilter === 'ALL' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] border border-[#E5E1D8]'
                  }`}
                >
                  All Quotes ({quotations.length})
                </button>
                <button
                  onClick={() => setQuoteFilter('HIGH_VALUE')}
                  className={`text-xs py-1.5 px-3 rounded-xl font-bold ${
                    quoteFilter === 'HIGH_VALUE' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] border border-[#E5E1D8]'
                  }`}
                >
                  High Value (&gt; ₹1 Lakh)
                </button>
                <button
                  onClick={() => setQuoteFilter('EXPIRING')}
                  className={`text-xs py-1.5 px-3 rounded-xl font-bold ${
                    quoteFilter === 'EXPIRING' ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] border border-[#E5E1D8]'
                  }`}
                >
                  Expiring in 7 Days
                </button>
              </div>

              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={quoteSearchTerm}
                  onChange={(e) => setQuoteSearchTerm(e.target.value)}
                  placeholder="Search BOQ #, project, client..."
                  className="w-full bg-[#FAF9F6] border border-[#E5E1D8] pl-8 pr-3 py-1.5 rounded-lg text-xs focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#ECE9E2] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#ECE9E2] text-gray-500 font-bold uppercase text-[10px]">
                      <th className="py-3 px-4">Quote #</th>
                      <th className="py-3 px-4">Project & Specifier</th>
                      <th className="py-3 px-4">Taxable Subtotal</th>
                      <th className="py-3 px-4">GST 18%</th>
                      <th className="py-3 px-4 text-right">Quotation Total (₹)</th>
                      <th className="py-3 px-4 text-center">Validity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE9E2]">
                    {filteredQuotations.map((q: Quotation) => (
                      <tr key={q.id} className="hover:bg-[#FAF9F6]/80">
                        <td className="py-3.5 px-4 font-mono font-bold text-[#1E2022]">
                          {q.quoteNumber}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-gray-900 block">{q.projectTitle}</span>
                          <span className="text-[11px] text-gray-500">{q.companyName || q.customerName}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          ₹ {q.subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </td>
                        <td className="py-3.5 px-4 text-gray-500">
                          ₹ {q.gstTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </td>
                        <td className="py-3.5 px-4 text-right font-display font-bold text-[#937549]">
                          ₹ {q.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </td>
                        <td className="py-3.5 px-4 text-center text-[11px] text-red-600 font-medium">
                          Until {q.validUntil}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 4: CUSTOMERS WITH TYPE FILTERS */}
        {activeTab === 'customers' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#ECE9E2] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {['ALL', 'ARCHITECT', 'DEALER', 'BUILDER', 'WHOLESALE', 'RETAIL'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setCustomerTypeFilter(t)}
                    className={`text-xs py-1.5 px-3 rounded-xl font-bold whitespace-nowrap ${
                      customerTypeFilter === t ? 'bg-[#1E2022] text-white' : 'bg-[#FAF9F6] border border-[#E5E1D8]'
                    }`}
                  >
                    {t === 'ALL' ? 'All Clients' : t}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={customerSearchTerm}
                  onChange={(e) => setCustomerSearchTerm(e.target.value)}
                  placeholder="Search name, phone, GSTIN..."
                  className="w-full bg-[#FAF9F6] border border-[#E5E1D8] pl-8 pr-3 py-1.5 rounded-lg text-xs focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredCustomers.map((c: Customer) => (
                <div key={c.id} className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-3 shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-bold text-base text-[#1E2022]">{c.name}</h4>
                      <p className="text-xs text-[#937549] font-semibold">{c.companyName || 'Private Specifier'}</p>
                    </div>
                    <span className="text-[10px] bg-[#FAF9F6] border border-[#ECE9E2] font-bold px-2 py-0.5 rounded">
                      {c.type}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-gray-600 pt-2 border-t border-[#ECE9E2]">
                    <p><b>Phone:</b> {c.phone}</p>
                    <p><b>Email:</b> {c.email}</p>
                    {c.gstin && <p className="font-mono"><b>GSTIN:</b> {c.gstin}</p>}
                  </div>

                  <div className="pt-2 flex justify-between items-center text-xs font-bold text-[#1E2022] border-t border-[#ECE9E2]">
                    <span>Total Spend:</span>
                    <span className="text-[#937549]">₹ {c.totalSpend.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT 5: WAREHOUSES */}
        {activeTab === 'warehouses' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {warehouses.map((wh: Warehouse) => (
              <div key={wh.id} className="bg-white p-6 rounded-2xl border border-[#ECE9E2] space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-[#937549]">
                  <Building2 className="w-5 h-5" />
                  <h4 className="font-display font-bold text-base text-[#1E2022]">{wh.name}</h4>
                </div>
                <p className="text-xs text-gray-600">{wh.address}, {wh.city}</p>
                <div className="pt-2 border-t border-[#ECE9E2] space-y-1 text-xs text-gray-700">
                  <p>Storage Capacity: <b>{wh.capacitySqFt.toLocaleString('en-IN')} Sq Ft</b></p>
                  <p>Yard Supervisor: <b>{wh.manager}</b></p>
                  <p>Contact: <b>{wh.contact}</b></p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveTab('inventory');
                      setSelectedWarehouse(wh.id);
                    }}
                    className="w-full bg-[#FAF9F6] hover:bg-[#1E2022] hover:text-white text-[#1E2022] border border-[#E5E1D8] text-xs font-bold py-2 rounded-xl transition-all"
                  >
                    View Materials in this Yard
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB CONTENT 6: EMBEDDED AI COPILOT TAB */}
        {activeTab === 'ai-copilot' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT: INFORMATION & PRE-SET PROMPTS */}
            <div className="bg-white p-6 rounded-2xl border border-[#ECE9E2] shadow-xs space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E2022] text-[#C2A379] flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1E2022]">
                    Noori Showroom AI Engine
                  </h3>
                  <p className="text-xs text-gray-500">Autonomous ERP Copilot</p>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                You can ask questions directly without manually navigating menus or running calculations. The copilot accesses all live products, order fulfillment pipelines, customer tiers, and logistics yards.
              </p>

              <div className="space-y-3 pt-3 border-t border-[#ECE9E2]">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  Supported Voice & Chat Inquiries
                </span>
                <ul className="space-y-2 text-xs text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#937549] font-bold">▪</span>
                    <span><b>Stock Lookup:</b> "What is our plywood stock?", "Show tiles in Bhiwandi", "Which items are low in stock?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#937549] font-bold">▪</span>
                    <span><b>Orders & Fleet:</b> "How many orders are pending dispatch?", "Status of ORD-8841"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#937549] font-bold">▪</span>
                    <span><b>BOQ Math:</b> "Calculate 1500 sq ft Statuario marble with 18% GST at wholesale rate"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#937549] font-bold">▪</span>
                    <span><b>Trade Clients:</b> "Who is our top spending architect?", "Give phone for Ar. Rajesh Mehta"</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E5E1D8] text-[11px] text-gray-600 space-y-1">
                <p className="font-bold text-[#1E2022]">💡 Pro-Tip for Showroom Owners:</p>
                <p>Click any action button generated in the chat to instantly jump to the filtered inventory table with that exact material division.</p>
              </div>
            </div>

            {/* RIGHT: CHATBOT CONTAINER */}
            <div className="lg:col-span-2">
              <AdminChatbot 
                isEmbeddedTab={true}
                onApplyFilter={handleApplyCopilotFilter}
              />
            </div>
          </div>
        )}

        {/* FLOATING QUICK-ACCESS COPILOT DRAWER (WHEN NOT IN COPILOT TAB) */}
        {activeTab !== 'ai-copilot' && (
          <>
            {!isFloatingCopilotOpen && (
              <button
                onClick={() => setIsFloatingCopilotOpen(true)}
                className="fixed bottom-6 right-6 z-40 bg-[#1E2022] hover:bg-[#937549] text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2.5 transition-all duration-300 border border-[#C2A379]/40 group hover:scale-105"
                title="Open Noori AI ERP Copilot"
              >
                <div className="w-6 h-6 rounded-full bg-[#C2A379] text-[#1E2022] flex items-center justify-center font-bold">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold tracking-wide">Ask AI Copilot</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </button>
            )}

            {isFloatingCopilotOpen && (
              <AdminChatbot
                isOpen={isFloatingCopilotOpen}
                onClose={() => setIsFloatingCopilotOpen(false)}
                onApplyFilter={(params) => {
                  handleApplyCopilotFilter(params);
                  setIsFloatingCopilotOpen(false);
                }}
                isEmbeddedTab={false}
              />
            )}
          </>
        )}

        {/* ADD MATERIAL MODAL */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-3xl p-6 sm:p-8 border border-[#ECE9E2] shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-[#ECE9E2]">
                <h3 className="font-display font-bold text-lg text-[#1E2022]">
                  Catalog New Architectural Material SKU
                </h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Material Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Century Marine Plywood BWP 710"
                      value={newProd.name}
                      onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">SKU Code *</label>
                    <input
                      type="text"
                      required
                      value={newProd.sku}
                      onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Category Division</label>
                    <select
                      value={newProd.category}
                      onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg focus:outline-none font-semibold"
                    >
                      {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                      <option value="Plywood & Boards">Plywood & Boards</option>
                      <option value="Laminates">Laminates & Sunmica</option>
                      <option value="Marble & Stone">Marble & Stone</option>
                      <option value="Bathroom & Sanitaryware">Bathroom & Sanitaryware</option>
                      <option value="Tiles">Tiles</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Brand Partner</label>
                    <select
                      value={newProd.brand}
                      onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2.5 rounded-lg focus:outline-none font-semibold"
                    >
                      {brands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Retail Rate (₹)</label>
                    <input
                      type="number"
                      value={newProd.retailPrice}
                      onChange={(e) => setNewProd({ ...newProd, retailPrice: Number(e.target.value) })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Wholesale Rate (₹)</label>
                    <input
                      type="number"
                      value={newProd.wholesalePrice}
                      onChange={(e) => setNewProd({ ...newProd, wholesalePrice: Number(e.target.value) })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2 rounded-lg font-bold text-[#937549]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Initial Stock</label>
                    <input
                      type="number"
                      value={newProd.stock}
                      onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })}
                      className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2 rounded-lg font-bold text-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Primary Image URL</label>
                  <input
                    type="text"
                    value={newProd.primaryImage}
                    onChange={(e) => setNewProd({ ...newProd, primaryImage: e.target.value })}
                    className="w-full bg-[#FAF9F6] border border-[#E5E1D8] p-2 rounded-lg"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-[#ECE9E2]">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#1E2022] hover:bg-[#937549] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-wider"
                  >
                    Save SKU to Database
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
