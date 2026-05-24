---
title: "ProductForm"
tags: [component, admin, products]
created: 2026-05-24
source: "components/products/ProductForm.tsx"
---

# ProductForm

## Purpose

Admin form for creating and editing products. Handles both INSERT and UPDATE operations.

## Location

`components/products/ProductForm.tsx`

## Props

```typescript
interface ProductFormProps {
  product?: Product | null  // If provided, form is in edit mode
  categories: Category[]    // For category dropdown
  onSuccess: () => void    // Callback after successful submit
  onCancel: () => void      // Callback on cancel button
}
```

## Form Fields

### Basic Info
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | text | Yes | Used to generate slug |
| `brand` | text | No | |
| `category_id` | select | Yes | Dropdown from categories |
| `sku` | text | No | Stock keeping unit |
| `pack_size` | text | No | e.g., "25 kg" |
| `unit` | select | No | kg, bag, pack, liter, piece |

### Pricing & Orders
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `min_order_qty` | number | No | Minimum order quantity |
| `price` | number | No | Can be null for quote-based |

### Descriptions
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `short_description` | textarea | No | Max 200 chars |
| `full_description` | textarea | No | |
| `specifications` | key-value rows | No | Dynamic adding/removing |
| `applications` | tag input | No | Array of strings |
| `certifications` | tag input | No | Array of strings |
| `tags` | tag input | No | Array of strings |

### Media & Status
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `image_url` | text | No | URL input with preview |
| `stock_quantity` | number | No | Default 0 |
| `low_stock_threshold` | number | No | Default 10 |
| `is_active` | checkbox | No | Default true |
| `is_featured` | checkbox | No | Default false |

## Dynamic Rows

### Specifications
- Key-value pair rows
- Add row button
- Remove row button per row
- Converts to `Record<string, string>` for storage

### Tags (Applications, Certifications, Tags)
- Comma-separated input
- Split into array on submit
- Example: "Food,Pharmaceutical" → ["Food", "Pharmaceutical"]

## Slug Generation

```typescript
slug: generateSlug(formData.name)
```

Uses `lib/supabase.ts` `generateSlug` function.

## Submission Logic

```typescript
// Build specifications object
const specs: Record<string, string> = {}
specRows.forEach(row => {
  if (row.key && row.value) specs[row.key] = row.value
})

// Determine if insert or update
if (product) {
  // UPDATE: supabase.from("products").update(...).eq("id", product.id)
} else {
  // INSERT: supabase.from("products").insert(...)
}
```

## Related Pages

- [[entities/pages/AdminDashboard]] - Parent admin page
- [[sources/database-schema]] - products table schema
- [[entities/components/ProductCard]] - Display component