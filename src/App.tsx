import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { EnquiryDrawer } from './components/common/EnquiryDrawer';
import { QuoteModal } from './components/common/QuoteModal';
import { SearchModal } from './components/common/SearchModal';
import { QuickViewModal } from './components/common/QuickViewModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { BrandsPage } from './pages/BrandsPage';
import { InspirationPage } from './pages/InspirationPage';
import { CartPage } from './pages/CartPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';

const AppContent: React.FC = () => {
  const { currentRoute, isEnquiryDrawerOpen, isQuoteModalOpen, isSearchModalOpen, activeQuickViewProduct } = useApp();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  // Route matching logic
  const renderCurrentPage = () => {
    const route = currentRoute.split('?')[0];

    if (route === '/' || route === '') {
      return <HomePage />;
    }
    if (route === '/products') {
      return <ProductsPage />;
    }
    if (route.startsWith('/products/')) {
      const slug = route.replace('/products/', '');
      return <ProductDetailPage slug={slug} />;
    }
    if (route.startsWith('/categories/')) {
      const slug = route.replace('/categories/', '');
      return <CategoryPage categorySlug={slug} />;
    }
    if (route === '/brands') {
      return <BrandsPage />;
    }
    if (route === '/inspiration') {
      return <InspirationPage />;
    }
    if (route === '/cart') {
      return <CartPage />;
    }
    if (route === '/enquiry') {
      return <EnquiryPage />;
    }
    if (route === '/contact') {
      return <ContactPage />;
    }
    if (route === '/about') {
      return <AboutPage />;
    }
    if (route === '/account') {
      return <AccountPage />;
    }
    if (route === '/admin') {
      return <AdminPage />;
    }

    // Default fallback
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E2022] font-sans antialiased selection:bg-[#937549] selection:text-white">
      {/* GLOBAL HEADER */}
      <Header />

      {/* MAIN VIEWPORT ROUTE */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* GLOBAL FOOTER */}
      <Footer />

      {/* GLOBAL FLOATING WHATSAPP & ACTIONS */}
      <WhatsAppFloat />

      {/* MODALS & DRAWERS */}
      {isEnquiryDrawerOpen && <EnquiryDrawer />}
      {isQuoteModalOpen && <QuoteModal />}
      {isSearchModalOpen && <SearchModal />}
      {Boolean(activeQuickViewProduct) && <QuickViewModal />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
