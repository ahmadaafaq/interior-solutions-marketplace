import React, { useState, useRef, useEffect, useCallback } from 'react';
import Markdown from 'react-markdown';
import { useApp } from '../../context/AppContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Package, 
  ShoppingBag, 
  FileText, 
  Users, 
  Building2, 
  Calculator, 
  AlertTriangle, 
  Trash2, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Phone, 
  Search,
  ExternalLink,
  Minimize2,
  Maximize2,
  X,
  FastForward,
  Check
} from 'lucide-react';
import { Product, Order, Quotation, Customer, Warehouse } from '../../types';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  isStreaming?: boolean;
  category?: 'inventory' | 'orders' | 'quotes' | 'customers' | 'calculation' | 'general';
  data?: {
    products?: Product[];
    orders?: Order[];
    quotations?: Quotation[];
    customers?: Customer[];
    warehouses?: Warehouse[];
    calculation?: {
      title: string;
      item: string;
      quantity: number;
      unit: string;
      unitPrice: number;
      subtotal: number;
      gstRate: number;
      gstAmount: number;
      grandTotal: number;
      notes?: string;
    };
    actionButton?: {
      label: string;
      tab: 'inventory' | 'orders' | 'quotes' | 'customers' | 'warehouses';
      filterCategory?: string;
      stockStatus?: string;
      searchQuery?: string;
    };
  };
}

interface AdminChatbotProps {
  isOpen?: boolean;
  onClose?: () => void;
  onApplyFilter?: (params: {
    tab?: 'inventory' | 'orders' | 'quotes' | 'customers' | 'warehouses';
    category?: string;
    stockStatus?: string;
    searchQuery?: string;
  }) => void;
  isEmbeddedTab?: boolean;
}

