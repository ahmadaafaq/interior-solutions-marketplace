import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  Category, 
  Brand, 
  InspirationProject, 
  Customer, 
  Vendor, 
  Order, 
  Quotation, 
  PurchaseOrder, 
  StockMovement, 
  Warehouse, 
  CartItem, 
  EnquiryItem, 
  CustomerType, 
  ProductVariant, 
  ProductUnit, 
  OrderStatus, 
  QuoteStatus, 
  PurchaseOrderStatus 
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_CATEGORIES, 
  INITIAL_BRANDS, 
  INITIAL_INSPIRATIONS, 
  INITIAL_CUSTOMERS, 
  INITIAL_VENDORS, 
  INITIAL_ORDERS, 
  INITIAL_QUOTATIONS, 
  INITIAL_PURCHASE_ORDERS, 
  INITIAL_STOCK_MOVEMENTS, 
  INITIAL_WAREHOUSES 
} from '../data/mockData';

interface AppContextType {
  // Navigation & Routing
  currentRoute: string;
  navigate: (route: string) => void;
  
  // Data entities
  products: Product[];
  categories: Category[];
  brands: Brand[];
  inspirations: InspirationProject[];
  customers: Customer[];
  vendors: Vendor[];
  orders: Order[];
  quotations: Quotation[];
  purchaseOrders: PurchaseOrder[];
  stockMovements: StockMovement[];
  warehouses: Warehouse[];

  // User & Pricing Persona
  userMode: CustomerType;
  setUserMode: (mode: CustomerType) => void;
  currentUser: { name: string; email: string; company?: string; phone: string } | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<{ name: string; email: string; company?: string; phone: string } | null>>;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;

  // Cart, Enquiry & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, unit?: ProductUnit, variant?: ProductVariant) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;

  enquiryBasket: EnquiryItem[];
  addToEnquiry: (product: Product, quantity?: number, unit?: ProductUnit, notes?: string) => void;
  removeFromEnquiry: (enquiryItemId: string) => void;
  updateEnquiryQuantity: (enquiryItemId: string, quantity: number, unit?: ProductUnit) => void;
  clearEnquiry: () => void;

  wishlist: string[]; // Product IDs
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Modals & Drawers
  isEnquiryDrawerOpen: boolean;
  setIsEnquiryDrawerOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isQuoteModalOpen: boolean;
  setIsQuoteModalOpen: (open: boolean) => void;
  activeQuote: Quotation | null;
  setActiveQuote: (quote: Quotation | null) => void;
  activeQuickViewProduct: Product | null;
  setActiveQuickViewProduct: (product: Product | null) => void;

  // Notification Toast
  toast: { message: string; type: 'success' | 'info' | 'warning' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;

  // Admin Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  createOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  createQuotation: (quote: Omit<Quotation, 'id' | 'quoteNumber' | 'createdAt'>) => Quotation;
  updateQuotationStatus: (quoteId: string, status: QuoteStatus) => void;

  createPurchaseOrder: (po: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdAt'>) => PurchaseOrder;
  receivePurchaseOrder: (poId: string) => void;

  addStockMovement: (movement: Omit<StockMovement, 'id' | 'date'>) => void;
  createCustomer: (customer: Omit<Customer, 'id' | 'joinedDate' | 'totalOrders' | 'totalSpend'>) => void;
  createVendor: (vendor: Omit<Vendor, 'id' | 'totalPurchases'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Routing simulation supporting browser history and App Router url patterns
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search || '/';
    }
    return '/';
  });

  const navigate = (route: string) => {
    setCurrentRoute(route);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname + window.location.search || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // State entities
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [brands] = useState<Brand[]>(INITIAL_BRANDS);
  const [inspirations] = useState<InspirationProject[]>(INITIAL_INSPIRATIONS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_PURCHASE_ORDERS);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [warehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);

  // User persona
  const [userMode, setUserMode] = useState<CustomerType>('RETAIL');
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; company?: string; phone: string } | null>({
    name: 'Vikramaditya Singhania',
    email: 'vikram@singhanialuxury.com',
    company: 'Singhania Luxury Living LLP',
    phone: '+91 98200 11223'
  });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(true);

