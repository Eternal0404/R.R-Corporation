// =====================================================
// R.R CORPORATION - TYPE DEFINITIONS
// =====================================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  category_id: string | null;
  sku: string | null;
  pack_size: string | null;
  unit: string;
  min_order_qty: number;
  price: number | null;
  short_description: string | null;
  full_description: string | null;
  specifications: Record<string, string>;
  applications: string[];
  certifications: string[];
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  tags: string[];
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Customer {
  id: string;
  company_name: string | null;
  contact_person: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  gst_number: string | null;
  segment: 'new' | 'regular' | 'vip';
  notes: string | null;
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string | null;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string | null;
  customer_company: string | null;
  status: 'received' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  notes: string | null;
  shipping_address: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
}

export interface Inquiry {
  id: string;
  inquiry_number: string;
  name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  city: string | null;
  state: string | null;
  message: string | null;
  status: 'pending' | 'in_review' | 'quoted' | 'converted' | 'closed';
  admin_notes: string | null;
  is_read: boolean;
  created_at: string;
  items?: InquiryItem[];
}

export interface InquiryItem {
  id: string;
  inquiry_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  notes: string | null;
}

export interface InventoryLog {
  id: string;
  product_id: string | null;
  change_type: 'stock_in' | 'stock_out' | 'adjustment' | 'return';
  quantity: number;
  batch_number: string | null;
  reason: string | null;
  created_at: string;
  product?: Product;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

// Admin Dashboard Stats
export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  pendingInquiries: number;
}

// Chart Data Types
export interface ChartDataPoint {
  date: string;
  orders: number;
  revenue: number;
}

export interface TopProduct {
  name: string;
  orderCount: number;
  revenue: number;
}

// Form Types
export interface ProductFormData {
  name: string;
  brand: string;
  category_id: string;
  sku: string;
  pack_size: string;
  unit: string;
  min_order_qty: number;
  price: string;
  short_description: string;
  full_description: string;
  specifications: Record<string, string>;
  applications: string[];
  certifications: string[];
  image_url: string;
  is_active: boolean;
  is_featured: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  tags: string[];
}

export interface OrderFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_company: string;
  notes: string;
  items: {
    product_id: string;
    quantity: number;
    unit_price: number;
  }[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  city: string;
  state: string;
  message: string;
  items: {
    product_id: string;
    quantity: number;
  }[];
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}