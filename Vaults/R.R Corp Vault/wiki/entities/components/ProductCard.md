---
title: "ProductCard"
tags: [component, products, frontend]
created: 2026-05-24
source: "components/products/ProductCard.tsx"
---

# ProductCard

## Purpose

Display a single product in grid format. Used on homepage (featured products) and product listing page. Handles add-to-cart, wishlist, compare, and stock status display.

## Location

`components/products/ProductCard.tsx`

## Props

```typescript
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    brand?: string;
    pack_size?: string;
    price?: number;
    image_url?: string;
    stock_quantity?: number;
    tags?: string[];
  };
  onAddToCart?: (product: Product, quantity: number) => void;
}
```

## Key Features

### Stock Status Badge
- **In Stock** (green) - quantity > 10
- **Low Stock** (amber) - quantity 1-10
- **Out of Stock** (red) - quantity <= 0

### User Actions
- Add to cart with quantity selector (1-99)
- Add to wishlist (heart icon)
- Add to compare (opens comparison modal if 2+ products selected)
- Quick view on hover (overlay)

### Display Elements
- Product image with fallback to picsum.photos
- Name, brand, pack size
- Price with "Quote on Request" fallback
- Star rating display
- Trust badges (Quality Certified, Bulk Available)

## Known Issues (Fixed)
- Removed dead `AnimatePresence` import (was imported but not used)
- Fixed `whileInView` which wasn't properly configured (missing animation properties)

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/ProductPages]] - Where products are displayed
- [[entities/components/CartDrawer]] - Cart interaction