export const AdminChatbot: React.FC<AdminChatbotProps> = ({
  isOpen = true,
  onClose,
  onApplyFilter,
  isEmbeddedTab = false,
}) => {
  const { 
    products, 
    orders, 
    quotations, 
    customers, 
    warehouses,
    updateOrderStatus,
    showToast
  } = useApp();

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `Hello! I am your **Noori Marbles ERP AI Copilot**. I have live access to all **${products.length} material SKUs**, **${orders.length} orders**, **${quotations.length} BOQs**, and **${warehouses.length} logistics yards**.\n\nAsk me anything about stock levels, plywood inventory, Italian marble prices, pending dispatches, customer spend, or request instant stone/tile BOQ calculations!`,
      category: 'general'
    }
  ]);

  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const streamTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBottom = useCallback((smooth = true) => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, streamingMessageId, scrollToBottom]);

  useEffect(() => {
    if (isOpen && !isEmbeddedTab) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen, isEmbeddedTab]);

  // Clean up any streaming timers on unmount
  useEffect(() => {
    return () => {
      if (streamTimeoutRef.current) {
        clearTimeout(streamTimeoutRef.current);
      }
    };
  }, []);

  // Quick suggestion chips
  const quickPrompts = [
    { label: '📦 Plywood Inventory', query: 'Show me our plywood and HDHMR board stock with quantities and prices' },
    { label: '⚠️ Low Stock Alert', query: 'Which materials are running low on stock and need urgent reordering?' },
    { label: '🚚 Pending Dispatches', query: 'How many orders are pending dispatch or processing at the yard?' },
    { label: '🏛️ Italian Marble Stock', query: 'What Italian marble slabs do we have in stock and what are their rates?' },
    { label: '🧮 Calculate 1,500 Sq Ft Marble BOQ', query: 'Calculate cost of 1500 sq ft Statuario marble with 18% GST at wholesale rate' },
    { label: '📄 High Value Quotes', query: 'Show me active quotations above 1 Lakh with validity' },
    { label: '👤 Top Architect Clients', query: 'Who are our top spending architects and registered dealers?' },
    { label: '🏢 Bhiwandi Hub Inventory', query: 'What materials are stored in Central Logistics Hub Bhiwandi?' }
  ];

  // Intelligent local query processing engine
  const processQuery = (queryText: string): ChatMessage => {
    const q = queryText.toLowerCase().trim();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. PLYWOOD & BOARDS QUERY
    if (q.includes('plywood') || q.includes('ply') || q.includes('hdhmr') || q.includes('board') || q.includes('timber') || q.includes('centuryply')) {
      const plyProducts = products.filter(p => 
        p.category.toLowerCase().includes('plywood') || 
        p.category.toLowerCase().includes('board') ||
        p.name.toLowerCase().includes('ply') ||
        p.name.toLowerCase().includes('hdhmr') ||
        p.brand.toLowerCase().includes('century') ||
        p.brand.toLowerCase().includes('action tesa')
      );

      const totalSheets = plyProducts.reduce((sum, p) => sum + p.stock, 0);
      const totalValuation = plyProducts.reduce((sum, p) => sum + (p.stock * p.wholesalePrice), 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🌲 Plywood & Engineered Boards Inventory\nWe currently hold **${plyProducts.length} active timber SKUs** across warehouses with a total volume of **${totalSheets.toLocaleString('en-IN')} Sheets** valued at **₹ ${(totalValuation / 100000).toFixed(2)} Lakhs**.\n\nKey timber and substrate specifications in stock:\n- **CenturyPly Club Prime 18mm**: Fire retardant & BWP marine grade substrate\n- **Action TESA HDHMR Board**: High density moisture resistant 8x4 ft panels\n- **Gurjan Face 710 Marine Ply**: Boiling waterproof exterior calibration\n\nHere is the real-time stock breakdown from our yard:`,
        data: {
          products: plyProducts,
          actionButton: {
            label: 'Filter Master Inventory to Plywood & Boards',
            tab: 'inventory',
            filterCategory: 'Plywood & Boards'
          }
        }
      };
      return responseMessage;
    }

    // 2. LOW STOCK OR REORDER QUERY
    if (q.includes('low stock') || q.includes('reorder') || q.includes('out of stock') || q.includes('threshold') || q.includes('shortage')) {
      const lowStockProducts = products.filter(p => p.stock <= p.minStockThreshold || p.stock < 30);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### ⚠️ Low Stock & Replenishment Alert\nFound **${lowStockProducts.length} materials** currently operating at or below the minimum buffer threshold.\n\nRecommended actions:\n- Issue vendor **Purchase Orders (PO)** immediately for flagged SKUs\n- Verify incoming transits from Morbi (Gujarat) and Kishangarh (Rajasthan) yards\n- Prioritize project reservations before confirming trade dispatches`,
        data: {
          products: lowStockProducts,
          actionButton: {
            label: 'View Low Stock Items in Inventory Master',
            tab: 'inventory',
            stockStatus: 'low'
          }
        }
      };
      return responseMessage;
    }

    // 3. TILES INVENTORY QUERY
    if (q.includes('tile') || q.includes('slab') || q.includes('vitrified') || q.includes('porcelain') || q.includes('kajaria') || q.includes('simpolo')) {
      const tileProducts = products.filter(p => 
        p.category.toLowerCase().includes('tile') || 
        p.tags.some(t => t.toLowerCase().includes('tile')) ||
        p.name.toLowerCase().includes('tile') ||
        p.name.toLowerCase().includes('slab')
      );

      const totalBoxes = tileProducts.reduce((sum, p) => sum + p.stock, 0);
      const totalValuation = tileProducts.reduce((sum, p) => sum + (p.stock * p.wholesalePrice), 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🧱 Porcelain Tiles & Slabs Inventory\nWe have **${tileProducts.length} tile collections** in stock, comprising **${totalBoxes.toLocaleString('en-IN')} Boxes / Slabs** with a wholesale valuation of **₹ ${(totalValuation / 100000).toFixed(2)} Lakhs**.\n\nHighlights of active vitrified and porcelain materials:\n- **Large Format Slabs (1200x2400 mm)**: Seamless bookmatched continuous veins\n- **Carving & Silk Matt Surfaces**: High slip-resistance for luxury residences\n- **Double Charge Heavy Footfall Slabs**: Commercial mall and lobby grade`,
        data: {
          products: tileProducts,
          actionButton: {
            label: 'Filter Inventory to Tiles & Slabs',
            tab: 'inventory',
            filterCategory: 'Tiles'
          }
        }
      };
      return responseMessage;
    }

    // 4. MARBLE & NATURAL STONE QUERY
    if (q.includes('marble') || q.includes('stone') || q.includes('statuario') || q.includes('granite') || q.includes('onyx') || q.includes('italian')) {
      const marbleProducts = products.filter(p => 
        p.category.toLowerCase().includes('marble') || 
        p.category.toLowerCase().includes('stone') ||
        p.name.toLowerCase().includes('marble') ||
        p.name.toLowerCase().includes('granite') ||
        p.name.toLowerCase().includes('statuario') ||
        p.name.toLowerCase().includes('onyx')
      );

      const totalSqFt = marbleProducts.reduce((sum, p) => sum + p.stock, 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🏛️ Natural Stone & Italian Marble Stockyard\nWe hold **${marbleProducts.length} natural stone varieties** totaling **${totalSqFt.toLocaleString('en-IN')} Sq Ft** across gangsaw cut lots in Bhiwandi and Bangalore regional yards.\n\nKey stone varieties in stock:\n- **Statuario White (Carrara, Italy)**: Feathered grey veining with mirror polish\n- **Black Marquina & Onyx**: Translucent back-lit feature wall slabs\n- **Rajasthan Granite & Sandstone**: Flame-finished exterior landscape slabs`,
        data: {
          products: marbleProducts,
          actionButton: {
            label: 'Filter Inventory to Natural Stone & Marble',
            tab: 'inventory',
            filterCategory: 'Marble & Stone'
          }
        }
      };
      return responseMessage;
    }

    // 5. SANITARYWARE & BATHROOM WARE QUERY
    if (q.includes('sanitary') || q.includes('bath') || q.includes('toilet') || q.includes('commode') || q.includes('faucet') || q.includes('shower') || q.includes('kohler') || q.includes('jaquar')) {
      const bathProducts = products.filter(p => 
        p.category.toLowerCase().includes('bath') || 
        p.category.toLowerCase().includes('sanitary') ||
        p.name.toLowerCase().includes('wc') ||
        p.name.toLowerCase().includes('shower') ||
        p.name.toLowerCase().includes('faucet') ||
        p.brand.toLowerCase().includes('kohler') ||
        p.brand.toLowerCase().includes('jaquar')
      );

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🚿 Sanitaryware & Bath Fittings\nWe have **${bathProducts.length} bath SKUs** in stock (Kohler, Jaquar, Hindware Italian):\n- **Wall-Hung Rimless Smart WCs**: UF soft-close antibacterial seat covers\n- **Thermostatic Diverters & Rain Showers**: PVD Rose Gold and Matte Black finishes\n- **Countertop Vitreous China Basins**: Minimalist slim-rim profile`,
        data: {
          products: bathProducts,
          actionButton: {
            label: 'Filter Inventory to Sanitaryware & Bath',
            tab: 'inventory',
            filterCategory: 'Bathroom & Sanitaryware'
          }
        }
      };
      return responseMessage;
    }

    // 6. LAMINATES & SUNMICA QUERY
    if (q.includes('laminate') || q.includes('sunmica') || q.includes('veneer') || q.includes('greenlam') || q.includes('royale touche')) {
      const lamProducts = products.filter(p => 
        p.category.toLowerCase().includes('laminate') || 
        p.name.toLowerCase().includes('laminate') ||
        p.brand.toLowerCase().includes('greenlam') ||
        p.brand.toLowerCase().includes('royale')
      );

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🎨 Decorative Laminates & Sunmica\nFound **${lamProducts.length} designer surface sheets** in stock from Greenlam and Royale Touché:\n- **1.0mm Anti-Fingerprint Zero Glare**: Ultra-matte finish for kitchen cabinetry\n- **Synchronized Natural Wood Grain**: Fluted and rustic oak textures\n- **Metallic Brushed Sheets**: Copper and champagne brass architectural accents`,
        data: {
          products: lamProducts,
          actionButton: {
            label: 'Filter Inventory to Laminates & Sunmica',
            tab: 'inventory',
            filterCategory: 'Laminates'
          }
        }
      };
      return responseMessage;
    }

    // 7. ORDERS & DISPATCH LOGISTICS QUERY
    if (q.includes('order') || q.includes('dispatch') || q.includes('deliver') || q.includes('fulfillment') || q.includes('pending') || q.includes('shipment') || q.includes('fleet')) {
      const pendingOrders = orders.filter(o => o.status === 'Processing' || o.status === 'Confirmed' || o.status === 'Ready for Dispatch');
      const deliveredOrders = orders.filter(o => o.status === 'Delivered');
      const totalOrderVal = orders.reduce((sum, o) => sum + o.grandTotal, 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'orders',
        text: `### 🚚 Orders & Dispatch Pipeline Summary\n- **Total Orders Recorded**: **${orders.length} orders** (Grand Valuation: **₹ ${totalOrderVal.toLocaleString('en-IN')}**)\n- **Pending Dispatch & Yard Processing**: **${pendingOrders.length} shipments** scheduled for crane and hydraulic fleet loading\n- **Successfully Delivered**: **${deliveredOrders.length} client consignments**\n\nPriority dispatch queue:`,
        data: {
          orders: pendingOrders.length > 0 ? pendingOrders : orders,
          actionButton: {
            label: 'View Order Fulfillment Pipeline',
            tab: 'orders'
          }
        }
      };
      return responseMessage;
    }

    // 8. QUOTATIONS & BOQ ESTIMATION QUERY
    if (q.includes('quote') || q.includes('quotation') || q.includes('boq') || q.includes('estimate') || q.includes('pricing freeze')) {
      const totalQuoteVal = quotations.reduce((sum, q) => sum + q.grandTotal, 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'quotes',
        text: `### 📄 Formal Architectural Quotations (BOQs)\nCurrently **${quotations.length} formal project quotations** are active in the system, totaling **₹ ${totalQuoteVal.toLocaleString('en-IN')}**.\n\nAll formal quotes include:\n- **15-day statutory price freeze** on imported Italian marble lots\n- **Itemized 18% GST (CGST/SGST)** billing compliance\n- **Palletization and transit insurance** clauses`,
        data: {
          quotations: quotations,
          actionButton: {
            label: 'Open Formal Quotations Hub',
            tab: 'quotes'
          }
        }
      };
      return responseMessage;
    }

    // 9. CLIENTS / CUSTOMERS / ARCHITECTS / DEALERS QUERY
    if (q.includes('customer') || q.includes('client') || q.includes('architect') || q.includes('dealer') || q.includes('spend') || q.includes('contractor') || q.includes('builder')) {
      const sortedCustomers = [...customers].sort((a, b) => b.totalSpend - a.totalSpend);
      const topCustomer = sortedCustomers[0];

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'customers',
        text: `### 👥 Trade Client Directory & Top Spenders\nWe have **${customers.length} verified trade accounts**.\n\n- **Highest Volume Client**: **${topCustomer?.name}** (${topCustomer?.companyName}) with **₹ ${topCustomer?.totalSpend.toLocaleString('en-IN')}** in cumulative purchases.\n- **Tier Breakdown**: Top-tier Architects receive priority crane loading and 30-day revolving credit limits.\n\nKey Trade Partners:`,
        data: {
          customers: sortedCustomers,
          actionButton: {
            label: 'Manage Trade Accounts & Credit Limits',
            tab: 'customers'
          }
        }
      };
      return responseMessage;
    }

    // 10. WAREHOUSE & LOGISTICS HUB QUERY
    if (q.includes('warehouse') || q.includes('bhiwandi') || q.includes('delhi') || q.includes('bangalore') || q.includes('depot') || q.includes('capacity') || q.includes('yard')) {
      const totalCapacity = warehouses.reduce((sum, w) => sum + w.capacitySqFt, 0);

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'general',
        text: `### 🏢 Noori Marbles Logistics Hubs & Stockyards\nOur combined national storage footprint is **${totalCapacity.toLocaleString('en-IN')} Sq Ft** across **${warehouses.length} strategic hubs**.\n\nLogistics infrastructure highlights:\n- **Bhiwandi Central Hub**: 20-ton gantry cranes & moisture-controlled timber warehouse\n- **Delhi NCR Logistics Yard**: High-speed transit for North Indian construction sites\n- **Bangalore Regional Depot**: Direct delivery coverage for South Indian projects`,
        data: {
          warehouses: warehouses,
          actionButton: {
            label: 'View Logistics Hub Details',
            tab: 'warehouses'
          }
        }
      };
      return responseMessage;
    }

    // 11. CALCULATION & ESTIMATION QUERIES
    const matchNumber = q.match(/(\d[\d,]*)/);
    const qty = matchNumber ? parseInt(matchNumber[1].replace(/,/g, ''), 10) : 1000;

    if (q.includes('calc') || q.includes('cost') || q.includes('how much') || q.includes('rate') || q.includes('price of') || q.includes('estimate')) {
      let matchedProduct = products.find(p => q.includes(p.name.toLowerCase().slice(0, 10)) || q.includes(p.brand.toLowerCase()));
      if (!matchedProduct) {
        if (q.includes('statuario') || q.includes('marble')) {
          matchedProduct = products.find(p => p.sku === 'AUR-MB-ITA-STAT') || products[1];
        } else if (q.includes('plywood') || q.includes('ply')) {
          matchedProduct = products.find(p => p.sku === 'AUR-PLY-CEN-CLB18') || products[4];
        } else {
          matchedProduct = products[0];
        }
      }

      const rate = q.includes('retail') ? matchedProduct.retailPrice : matchedProduct.wholesalePrice;
      const rateType = q.includes('retail') ? 'Retail List MRP' : 'Wholesale B2B Rate';
      const subtotal = qty * rate;
      const gstRate = 18;
      const gstAmount = Math.round(subtotal * 0.18);
      const grandTotal = subtotal + gstAmount;

      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'calculation',
        text: `### 🧮 Instant Material BOQ Estimation\nHere is the commercial price calculation for **${qty.toLocaleString('en-IN')} ${matchedProduct.unit}s** of **${matchedProduct.name}** at **${rateType}**:\n\n- **Material Specification**: ${matchedProduct.name} (${matchedProduct.sku})\n- **Applied Commercial Unit Rate**: **₹ ${rate.toLocaleString('en-IN')} / ${matchedProduct.unit}**\n- **Taxable Subtotal**: **₹ ${subtotal.toLocaleString('en-IN')}**\n- **Statutory GST (18%)**: **₹ ${gstAmount.toLocaleString('en-IN')}**\n- **Net Payable Grand Total**: **₹ ${grandTotal.toLocaleString('en-IN')}**\n\nFull itemized estimate breakdown is displayed below:`,
        data: {
          calculation: {
            title: `BOQ Estimate for ${matchedProduct.name}`,
            item: matchedProduct.name,
            quantity: qty,
            unit: matchedProduct.unit,
            unitPrice: rate,
            subtotal,
            gstRate,
            gstAmount,
            grandTotal,
            notes: `Calculated at ₹ ${rate.toLocaleString('en-IN')} per ${matchedProduct.unit}. Statutory 18% GST (CGST 9% + SGST 9% / IGST 18%) applied. Includes palletized packaging and yard loading.`
          },
          actionButton: {
            label: `View ${matchedProduct.sku} in Inventory`,
            tab: 'inventory',
            searchQuery: matchedProduct.sku
          }
        }
      };
      return responseMessage;
    }

    // 12. GENERAL SEARCH / FALLBACK
    const matchingProducts = products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );

    if (matchingProducts.length > 0) {
      const responseMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        sender: 'assistant',
        timestamp,
        category: 'inventory',
        text: `### 🔍 Search Results for "${queryText}"\nFound **${matchingProducts.length} matching material SKUs** in the central catalog:\n- Filtered across all regional depots\n- Displaying wholesale and retail pricing with live lot status`,
        data: {
          products: matchingProducts,
          actionButton: {
            label: `Filter Inventory for "${queryText}"`,
            tab: 'inventory',
            searchQuery: queryText
          }
        }
      };
      return responseMessage;
    }

    // DEFAULT SUMMARY FALLBACK
    return {
      id: 'msg-' + Date.now(),
      sender: 'assistant',
      timestamp,
      category: 'general',
      text: `### 📊 Noori Marbles Showroom Overview\nI processed your inquiry: **"${queryText}"**.\n\nHere are real-time showroom metrics:\n- **Active Inventory SKUs**: **${products.length} items** (Wholesale Stock Value: **₹ ${(products.reduce((s, p) => s + p.stock * p.wholesalePrice, 0) / 100000).toFixed(2)} Lakhs**)\n- **Active Orders**: **${orders.length} orders** (Grand Total: **₹ ${orders.reduce((s, o) => s + o.grandTotal, 0).toLocaleString('en-IN')}**)\n- **Pending BOQs**: **${quotations.length} formal quotes** under 15-day price freeze\n- **Logistics Coverage**: Bhiwandi Central, Delhi NCR & Bangalore Depots\n\nYou can ask me specific questions like: *"Show plywood inventory"*, *"Which items are low in stock?"*, *"Calculate cost of 800 sq ft Statuario marble"*, or *"Show pending dispatches"*.`
    };
  };

  // STREAMING ENGINE: progressive token streaming
  const startStreaming = useCallback((finalMessage: ChatMessage) => {
    const fullText = finalMessage.text;
    const msgId = finalMessage.id;
    setStreamingMessageId(msgId);

    // Initial empty assistant message with isStreaming flag
    const streamPlaceholder: ChatMessage = {
      ...finalMessage,
      text: '',
      isStreaming: true,
      data: undefined // Hide data cards until streamed
    };

    setMessages(prev => [...prev, streamPlaceholder]);
    setIsTyping(false);

    let currentIndex = 0;
    // Chunk size: 3 to 7 chars per tick for smooth, natural speed
    const step = () => {
      if (currentIndex < fullText.length) {
        // Increment chunk size (variable 4-8 chars for natural feel)
        const increment = Math.min(Math.floor(Math.random() * 5) + 4, fullText.length - currentIndex);
        currentIndex += increment;
        const currentText = fullText.slice(0, currentIndex);

        setMessages(prev =>
          prev.map(m =>
            m.id === msgId
              ? { ...m, text: currentText, isStreaming: currentIndex < fullText.length }
              : m
          )
        );

        if (currentIndex < fullText.length) {
          streamTimeoutRef.current = setTimeout(step, 18);
        } else {
          // Streaming completed: attach data cards and remove streaming flag
          setMessages(prev =>
            prev.map(m =>
              m.id === msgId
                ? { ...m, text: fullText, isStreaming: false, data: finalMessage.data }
                : m
            )
          );
          setStreamingMessageId(null);
        }
      }
    };

    streamTimeoutRef.current = setTimeout(step, 40);
  }, []);

  const handleSendMessage = (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    // If currently streaming, complete it immediately
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
    }
    if (streamingMessageId) {
      setMessages(prev =>
        prev.map(m =>
          m.id === streamingMessageId
            ? { ...m, isStreaming: false }
            : m
        )
      );
      setStreamingMessageId(null);
    }

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: messageText
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Realistic brief AI thinking phase then start stream
    setTimeout(() => {
      const botResponse = processQuery(messageText);
      startStreaming(botResponse);
    }, 280);
  };

  const handleSkipStreaming = (msgId: string) => {
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
    }
    // Find the message in messages
    setMessages(prev =>
      prev.map(m => {
        if (m.id === msgId) {
          // Process query to retrieve full data if needed or mark complete
          return { ...m, isStreaming: false };
        }
        return m;
      })
    );
    setStreamingMessageId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
    }
    setStreamingMessageId(null);
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `### 🔄 Copilot Session Cleared\nHow can I assist you with your **live inventory**, **plywood stocks**, **dispatch pipelines**, or **instant BOQ calculations** today?`,
        category: 'general'
      }
    ]);
  };

  return (
    <div className={`flex flex-col bg-white border border-[#ECE9E2] overflow-hidden ${
      isEmbeddedTab 
        ? 'rounded-2xl h-[720px] shadow-sm' 
        : 'fixed bottom-4 right-4 sm:right-6 w-[94vw] sm:w-[500px] h-[640px] max-h-[85vh] rounded-3xl shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-6 duration-200'
    }`}>
      {/* 1. CHATBOT HEADER */}
      <div className="bg-[#1E2022] text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-[#2D3035] shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E2CAA4] via-[#C2A379] to-[#987647] flex items-center justify-center text-[#1E2022] shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#1E2022] rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-bold tracking-tight text-white">
                Noori ERP AI Copilot
              </h3>
              <span className="bg-[#C2A379]/20 text-[#E8D7BE] text-[9px] font-bold px-1.5 py-0.2 rounded uppercase border border-[#C2A379]/30">
                Live Data Connected
              </span>
            </div>
            <p className="text-[10px] text-gray-400">
              Instant Inventory, Orders, BOQ Math & Logistics Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleClearChat}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {!isEmbeddedTab && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title="Close Copilot"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. QUICK ACTION CHIP CAROUSEL */}
      <div className="bg-[#FAF9F6] border-b border-[#ECE9E2] px-3 py-2 overflow-x-auto flex gap-2 shrink-0 no-scrollbar">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p.query)}
            className="text-[11px] font-semibold bg-white hover:bg-[#F2EFE8] text-[#1E2022] hover:text-[#937549] border border-[#E5E1D8] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* 3. MESSAGES SCROLL AREA */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F6]/60">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-end gap-2 max-w-[92%] sm:max-w-[85%]">
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-[#1E2022] text-[#C2A379] flex items-center justify-center shrink-0 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#1E2022] text-white rounded-br-xs shadow-xs'
                    : 'bg-white text-gray-800 border border-[#ECE9E2] rounded-bl-xs shadow-xs space-y-3'
                }`}
              >
                {/* TEXT CONTENT WITH MARKDOWN & STREAMING */}
                <div className="text-xs leading-relaxed">
                  {msg.sender === 'user' ? (
                    <p className="text-white whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    <div>
                      <div className="prose prose-xs max-w-none text-gray-800">
                        <Markdown
                          components={{
                            h1: ({ children }) => (
                              <h1 className="font-display font-black text-sm text-[#1E2022] mt-1.5 mb-1.5 flex items-center gap-1.5">
                                {children}
                              </h1>
                            ),
                            h2: ({ children }) => (
                              <h2 className="font-display font-bold text-xs text-[#1E2022] mt-1.5 mb-1 flex items-center gap-1.5">
                                {children}
                              </h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="font-display font-bold text-xs uppercase tracking-wide text-[#1E2022] mt-1 mb-2 flex items-center gap-1.5 pb-1 border-b border-[#ECE9E2]">
                                {children}
                              </h3>
                            ),
                            p: ({ children }) => (
                              <p className="mb-2 last:mb-0 leading-relaxed text-[#2C3036] text-[12px]">
                                {children}
                              </p>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-bold text-[#111315] bg-[#F5F1E8]/80 px-1 py-0.2 rounded text-[11.5px] border border-[#E5DEC9]">
                                {children}
                              </strong>
                            ),
                            em: ({ children }) => (
                              <em className="italic text-gray-700">{children}</em>
                            ),
                            ul: ({ children }) => (
                              <ul className="space-y-1.5 my-2 pl-0.5">{children}</ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="space-y-1.5 my-2 pl-4 list-decimal text-[11.5px] text-gray-700">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="flex items-start gap-2 text-[11.5px] text-gray-700 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#937549] mt-1.5 shrink-0" />
                                <span className="flex-1">{children}</span>
                              </li>
                            ),
                            code: ({ children }) => (
                              <code className="bg-[#FAF9F6] text-[#937549] font-mono font-bold text-[10.5px] px-1.5 py-0.5 rounded border border-[#E5E1D8]">
                                {children}
                              </code>
                            ),
                            blockquote: ({ children }) => (
                              <blockquote className="border-l-2 border-[#C2A379] pl-3 py-1 my-2 bg-[#FAF9F6] text-gray-600 rounded-r-lg italic text-[11px]">
                                {children}
                              </blockquote>
                            ),
                            table: ({ children }) => (
                              <div className="overflow-x-auto my-2">
                                <table className="min-w-full text-[11px] border border-[#ECE9E2] rounded-lg overflow-hidden">
                                  {children}
                                </table>
                              </div>
                            ),
                            th: ({ children }) => (
                              <th className="bg-[#FAF9F6] p-2 text-left font-bold text-[#1E2022] border-b border-[#ECE9E2]">
                                {children}
                              </th>
                            ),
                            td: ({ children }) => (
                              <td className="p-2 border-b border-[#ECE9E2] text-gray-700">
                                {children}
                              </td>
                            ),
                          }}
                        >
                          {msg.text}
                        </Markdown>
                      </div>

                      {/* STREAMING CURSOR & SKIP CONTROL */}
                      {msg.isStreaming && (
                        <div className="flex items-center justify-between pt-1.5 mt-1 border-t border-[#ECE9E2]/60">
                          <span className="inline-flex items-center gap-1.5 text-[10px] text-[#937549] font-semibold">
                            <span className="w-1.5 h-3 bg-[#937549] animate-pulse rounded-xs inline-block" />
                            Streaming live response...
                          </span>
                          <button
                            onClick={() => handleSkipStreaming(msg.id)}
                            className="text-[9.5px] text-gray-400 hover:text-[#937549] flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-gray-100 transition-colors"
                          >
                            <FastForward className="w-3 h-3" />
                            <span>Instant</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* PRODUCT DATA CARDS */}
                {msg.data?.products && msg.data.products.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#ECE9E2] animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      Live Catalog SKUs ({msg.data.products.length})
                    </span>
                    <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                      {msg.data.products.slice(0, 6).map((p) => (
                        <div 
                          key={p.id}
                          className="flex items-center justify-between p-2 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] hover:border-[#C2A379] transition-all gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img src={p.primaryImage} alt="" className="w-9 h-9 rounded-lg object-cover bg-gray-200 shrink-0" />
                            <div className="min-w-0">
                              <span className="font-bold text-[#1E2022] text-[11px] truncate block">{p.name}</span>
                              <div className="flex items-center gap-2 text-[9.5px] text-gray-500">
                                <span className="font-mono">{p.sku}</span>
                                <span>•</span>
                                <span>{p.brand}</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-bold text-[#937549] text-xs block">
                              ₹ {p.wholesalePrice.toLocaleString('en-IN')} <span className="text-[9px] text-gray-400 font-normal">/{p.unit}</span>
                            </span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                              p.stock > 100 ? 'bg-[#EBF5EE] text-[#227244]' : p.stock > 0 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-600'
                            }`}>
                              {p.stock} {p.unit}s in Hub
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CALCULATION BREAKDOWN CARD */}
                {msg.data?.calculation && (
                  <div className="bg-[#FAF9F6] p-3.5 rounded-xl border border-[#E2CAA4] space-y-2 pt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center justify-between border-b border-[#E2CAA4]/60 pb-1.5">
                      <div className="flex items-center gap-1.5 text-[#937549] font-bold text-xs">
                        <Calculator className="w-4 h-4" />
                        <span>{msg.data.calculation.title}</span>
                      </div>
                      <span className="text-[10px] bg-[#E2CAA4]/30 text-[#937549] font-mono px-2 py-0.5 rounded font-bold">
                        Commercial Quotation Math
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-gray-700">
                      <div className="flex justify-between">
                        <span>Quantity & Material:</span>
                        <span className="font-bold text-[#1E2022]">{msg.data.calculation.quantity.toLocaleString('en-IN')} {msg.data.calculation.unit}s</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rate:</span>
                        <span className="font-mono">₹ {msg.data.calculation.unitPrice.toLocaleString('en-IN')} / {msg.data.calculation.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taxable Subtotal:</span>
                        <span className="font-bold">₹ {msg.data.calculation.subtotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-gray-500">
                        <span>GST ({msg.data.calculation.gstRate}%):</span>
                        <span>₹ {msg.data.calculation.gstAmount.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm font-extrabold text-[#937549] pt-1.5 border-t border-[#E5E1D8]">
                        <span>Grand Total (Net):</span>
                        <span>₹ {msg.data.calculation.grandTotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {msg.data.calculation.notes && (
                      <p className="text-[10px] text-gray-500 pt-1 border-t border-[#E5E1D8]/60 italic">
                        {msg.data.calculation.notes}
                      </p>
                    )}
                  </div>
                )}

                {/* ORDERS SUMMARY CARDS */}
                {msg.data?.orders && msg.data.orders.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#ECE9E2] animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      Active Dispatch Orders ({msg.data.orders.length})
                    </span>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto">
                      {msg.data.orders.slice(0, 4).map((o) => (
                        <div key={o.id} className="p-2 bg-[#FAF9F6] rounded-xl border border-[#E5E1D8] flex items-center justify-between text-[11px]">
                          <div>
                            <span className="font-mono font-bold text-[#1E2022]">{o.orderNumber}</span>
                            <span className="text-gray-600 block">{o.customerName} ({o.items.length} items)</span>
                          </div>
                          <div className="text-right">
                            <span className="font-bold text-[#1E2022] block">₹ {o.grandTotal.toLocaleString('en-IN')}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                              o.status === 'Delivered' ? 'bg-[#EBF5EE] text-[#227244]' : 'bg-blue-50 text-blue-700'
                            }`}>
                              {o.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ACTION BUTTON (CLICK TO FILTER INVENTORY OR VIEW TAB) */}
                {msg.data?.actionButton && onApplyFilter && (
                  <div className="pt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <button
                      onClick={() => {
                        onApplyFilter({
                          tab: msg.data?.actionButton?.tab,
                          category: msg.data?.actionButton?.filterCategory,
                          stockStatus: msg.data?.actionButton?.stockStatus,
                          searchQuery: msg.data?.actionButton?.searchQuery
                        });
                        showToast(`Applied filter: ${msg.data?.actionButton?.label}`);
                      }}
                      className="w-full bg-[#1E2022] hover:bg-[#937549] text-white text-xs font-bold py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <span>{msg.data.actionButton.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <span className="text-[9px] text-gray-400 mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-gray-400 text-xs italic">
            <div className="w-6 h-6 rounded-lg bg-[#1E2022] text-[#C2A379] flex items-center justify-center">
              <Bot className="w-3 h-3 animate-spin" />
            </div>
            <span>Noori ERP AI is analyzing central database...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 4. CHAT INPUT BAR */}
      <div className="p-3 bg-white border-t border-[#ECE9E2] shrink-0">
        <div className="flex items-center gap-2 bg-[#FAF9F6] border border-[#E5E1D8] rounded-2xl p-1.5 focus-within:border-[#937549] focus-within:ring-2 focus-within:ring-[#937549]/10 transition-all">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about plywood stock, low inventory, orders, BOQ calculation..."
            className="flex-1 bg-transparent px-3 py-1.5 text-xs text-[#1E2022] placeholder-gray-400 focus:outline-none"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!input.trim()}
            className="bg-[#1E2022] hover:bg-[#937549] disabled:opacity-40 disabled:hover:bg-[#1E2022] text-white p-2 rounded-xl transition-colors shrink-0 shadow-xs"
            title="Send Message"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center justify-between text-[10px] text-gray-400 mt-1.5 px-2">
          <span>Connected to live Noori Marbles database</span>
          <span>Press <b>Enter ↵</b> to ask</span>
        </div>
      </div>
    </div>
  );
};
