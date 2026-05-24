---
title: "CartContext"
tags: [component, state-management, commerce]
created: 2026-05-24
updated: 2026-05-25
source: "lib/cart-context.tsx"
---

# CartContext

## Purpose

Global shopping cart state management using React Context API. Cart persists across page refreshes via localStorage, enabling users to accumulate items before checkout without requiring a database-backed cart for guest users.

## Location

`lib/cart-context.tsx`

## Architecture

### Provider Pattern

```typescript
"use client"; // Required - uses React hooks

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  // ...
}
```

### Order of Provider Wrappers

In `app/layout.tsx`:
```tsx
<CartProvider>
  <AuthProvider>
    <Navbar />
    <main>{children}</main>
    <Footer />
    <CartDrawer />
  </AuthProvider>
</CartProvider>
```

**Note**: `CartDrawer` is INSIDE `CartProvider` so it can use the `useCart()` hook.

## Interfaces

### CartItem

```typescript
export interface CartItem {
  product: Product;    // Full product object from Supabase
  quantity: number;    // Positive integer (1-99 typical)
}
```

### CartContextType

```typescript
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}
```

## State Variables

| Variable | Type | Initial | Purpose |
|----------|------|---------|---------|
| `items` | `CartItem[]` | `[]` | Array of products in cart |
| `isOpen` | `boolean` | `false` | Controls CartDrawer visibility |
| `isInitialized` | `boolean` | `false` | Prevents localStorage race on mount |

## Key Functions

### `addToCart(product, quantity = 1)`

```typescript
const addToCart = useCallback((product: Product, quantity = 1) => {
  setItems((prev) => {
    const existing = prev.find((item) => item.product.id === product.id);
    if (existing) {
      return prev.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }
    return [...prev, { product, quantity }];
  });
  setIsOpen(true); // Automatically opens cart drawer
}, []);
```

**Behavior**:
- If product already in cart → increment quantity by `quantity` parameter
- If not in cart → push new CartItem
- **Always** opens the cart drawer after adding

**Edge Cases**:
| Input | Behavior |
|-------|----------|
| Product already in cart | Quantities are ADDED, not replaced |
| `quantity` not specified | Defaults to `1` |
| `quantity` exceeds stock | Does NOT check - UI should enforce |
| `quantity` is negative | Effectively removes (see `updateQuantity`) |

### `removeFromCart(productId)`

```typescript
const removeFromCart = useCallback((productId: string) => {
  setItems((prev) => prev.filter((item) => item.product.id !== productId));
}, []);
```

**Behavior**: Filters out item with matching `productId`

**Edge Cases**:
| Input | Behavior |
|-------|----------|
| `productId` not found | Silent no-op (no error) |
| `productId` is `null`/`undefined` | No item removed, no error |

### `updateQuantity(productId, quantity)`

```typescript
const updateQuantity = useCallback((productId: string, quantity: number) => {
  if (quantity <= 0) {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
    return;
  }
  setItems((prev) =>
    prev.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    )
  );
}, []);
```

**Behavior**:
| `quantity` value | Action |
|-----------------|--------|
| `<= 0` | Calls `removeFromCart(productId)` |
| `> 0` | Updates item quantity to exact value |
| `quantity` exceeds stock | Does NOT check |

### `clearCart()`

```typescript
const clearCart = useCallback(() => {
  setItems([]);
}, []);
```

Sets `items` to empty array `[]`. Called on successful order placement.

## Computed Values

### `cartTotal`

```typescript
const cartTotal = items.reduce(
  (sum, item) => sum + (item.product.price || 0) * item.quantity,
  0
);
```

- Falls back to `price = 0` if `product.price` is `undefined` or `null`
- Returns raw number (INR formatting happens in display layer)
- **Note**: Does not account for bulk discounts or shipping

### `itemCount`

```typescript
const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
```

Counts total quantity across all items (not distinct products).

## localStorage Persistence

### The `isInitialized` Flag (Race Condition Prevention)

```typescript
useEffect(() => {
  const stored = localStorage.getItem("cart");
  if (stored) {
    try {
      setItems(JSON.parse(stored));
    } catch (e) {
      console.error("Failed to parse cart from localStorage:", e);
    }
  }
  setIsInitialized(true); // CRITICAL: Signals state is ready
}, []);

useEffect(() => {
  if (isInitialized) {
    localStorage.setItem("cart", JSON.stringify(items));
  }
}, [items, isInitialized]);
```

**Why `isInitialized` is critical**:

1. On first render (`items = []`, `isInitialized = false`)
2. First `useEffect` runs: reads localStorage, sets `items`, sets `isInitialized = true`
3. Second `useEffect` NOW sees `isInitialized = true`, saves to localStorage
4. Without this flag: second `useEffect` would save empty cart on first render before localStorage is read

### Persistence Key-Value Map

| localStorage Key | Value | Trigger |
|-----------------|-------|---------|
| `"cart"` | `JSON.stringify(items)` | Every `items` change (after initialization) |

### Error Handling

```typescript
try {
  setItems(JSON.parse(stored));
} catch (e) {
  console.error("Failed to parse cart from localStorage:", e);
}
```

If JSON parsing fails (corrupted data), cart defaults to empty `[]`.

## Exports

| Export | Type | Description |
|--------|------|-------------|
| `CartProvider` | Component | Wraps app, provides cart context |
| `useCart` | Hook | Returns `CartContextType` |
| `CartItem` | Interface | Type for cart item objects |

## Hook Usage

```typescript
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
```

**Error if used outside provider**: Throws descriptive error message.

## Related Pages

- [[Overview]] - Project overview
- [[entities/components/CartDrawer]] - UI for cart display
- [[entities/components/ProductCard]] - Add to cart trigger
- [[entities/pages/CheckoutFlow]] - Cart leads to checkout
- [[entities/pages/ProductPages]] - Products page
- [[concepts/patterns/CartPersistence]] - Pattern explanation