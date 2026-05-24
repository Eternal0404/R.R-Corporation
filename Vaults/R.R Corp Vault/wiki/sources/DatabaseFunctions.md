---
title: "Database Functions"
tags: [source, database, supabase, functions]
created: 2026-05-25
updated: 2026-05-25
source: "supabase/schema.sql"
---

# Database Functions

## Overview

PostgreSQL functions stored in Supabase for server-side operations requiring atomicity, direct database access, or complex logic that should not live in application code.

## Function Index

| Function | Purpose | Returns |
|----------|---------|---------|
| `generate_order_number()` | Sequential order numbers | `TEXT` |
| `generate_inquiry_number()` | Sequential inquiry numbers | `TEXT` |
| `decrement_stock()` | Atomically reduce product stock | `VOID` |

---

## `generate_order_number()`

**Purpose**: Generate sequential order numbers with year prefix. Format: `RRC-YYYY-NNNN`

**Location**: `supabase/schema.sql` (line 287-301)

**Definition**:
```sql
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
  next_num INTEGER;
  year_part TEXT;
BEGIN
  year_part := EXTRACT(YEAR FROM NOW())::TEXT;
  SELECT COALESCE(MAX(SUBSTRING(order_number FROM 'RRC-\d{4}-(\d{4})')::INTEGER), 0) + 1
  INTO next_num
  FROM orders
  WHERE order_number LIKE 'RRC-' || year_part || '%';
  
  RETURN 'RRC-' || year_part || '-' || LPAD(next_num::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql;
```

**Algorithm**:
1. Extract current year from `NOW()`
2. Find max order number with same year prefix (`RRC-2026-%`)
3. Extract the 4-digit sequence number, cast to INTEGER
4. Add 1 to get next number
5. Format as `RRC-YYYY-NNNN` with zero-padded sequence

**Example Output**: `RRC-2026-0042`

### RACE CONDITION WARNING ⚠️

Under high concurrency, two transactions could:
1. Both read `MAX(...)` = 5
2. Both return `RRC-2026-0006`
3. Both insert, violating `UNIQUE` constraint

**Fix for production**: Use `SELECT ... FOR UPDATE` to lock the rows:
```sql
SELECT COALESCE(MAX(...)...) + 1
INTO next_num
FROM orders
WHERE order_number LIKE 'RRC-' || year_part || '%'
FOR UPDATE;
```

---

## `generate_inquiry_number()`

**Purpose**: Generate sequential inquiry numbers with year prefix. Format: `INQ-YYYY-NNNN`

**Location**: `supabase/schema.sql` (line 318-332)

**Definition**:
```sql
CREATE OR REPLACE FUNCTION generate_inquiry_number()
RETURNS TEXT AS $$
DECLARE
  next_num INTEGER;
  year_part TEXT;
BEGIN
  year_part := EXTRACT(YEAR FROM NOW())::TEXT;
  SELECT COALESCE(MAX(SUBSTRING(inquiry_number FROM 'INQ-\d{4}-(\d{4})')::INTEGER), 0) + 1
  INTO next_num
  FROM inquiries
  WHERE inquiry_number LIKE 'INQ-' || year_part || '%';

  RETURN 'INQ-' || year_part || '-' || LPAD(next_num::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql;
```

**Same race condition** as `generate_order_number()`.

**Example Output**: `INQ-2026-0015`

---

## `decrement_stock()`

**Purpose**: Atomically decrement product stock quantity when an order is placed, preventing negative inventory.

**Location**: `supabase/schema.sql` (line 306-313)

**Definition**:
```sql
CREATE OR REPLACE FUNCTION decrement_stock(product_id UUID, decrement_amount INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE products
  SET stock_quantity = GREATEST(0, stock_quantity - decrement_amount)
  WHERE id = product_id;
END;
$$ LANGUAGE plpgsql;
```

**Parameters**:
| Param | Type | Description |
|-------|------|-------------|
| `product_id` | `UUID` | Product to decrement |
| `decrement_amount` | `INTEGER` | Quantity to subtract |

**Safety Features**:
| Feature | How | Purpose |
|---------|-----|---------|
| `GREATEST(0, ...)` | Never goes below 0 | Prevents negative stock |
| `VOID` return | No return value | Idempotent side-effect only |
| No WHERE clause check | Runs even if product not found | Silent failure |

**Called from** (`app/checkout/page.tsx`):
```typescript
const stockUpdates = items.map(item =>
  supabase.rpc('decrement_stock', {
    product_id: item.product.id,
    decrement_amount: item.quantity
  })
);
await Promise.allSettled(stockUpdates);
```

**Note**: Uses `Promise.allSettled` (not `Promise.all`) so one failed decrement doesn't reject others.

---

## Client-Side Counterparts

The file `lib/supabase.ts` provides JavaScript versions for use before the database function is available:

### `generateOrderNumber()` (Client)

```typescript
export async function generateOrderNumber(): Promise<string> {
  const year = new Date().getFullYear();
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('order_number')
      .like('order_number', `RRC-${year}-%`)
      .order('order_number', { ascending: false })
      .limit(1);

    if (error || !data || data.length === 0) {
      return `RRC-${year}-0001`;
    }

    const lastNumber = parseInt(data[0].order_number.split('-')[2], 10);
    return `RRC-${year}-${String(lastNumber + 1).padStart(4, '0')}`;
  } catch {
    return `RRC-${year}-0001`;
  }
}
```

**Issues** (same as DB version):
- Race condition under concurrent orders
- No error thrown on failure (falls back to `0001`)

### `generateInquiryNumber()` (Client)

Same pattern as above but for inquiries.

---

## Database Indexes

Added for query performance (schema.sql lines 337-361):

### Visitors Table
```sql
CREATE INDEX idx_visitors_session_id ON visitors(session_id);
CREATE INDEX idx_visitors_visited_at ON visitors(visited_at DESC);
CREATE INDEX idx_visitors_page_url ON visitors(page_url);
```

### Products Table
```sql
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_products_is_featured ON products(is_featured);
```

### Orders Table
```sql
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_order_number ON orders(order_number);
```

### Order Items Table
```sql
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
```

### Inquiries Table
```sql
CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX idx_inquiries_email ON inquiries(email);
```

### Inventory Logs Table
```sql
CREATE INDEX idx_inventory_logs_product_id ON inventory_logs(product_id);
CREATE INDEX idx_inventory_logs_created_at ON inventory_logs(created_at DESC);
```

### Customers Table
```sql
CREATE INDEX idx_customers_email ON customers(email);
```

---

## Related Pages

- [[sources/database-schema]] - Full schema with all tables
- [[entities/pages/CheckoutFlow]] - Uses decrement_stock on order
- [[concepts/patterns/CartPersistence]] - localStorage cart pattern