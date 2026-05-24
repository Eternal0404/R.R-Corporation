---
title: "CartPersistence"
tags: [concept, pattern, state-management]
created: 2026-05-24
---

# Cart Persistence

## Definition

Shopping cart state stored in localStorage, allowing cart to survive page refreshes and browser sessions without database overhead.

## Implementation

### CartContext (`lib/cart-context.tsx`)

```typescript
"use client";

interface CartItem {
  product: Product;
  quantity: number;
}

// Provider wraps entire app in layout.tsx
export function CartProvider({ children }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // On mount, load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  // On change, save to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);
}
```

### Persistence Strategy

| Event | Action |
|-------|--------|
| Page load | Read `cart` from localStorage |
| Add item | Update state → triggers localStorage save |
| Remove item | Update state → triggers localStorage save |
| Checkout success | Clear cart (localStorage cleared) |
| Checkout cancel | Cart remains (persisted) |

## Why localStorage?

1. **No database overhead** for guest users
2. **Instant persistence** - no async operations
3. **Survives refresh** - state survives browser refresh
4. **Simple implementation** - no complex sync logic

## Limitations

- Cart is per-browser/per-device
- Can't share cart across devices
- Cleared if user clears browser data
- No server-side cart recovery if localStorage is cleared

## Related Pages

- [[Overview]] - Project context
- [[entities/components/CartDrawer]] - Drawer UI for cart
- [[entities/components/ProductCard]] - Add to cart trigger
- [[entities/pages/CheckoutFlow]] - Cart leads to checkout