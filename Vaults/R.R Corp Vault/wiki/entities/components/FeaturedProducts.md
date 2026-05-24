---
title: "FeaturedProducts"
tags: [component, homepage, sections]
created: 2026-05-24
source: "components/sections/FeaturedProducts.tsx"
---

# FeaturedProducts

## Purpose

Displays 4 featured products from the database in a grid. Fetches `is_featured=true` products.

## Location

`components/sections/FeaturedProducts.tsx`

## Data Fetching

```typescript
const { data: products, error } = await supabase
  .from("products")
  .select("*, category:categories(name)")
  .eq("is_featured", true)
  .eq("is_active", true)
  .limit(4)
```

**Query Details**:
- Joins `categories` table to get category name
- Filters: `is_featured = true` AND `is_active = true`
- Limit: 4 products

## Error Handling

```typescript
if (error) {
  console.error("Error fetching featured products:", error)
  setProducts([])
}
```

On error: logs error, sets products to empty array → shows no products

## Loading State

When `loading === true`: renders 4 skeleton cards with shimmer animation

## Empty State

If `products.length === 0`: renders message "No featured products available"

## Related Pages

- [[entities/pages/HomePage]] - Parent page that includes this section
- [[entities/components/ProductCard]] - Card used to render each product
- [[entities/pages/ProductPages]] - Full product listing page