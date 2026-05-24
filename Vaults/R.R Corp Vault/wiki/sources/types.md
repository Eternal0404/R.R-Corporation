---
title: "Types"
tags: [source, typescript, types]
created: 2026-05-24
updated: 2026-05-26
source: "types/index.ts"
---

# Type Definitions

## Purpose

Central TypeScript type definitions for all data structures in the R.R Corporation project. Single source of truth for interfaces used across components, pages, and lib functions.

## Location

`types/index.ts`

## Interface Index

### Core E-commerce Types

#### `Category`
```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}
```
**Usage**: Products belong to categories via `category_id` foreign key.

---

#### `Product`
```typescript
interface Product {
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
  specifications: Record<string, string>;  // JSONB - key/value pairs
  applications: string[];                  // Array of use cases
  certifications: string[];                // ISO 9001, Halal, etc.
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  tags: string[];
  created_at: string;
  updated_at: string;
  category?: Category;                      // Joined from categories table
}
```

**Stock Status Logic**:
- `stock_quantity <= 0` → Out of Stock
- `stock_quantity <= low_stock_threshold` → Low Stock
- Otherwise → In Stock

**Note**: `price` is `number | null` because some products are quote-based (no fixed price).

---

#### `Customer`
```typescript
interface Customer {
  id: string;
  company_name: string | null;
  contact_person: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  gst_number: string | null;    // Indian tax ID
  segment: 'new' | 'regular' | 'vip';
  notes: string | null;
  created_at: string;
}
```

**Segments**:
- `new`: First-time buyers
- `regular`: Repeat customers
- `vip`: Admin users and high-value customers

---

#### `Order`
```typescript
interface Order {
  id: string;
  order_number: string;           // Format: RRC-YYYY-NNNN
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
  customer?: Customer;             // Joined from customers table
  items?: OrderItem[];              // Joined from order_items table
}
```

**Status Flow**:
```
received → processing → shipped → delivered
    ↓           ↓          ↓         ↓
 cancelled   cancelled  cancelled   (end)
```

---

#### `OrderItem`
```typescript
interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;            // Denormalized for display
  quantity: number;
  unit_price: number;
  total_price: number;             // quantity × unit_price
  created_at: string;
}
```

**Denormalization**: `product_name` is stored separately to preserve order history even if product is deleted.

---

### Inquiry Types

#### `Inquiry`
```typescript
interface Inquiry {
  id: string;
  inquiry_number: string;          // Format: INQ-YYYY-NNNN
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
  items?: InquiryItem[];           // Joined from inquiry_items table
}
```

**Status Flow**:
```
pending → in_review → quoted → converted
    ↓         ↓          ↓         ↓
  closed   closed     closed    (end)
```

---

#### `InquiryItem`
```typescript
interface InquiryItem {
  id: string;
  inquiry_id: string;
  product_id: string | null;
  product_name: string;           // Denormalized
  quantity: number;
  notes: string | null;
}
```

---

### Inventory Types

#### `InventoryLog`
```typescript
interface InventoryLog {
  id: string;
  product_id: string | null;
  change_type: 'stock_in' | 'stock_out' | 'adjustment' | 'return';
  quantity: number;                // Positive = increase, Negative = decrease
  batch_number: string | null;
  reason: string | null;
  created_at: string;
  product?: Product;               // Joined from products table
}
```

---

### Contact Types

#### `ContactMessage`
```typescript
interface ContactMessage {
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
```

---

### Admin Dashboard Types

#### `DashboardStats`
```typescript
interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  pendingInquiries: number;
}
```

---

#### `ChartDataPoint`
```typescript
interface ChartDataPoint {
  date: string;                    // ISO date string
  orders: number;
  revenue: number;
}
```

---

#### `TopProduct`
```typescript
interface TopProduct {
  name: string;
  orderCount: number;
  revenue: number;
}
```

---

### Form Types

#### `ProductFormData`
```typescript
interface ProductFormData {
  name: string;
  brand: string;
  category_id: string;
  sku: string;
  pack_size: string;
  unit: string;
  min_order_qty: number;
  price: string;                  // String in form, converted to number on submit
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
```

**Note**: `price` is string in form to allow empty input (becomes null).

---

#### `OrderFormData`
```typescript
interface OrderFormData {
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
```

---

#### `InquiryFormData`
```typescript
interface InquiryFormData {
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
```

---

### Chat Types

#### `ChatMessage`
```typescript
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
```

**Note**: `timestamp` is `Date` object (not string) for client-side display.

---

## Usage Examples

### Product with Category Join
```typescript
const { data: product } = await supabase
  .from("products")
  .select("*, category:categories(name)")
  .eq("slug", slug)
  .single();
// product.category?.name === "Food Additives"
```

### Order with Items
```typescript
const { data: order } = await supabase
  .from("orders")
  .select("*, items:order_items(*)")
  .eq("id", orderId)
  .single();
// order.items?.[0].product_name === "Xanthan Gum by Fufeng"
```

---

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/ProductPages]] - Product type usage
- [[entities/pages/CheckoutFlow]] - Order type usage
- [[sources/database-schema]] - Database table mappings