  // Cart & Enquiry
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'cart-init-1',
      productId: 'prod-tile-01',
      product: INITIAL_PRODUCTS[0],
      quantity: 15,
      unit: 'BOX',
      price: 2450,
      mode: 'retail'
    }
  ]);

  const [enquiryBasket, setEnquiryBasket] = useState<EnquiryItem[]>([
    {
      id: 'enq-init-1',
      productId: 'prod-marble-01',
      product: INITIAL_PRODUCTS[4],
      quantity: 1200,
      unit: 'SQFT',
      notes: 'Please quote bookmatched lot with delivery to Worli project site.',
      requestedFinish: 'Mirror Polished'
    },
    {
      id: 'enq-init-2',
      productId: 'prod-bath-01',
      product: INITIAL_PRODUCTS[7],
      quantity: 6,
      unit: 'PCS',
      notes: 'Need concealed cistern bracket kits with slim dual actuators.'
    }
  ]);

  const [wishlist, setWishlist] = useState<string[]>(['prod-tile-01', 'prod-bath-02', 'prod-marble-03']);

  // Modals
  const [isEnquiryDrawerOpen, setIsEnquiryDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [activeQuote, setActiveQuote] = useState<Quotation | null>(null);
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Cart handlers
  const addToCart = (product: Product, quantity = 1, unit?: ProductUnit, variant?: ProductVariant) => {
    const itemUnit = unit || variant?.unit || product.unit;
    const price = variant ? (userMode === 'RETAIL' ? variant.retailPrice : variant.wholesalePrice) 
                          : (userMode === 'RETAIL' ? product.retailPrice : product.wholesalePrice);
    
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id && item.selectedVariant?.id === variant?.id);
      if (existing) {
        return prev.map(item => 
          item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          productId: product.id,
          product,
          selectedVariant: variant,
          quantity,
          unit: itemUnit,
          price,
          mode: userMode === 'RETAIL' ? 'retail' : 'wholesale'
        }
      ];
    });
    showToast(`Added ${quantity} ${itemUnit} of "${product.name}" to cart`);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Enquiry Basket handlers
  const addToEnquiry = (product: Product, quantity = 1, unit?: ProductUnit, notes?: string) => {
    const itemUnit = unit || product.unit;
    setEnquiryBasket(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === existing.id 
            ? { ...item, quantity: item.quantity + quantity, notes: notes || item.notes } 
            : item
        );
      }
      return [
        ...prev,
        {
          id: `enq-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          productId: product.id,
          product,
          quantity,
          unit: itemUnit,
          notes
        }
      ];
    });
    setIsEnquiryDrawerOpen(true);
    showToast(`Added "${product.name}" to Enquiry Basket`);
  };

  const removeFromEnquiry = (enquiryItemId: string) => {
    setEnquiryBasket(prev => prev.filter(item => item.id !== enquiryItemId));
  };

  const updateEnquiryQuantity = (enquiryItemId: string, quantity: number, unit?: ProductUnit) => {
    if (quantity <= 0) {
      removeFromEnquiry(enquiryItemId);
      return;
    }
    setEnquiryBasket(prev => prev.map(item => item.id === enquiryItemId ? { ...item, quantity, unit: unit || item.unit } : item));
  };

  const clearEnquiry = () => setEnquiryBasket([]);

  // Wishlist handlers
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from saved wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to your architectural wishlist', 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  // Admin Actions
  const addProduct = (prodData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...prodData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" created successfully`);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
    showToast('Product updated successfully');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product removed from catalogue', 'warning');
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Order => {
    const orderNumber = `AUR-ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);

    // Automatically create stock movements and decrement available stock
    newOrder.items.forEach(item => {
      addStockMovement({
        productId: item.productId,
        productName: item.productName,
        sku: item.sku,
        quantity: item.quantity,
        unit: item.unit,
        type: 'Reservation',
        referenceNo: orderNumber,
        warehouseName: 'Central Logistics Hub - Bhiwandi',
        user: currentUser?.name || 'System Store',
        notes: `Inventory allocated for order ${orderNumber}`
      });

      setProducts(curr => curr.map(p => {
        if (p.id === item.productId) {
          return { ...p, stock: Math.max(0, p.stock - item.quantity) };
        }
        return p;
      }));
    });

    showToast(`Order ${orderNumber} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Order status updated to "${status}"`);
  };

  const createQuotation = (quoteData: Omit<Quotation, 'id' | 'quoteNumber' | 'createdAt'>): Quotation => {
    const quoteNumber = `AUR-QT-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newQuote: Quotation = {
      ...quoteData,
      id: `quote-${Date.now()}`,
      quoteNumber,
      createdAt: new Date().toISOString()
    };
    setQuotations(prev => [newQuote, ...prev]);
    showToast(`Official Quotation ${quoteNumber} generated!`);
    return newQuote;
  };

  const updateQuotationStatus = (quoteId: string, status: QuoteStatus) => {
    setQuotations(prev => prev.map(q => q.id === quoteId ? { ...q, status } : q));
    showToast(`Quotation status changed to "${status}"`);
  };

  const createPurchaseOrder = (poData: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdAt'>): PurchaseOrder => {
    const poNumber = `AUR-PO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPO: PurchaseOrder = {
      ...poData,
      id: `po-${Date.now()}`,
      poNumber,
      createdAt: new Date().toISOString()
    };
    setPurchaseOrders(prev => [newPO, ...prev]);
    showToast(`Purchase Order ${poNumber} issued to vendor`);
    return newPO;
  };

  const receivePurchaseOrder = (poId: string) => {
    setPurchaseOrders(prev => prev.map(po => {
      if (po.id === poId) {
        // Increment inventory for each item
        po.items.forEach(item => {
          setProducts(currProducts => currProducts.map(prod => {
            if (prod.id === item.productId) {
              return { ...prod, stock: prod.stock + item.quantity };
            }
            return prod;
          }));

          addStockMovement({
            productId: item.productId,
            productName: item.productName,
            sku: item.sku,
            quantity: item.quantity,
            unit: item.unit,
            type: 'Purchase',
            referenceNo: po.poNumber,
            warehouseName: po.warehouseName,
            user: 'Warehouse Manager',
            notes: `Goods received against PO ${po.poNumber}`
          });
        });

        return { ...po, status: 'Received' as PurchaseOrderStatus };
      }
      return po;
    }));
    showToast('Stock received & inventory updated automatically!');
  };

  const addStockMovement = (movement: Omit<StockMovement, 'id' | 'date'>) => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newMovement: StockMovement = {
      ...movement,
      id: `sm-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      date: dateStr
    };
    setStockMovements(prev => [newMovement, ...prev]);
  };

  const createCustomer = (custData: Omit<Customer, 'id' | 'joinedDate' | 'totalOrders' | 'totalSpend'>) => {
    const newCust: Customer = {
      ...custData,
      id: `cust-${Date.now()}`,
      joinedDate: new Date().toISOString().split('T')[0],
      totalOrders: 0,
      totalSpend: 0
    };
    setCustomers(prev => [newCust, ...prev]);
    showToast(`Customer account for "${newCust.name}" created`);
  };

  const createVendor = (vendorData: Omit<Vendor, 'id' | 'totalPurchases'>) => {
    const newVen: Vendor = {
      ...vendorData,
      id: `ven-${Date.now()}`,
      totalPurchases: 0
    };
    setVendors(prev => [newVen, ...prev]);
    showToast(`Vendor partner "${newVen.name}" registered`);
  };

  return (
    <AppContext.Provider value={{
      currentRoute,
      navigate,
      products,
      categories,
      brands,
      inspirations,
      customers,
      vendors,
      orders,
      quotations,
      purchaseOrders,
      stockMovements,
      warehouses,
      userMode,
      setUserMode,
      currentUser,
      setCurrentUser,
      isAdminLoggedIn,
      setIsAdminLoggedIn,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      cartTotal,
      enquiryBasket,
      addToEnquiry,
      removeFromEnquiry,
      updateEnquiryQuantity,
      clearEnquiry,
      wishlist,
      toggleWishlist,
      isWishlisted,
      isEnquiryDrawerOpen,
      setIsEnquiryDrawerOpen,
      isSearchModalOpen,
      setIsSearchModalOpen,
      isQuoteModalOpen,
      setIsQuoteModalOpen,
      activeQuote,
      setActiveQuote,
      activeQuickViewProduct,
      setActiveQuickViewProduct,
      toast,
      showToast,
      addProduct,
      updateProduct,
      deleteProduct,
      createOrder,
      updateOrderStatus,
      createQuotation,
      updateQuotationStatus,
      createPurchaseOrder,
      receivePurchaseOrder,
      addStockMovement,
      createCustomer,
      createVendor
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
