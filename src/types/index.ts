export type ProductUnit = 'SQFT' | 'BOX' | 'SQM' | 'PCS' | 'SHEET' | 'METER' | 'KG' | 'LITRE';

export type CustomerType = 'RETAIL' | 'WHOLESALE' | 'DEALER' | 'ARCHITECT' | 'CONTRACTOR' | 'BUILDER' | 'INTERIOR_DESIGNER';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Packed' | 'Ready for Dispatch' | 'Dispatched' | 'Delivered' | 'Cancelled';

export type QuoteStatus = 'Draft' | 'Sent' | 'Viewed' | 'Accepted' | 'Rejected' | 'Expired';

export type PurchaseOrderStatus = 'Draft' | 'Sent' | 'Partially Received' | 'Received' | 'Cancelled';

export type StockMovementType = 'Purchase' | 'Sale' | 'Return' | 'Damage' | 'Adjustment' | 'Transfer' | 'Reservation';

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  size?: string;
  finish?: string;
  color?: string;
  thickness?: string;
  mrp: number;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  unit: ProductUnit;
  weightKg?: number;
}

export interface SpecificationItem {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  barcode: string;
  category: string; // e.g. "Tiles", "Bathroom", "Marble & Stone"
  subcategory: string; // e.g. "Floor Tiles", "Sanitaryware", "Italian Marble"
  brand: string;
  collection?: string;
  description: string;
  shortDescription: string;
  images: string[];
  primaryImage: string;
  secondaryImage?: string;
  mrp: number;
  retailPrice: number;
  wholesalePrice: number;
  unit: ProductUnit;
  moq: number; // Minimum order quantity for wholesale
  stock: number;
  minStockThreshold: number;
  warehouseId: string;
  warehouseName: string;
  isAvailable: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  rating?: number;
  reviewsCount?: number;
  size?: string;
  finish?: string;
  color?: string;
  material?: string;
  application?: string; // "Indoor Floor", "Bathroom Wall", "Kitchen Countertop", "Facade", etc.
  thickness?: string;
  coveragePerBoxSqFt?: number;
  piecesPerBox?: number;
  variants?: ProductVariant[];
  specifications: SpecificationItem[];
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  bannerImage?: string;
  itemCount: number;
  subcategories: {
    id: string;
    slug: string;
    name: string;
    description?: string;
    image?: string;
  }[];
  featuredFinishes?: string[];
  popularSizes?: string[];
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  logo: string;
  heroImage?: string;
  category: string;
  description: string;
  productCount: number;
  origin: string;
  isFeatured?: boolean;
}

export interface InspirationProject {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  style: string;
  description: string;
  heroImage: string;
  gallery: string[];
  architect?: string;
  productsUsed: {
    productId: string;
    productName: string;
    category: string;
    image: string;
  }[];
  hotspots?: {
    x: number; // percentage
    y: number; // percentage
    title: string;
    productSku?: string;
    productName: string;
    price: string;
  }[];
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
  unit: ProductUnit;
  price: number;
  mode: 'retail' | 'wholesale';
}

export interface EnquiryItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unit: ProductUnit;
  notes?: string;
  requestedFinish?: string;
  requestedSize?: string;
}

export interface Customer {
  id: string;
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  gstin?: string;
  type: CustomerType;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  creditLimit: number;
  outstandingBalance: number;
  assignedSalesperson: string;
  totalOrders: number;
  totalSpend: number;
  joinedDate: string;
}

export interface Vendor {
  id: string;
  name: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstin: string;
  city: string;
  state: string;
  paymentTerms: string; // e.g. "Net 30 Days", "Advance 50%", "Cash on Delivery"
  creditLimit: number;
  categoriesSupplied: string[];
  totalPurchases: number;
  outstandingPayable: number;
  bankDetails: {
    accountName: string;
    accountNumber: string;
    ifsc: string;
    bankName: string;
  };
}

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unit: ProductUnit;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerType: CustomerType;
  items: OrderItem[];
  subtotal: number;
  taxAmount: number; // 18% GST
  shippingCharges: number;
  discountAmount: number;
  grandTotal: number;
  status: OrderStatus;
  paymentStatus: 'Pending' | 'Partial' | 'Paid' | 'Refunded';
  paymentMethod: 'Bank Transfer / NEFT' | 'UPI' | 'Cheque' | 'Credit Card' | 'Cash on Delivery';
  warehouseId: string;
  shippingAddress: string;
  notes?: string;
  createdAt: string;
}

export interface QuotationItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unit: ProductUnit;
  rate: number;
  discountPercent: number;
  taxableAmount: number;
  gstPercent: number;
  totalAmount: number;
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  customerId: string;
  customerName: string;
  companyName?: string;
  customerEmail: string;
  customerPhone: string;
  gstin?: string;
  projectTitle: string;
  items: QuotationItem[];
  subtotal: number;
  overallDiscount: number;
  gstTotal: number;
  freightCharges: number;
  grandTotal: number;
  status: QuoteStatus;
  validUntil: string;
  terms: string[];
  salesExecutive: string;
  createdAt: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  warehouseId: string;
  warehouseName: string;
  items: {
    productId: string;
    productName: string;
    sku: string;
    quantity: number;
    unit: ProductUnit;
    purchaseRate: number;
    gstPercent: number;
    totalAmount: number;
    receivedQty: number;
  }[];
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
  status: PurchaseOrderStatus;
  expectedDelivery: string;
  paymentTerms: string;
  notes?: string;
  createdAt: string;
}

export interface StockMovement {
  id: string;
  date: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unit: ProductUnit;
  type: StockMovementType;
  referenceNo: string; // e.g. PO-8921, ORD-4412, ADJ-001
  warehouseName: string;
  user: string;
  notes: string;
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  manager: string;
  contact: string;
  capacitySqFt: number;
  status: 'Active' | 'Inactive';
}
