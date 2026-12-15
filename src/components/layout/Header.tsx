import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { MegaMenu } from './MegaMenu';
import { BrandLogo } from '../common/BrandLogo';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  FileText, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';
import { CustomerType } from '../../types';

export const Header: React.FC = () => {
  const { 
    currentRoute, 
    navigate, 
    cart, 
    enquiryBasket, 
    wishlist, 
    userMode, 
    setUserMode, 
    setIsSearchModalOpen, 
    setIsEnquiryDrawerOpen,
    currentUser
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPersonaMenuOpen, setIsPersonaMenuOpen] = useState(false);
  
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (menuName: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMegaMenu(menuName);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalEnquiryCount = enquiryBasket.length;

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  const personaLabels: Record<CustomerType, { label: string; tag: string }> = {
    RETAIL: { label: 'Retail Client', tag: 'MRP List' },
    WHOLESALE: { label: 'Wholesale B2B', tag: 'Direct Trade' },
    DEALER: { label: 'Registered Dealer', tag: 'Trade Margin' },
    ARCHITECT: { label: 'Architect / Specifier', tag: 'Spec Rate' },
    CONTRACTOR: { label: 'Contractor', tag: 'Project Supply' },
    BUILDER: { label: 'Builder / Developer', tag: 'Bulk MOQ' },
    INTERIOR_DESIGNER: { label: 'Interior Studio', tag: 'Studio Margin' }
  };

  const navLinks = [
    { label: 'Categories', path: '/categories/tiles', type: 'megamenu', menuId: 'categories' },
    { label: 'All Products', path: '/products', type: 'link' },
    { label: 'Italian Marble', path: '/categories/natural-stone', type: 'link' },
    { label: 'Tiles & Slabs', path: '/categories/tiles', type: 'link' },
    { label: 'Brands', path: '/brands', type: 'megamenu', menuId: 'brands' },
    { label: 'Inspiration', path: '/inspiration', type: 'megamenu', menuId: 'inspiration', hideOnMedium: true },
  ];

  return (
    <header 
      className="sticky top-0 z-40 w-full transition-all duration-300"
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. TOP UTILITY BAR */}
      <div className="bg-[#1A1C1E] text-[#D1D5DB] text-[11px] font-medium tracking-wide py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#2D3035]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-6 whitespace-nowrap">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#C2A379]">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>Experience Center: Mumbai • Delhi NCR • Bengaluru</span>
            </span>
            <span className="hidden md:inline-block text-white/30">|</span>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleNavClick('/contact')} 
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Showroom Visit
              </button>
              <button 
                onClick={() => handleNavClick('/contact?tab=dealer')} 
                className="hover:text-white transition-colors text-[#C2A379] font-semibold whitespace-nowrap"
              >
                Become a Dealer
              </button>
              <button 
                onClick={() => handleNavClick('/admin')} 
                className="hover:text-white transition-colors flex items-center gap-1 text-[#E5E7EB] bg-white/10 px-2 py-0.5 rounded whitespace-nowrap"
              >
                <ShieldCheck className="w-3 h-3 text-[#C2A379] shrink-0" />
                <span>Admin ERP</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            {/* PRICING PERSONA SELECTOR */}
            <div className="relative">
              <button
                onClick={() => setIsPersonaMenuOpen(!isPersonaMenuOpen)}
                className="flex items-center gap-1.5 bg-[#2A2D32] hover:bg-[#34383E] px-2.5 py-1 rounded text-white text-[11px] transition-all border border-white/10 whitespace-nowrap"
              >
                <span className="text-[#9CA3AF] hidden sm:inline">Pricing:</span>
                <span className="font-semibold text-[#C2A379]">{personaLabels[userMode].label}</span>
                <ChevronDown className="w-3 h-3 text-[#9CA3AF] shrink-0" />
              </button>

              {isPersonaMenuOpen && (
                <div 
                  className="absolute right-0 mt-1.5 w-60 bg-white text-[#1E2022] rounded-xl shadow-2xl border border-[#E5E7EB] py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                  onMouseLeave={() => setIsPersonaMenuOpen(false)}
                >
                  <div className="px-3 py-1.5 border-b border-gray-100 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                    Select Catalog Pricing Mode
                  </div>
                  {(['RETAIL', 'WHOLESALE', 'ARCHITECT', 'DEALER', 'BUILDER'] as CustomerType[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setUserMode(mode);
                        setIsPersonaMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#F9F8F5] transition-colors whitespace-nowrap ${
                        userMode === mode ? 'bg-[#F4EFE6] font-bold text-[#937549]' : 'text-gray-700'
                      }`}
                    >
                      <span>{personaLabels[mode].label}</span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded font-mono">
                        {personaLabels[mode].tag}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a 
              href="tel:+919820011223" 
              className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#C2A379] shrink-0" />
              <span>+91 98200 11223</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN APPBAR HEADER */}
      <div className={`w-full bg-[#FAF9F6]/98 backdrop-blur-md border-b border-[#E8E6DF] transition-all duration-200 ${
        isScrolled ? 'py-2 shadow-sm' : 'py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 lg:gap-4">
          
          {/* BRAND LOGO */}
          <div className="flex items-center shrink-0">
            <button 
              onClick={() => handleNavClick('/')}
              className="text-left focus:outline-none"
            >
              <BrandLogo size="md" variant="dark" />
            </button>
          </div>

          {/* DESKTOP MAIN NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5 shrink-0">
            {navLinks.map((item) => {
              const isActive = item.path === currentRoute || 
                (item.path !== '/' && currentRoute.startsWith(item.path));

              if (item.type === 'megamenu') {
                const isOpen = activeMegaMenu === item.menuId;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.menuId!)}
                  >
                    <button
                      onClick={() => handleNavClick(item.path)}
                      className={`text-[12px] 2xl:text-[13px] font-bold tracking-wider uppercase px-2 py-1.5 2xl:px-2.5 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap ${
                        isOpen || isActive
                          ? 'text-[#937549] bg-[#F4EFE6]'
                          : 'text-[#2D3035] hover:text-[#937549] hover:bg-[#F2EFE8]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#937549]' : 'text-gray-400'
                      }`} />
                    </button>
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.path)}
                  className={`text-[12px] 2xl:text-[13px] font-bold tracking-wider uppercase px-2 py-1.5 2xl:px-2.5 rounded-lg transition-colors whitespace-nowrap ${
                    isActive 
                      ? 'text-[#937549] bg-[#F4EFE6]' 
                      : 'text-[#2D3035] hover:text-[#937549] hover:bg-[#F2EFE8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* RIGHT UTILITIES & ACTIONS */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* SEARCH BUTTON */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="flex items-center gap-2 text-xs text-[#52575C] bg-[#EFECE6] hover:bg-[#E5E1D8] px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full transition-all whitespace-nowrap"
              title="Search products, SKUs, finishes (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-[#1E2022] shrink-0" />
              <span className="hidden md:inline text-[12px] font-medium">Search...</span>
              <kbd className="hidden 2xl:inline-block text-[10px] bg-white px-1.5 py-0.5 rounded text-gray-400 shadow-2xs font-mono">⌘K</kbd>
            </button>

            {/* WISHLIST */}
            <button
              onClick={() => handleNavClick('/account?tab=wishlist')}
              className="relative p-1.5 sm:p-2 text-[#2D3035] hover:text-[#937549] hover:bg-[#EFECE6] rounded-full transition-colors shrink-0"
              title="Saved Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#937549] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* B2B ENQUIRY BASKET */}
            <button
              onClick={() => setIsEnquiryDrawerOpen(true)}
              className="relative flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[#1E2022] bg-[#EFECE6] hover:bg-[#937549] hover:text-white rounded-full transition-all group shrink-0 whitespace-nowrap"
              title="View Enquiry Basket / Request Quotation"
            >
              <FileText className="w-3.5 h-3.5 text-[#937549] group-hover:text-white transition-colors shrink-0" />
              <span className="hidden sm:inline text-xs font-bold">Enquiry</span>
              {totalEnquiryCount > 0 && (
                <span className="bg-[#1E2022] group-hover:bg-white group-hover:text-[#1E2022] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full transition-colors">
                  {totalEnquiryCount}
                </span>
              )}
            </button>

            {/* RETAIL CART */}
            <button
              onClick={() => handleNavClick('/cart')}
              className="relative p-1.5 sm:p-2 text-[#2D3035] hover:text-[#937549] hover:bg-[#EFECE6] rounded-full transition-colors shrink-0"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#1E2022] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* ACCOUNT / LOGIN */}
            <button
              onClick={() => handleNavClick('/account')}
              className="hidden sm:flex items-center p-1.5 sm:p-2 hover:bg-[#EFECE6] rounded-full text-[#2D3035] hover:text-[#1E2022] transition-colors shrink-0"
              title="My Trade Account"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* MOBILE / TABLET MENU TOGGLE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 text-[#2D3035] hover:bg-[#EFECE6] rounded-lg transition-colors shrink-0"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MEGA MENU OVERLAY */}
      <MegaMenu 
        activeMenu={activeMegaMenu} 
        onClose={() => setActiveMegaMenu(null)} 
      />

      {/* MOBILE / TABLET FULLSCREEN NAVIGATION */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[90px] sm:top-[96px] bottom-0 bg-[#FAF9F6] z-50 overflow-y-auto p-6 flex flex-col justify-between animate-in fade-in slide-in-from-top-4 duration-200 border-t border-[#E8E6DF]">
          <div className="space-y-6">
            <div className="bg-[#EFECE6] p-3.5 rounded-2xl">
              <label className="text-[11px] text-gray-500 uppercase tracking-wider font-bold block mb-2">
                Pricing Persona Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['RETAIL', 'WHOLESALE', 'ARCHITECT', 'DEALER'] as CustomerType[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setUserMode(mode)}
                    className={`text-xs py-2 px-3 rounded-xl text-center font-bold transition-all whitespace-nowrap ${
                      userMode === mode ? 'bg-[#1E2022] text-white shadow-xs' : 'bg-white text-gray-700 border border-[#E5E1D8]'
                    }`}
                  >
                    {personaLabels[mode].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1 divide-y divide-[#EAE7DF]">
              <div className="pb-3 space-y-1">
                <button onClick={() => handleNavClick('/products')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  All Products Catalogue
                </button>
                <button onClick={() => handleNavClick('/categories/tiles')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  Tiles & Large Slabs
                </button>
                <button onClick={() => handleNavClick('/categories/natural-stone')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  Natural Stone & Italian Marble
                </button>
                <button onClick={() => handleNavClick('/categories/sanitaryware')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  Sanitaryware & Bath
                </button>
                <button onClick={() => handleNavClick('/categories/kitchen-sinks')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  Kitchen Systems
                </button>
                <button onClick={() => handleNavClick('/categories/laminates')} className="w-full text-left py-2 px-3 rounded-lg font-display text-base font-bold text-[#1E2022] hover:bg-[#F2EFE8]">
                  Laminates & Veneers
                </button>
              </div>

              <div className="pt-3 space-y-1">
                <button onClick={() => handleNavClick('/brands')} className="w-full text-left py-2 px-3 rounded-lg font-display text-sm font-semibold text-gray-700 hover:bg-[#F2EFE8]">
                  Brand Partners (Kajaria, Somany, Kohler...)
                </button>
                <button onClick={() => handleNavClick('/inspiration')} className="w-full text-left py-2 px-3 rounded-lg font-display text-sm font-semibold text-gray-700 hover:bg-[#F2EFE8]">
                  Architectural Lookbook & Projects
                </button>
                <button onClick={() => handleNavClick('/about')} className="w-full text-left py-2 px-3 rounded-lg font-display text-sm font-semibold text-gray-700 hover:bg-[#F2EFE8]">
                  About Noori Marbles
                </button>
                <button onClick={() => handleNavClick('/contact')} className="w-full text-left py-2 px-3 rounded-lg font-display text-sm font-semibold text-gray-700 hover:bg-[#F2EFE8]">
                  Contact & Experience Centers
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5E1D8] space-y-3">
            <button
              onClick={() => handleNavClick('/admin')}
              className="w-full bg-[#1E2022] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <ShieldCheck className="w-4 h-4 text-[#C2A379]" />
              <span>Admin Management ERP</span>
            </button>
            <div className="text-center text-xs text-gray-500">
              Need immediate trade assistance? <a href="tel:+919820011223" className="text-[#937549] font-bold underline">+91 98200 11223</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
