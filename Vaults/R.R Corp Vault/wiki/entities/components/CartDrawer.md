---
title: "CartDrawer"
tags: [component, commerce, frontend]
created: 2026-05-24
updated: 2026-05-26
source: "components/products/CartDrawer.tsx"
---

# CartDrawer

## Purpose

Slide-in drawer that displays current cart contents, allows quantity adjustment, and provides checkout CTA. Persists via localStorage through CartContext. Acts as the primary cart review interface for the e-commerce flow.

## Location

`components/products/CartDrawer.tsx` (154 lines)

## Architecture

**Client Component**: Uses `"use client"` directive for:
- Framer Motion animations (`motion`, `AnimatePresence`)
- `useCart()` hook from CartContext
- Event handlers for quantity and remove actions

## Visual Structure

```
Overlay (backdrop-blur-sm, bg-black/40)
  └── Drawer (right-aligned, max-w-md)
        ├── Header
        │     ├── Logo + Title ("Your Cart")
        │     ├── Item count badge
        │     └── Close button (X icon)
        │
        ├── Scrollable Items List
        │     └── Empty State (if no items)
        │     └── CartItem[] (if items)
        │
        └── Footer (if items exist)
              ├── Subtotal display
              ├── Checkout button
              └── Clear Cart button
```

## State Management

Uses `useCart()` hook:
```typescript
const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
```

| State | Type | Source |
|-------|------|---------|
| `items` | `CartItem[]` | CartContext |
| `isOpen` | `boolean` | CartContext |
| `setIsOpen` | `(open: boolean) => void` | CartContext |
| `removeFromCart` | `(productId: string) => void` | CartContext |
| `updateQuantity` | `(productId: string, quantity: number) => void` | CartContext |
| `cartTotal` | `number` | CartContext |
| `clearCart` | `() => void` | CartContext |

## Animation Patterns

### Overlay Animation
```typescript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.3 }}
  className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
/>
```

### Drawer Slide-in
```typescript
<motion.div
  initial={{ x: "100%" }}
  animate={{ x: 0 }}
  exit={{ x: "100%" }}
  transition={{ type: "spring", damping: 30, stiffness: 300 }}
  className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white/95 backdrop-blur-xl shadow-2xl"
/>
```

**Spring Settings**:
- `damping: 30` - Moderate damping (slightly bouncy)
- `stiffness: 300` - Firm resistance

## CartItem Display

Each item renders:
```typescript
<img src={item.product.image_url || "https://picsum.photos/seed/cart/200/200"} />
<h3>{item.product.name}</h3>
<p>{item.product.pack_size} • {item.product.unit}</p>
```

**Quantity Controls**:
```typescript
<button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>-</button>
<span>{item.quantity}</span>
<button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
<button onClick={() => removeFromCart(item.product.id)}>Remove</button>
```

**Line Total**:
```typescript
{formatCurrency((item.product.price || 0) * item.quantity)}
```

## Empty State

Shown when `items.length === 0`:
```typescript
<div className="flex h-full flex-col items-center justify-center text-center">
  <ShoppingBag className="h-8 w-8 text-gray-400" />
  <h3>Your cart is empty</h3>
  <p>Add some products to get started</p>
  <Link href="/products">Browse Products</Link>
</div>
```

## Footer Section

Only renders when `items.length > 0`:

```typescript
<div className="border-t border-gray-200/50 bg-white/80 px-6 py-4 backdrop-blur-md">
  <div className="mb-4 flex items-center justify-between">
    <span className="text-gray-600">Subtotal</span>
    <span className="text-xl font-bold text-gray-900">
      {formatCurrency(cartTotal)}
    </span>
  </div>
  <Link href="/checkout" className="block w-full rounded-xl bg-gradient-to-r from-primary to-secondary py-3.5 text-center text-base font-semibold text-white">
    Proceed to Checkout
  </Link>
  <button onClick={clearCart} className="block w-full rounded-xl border border-gray-200 py-2.5 text-center text-sm font-medium text-gray-600">
    Clear Cart
  </button>
</div>
```

## Known Issues

### Layout Prop Removed
Previously had `layout` prop on Framer Motion elements that caused unnecessary re-renders. This was identified in code audit and removed.

### No Stock Validation
CartDrawer does not check if quantity exceeds available stock. Users can add more items than available.

## Related Pages

- [[Overview]] - Project overview
- [[entities/components/ProductCard]] - Add to cart trigger
- [[entities/components/CartContext]] - Cart state management
- [[entities/pages/CheckoutFlow]] - Checkout flow
- [[concepts/patterns/CartPersistence]] - localStorage persistence pattern