---
title: "ServerClientSplit"
tags: [concept, architecture, nextjs]
created: 2026-05-24
---

# Server/Client Component Split

## Definition

Next.js 14 App Router defaults to React Server Components. Interactive elements (forms, animations, state) require Client Components marked with `"use client"`.

## Implementation in This Project

### Server Components (Default)
```tsx
// app/page.tsx - no directive needed
export default function HomePage() {
  return <div>...</div>;
}
```

### Client Components (Explicit)
```tsx
// components/products/CartDrawer.tsx
"use client";

import { useState } from "react";
// ...
```

### Context Providers (Always Client)
```tsx
// lib/cart-context.tsx
"use client";

export function CartProvider({ children }) {
  // useState, useEffect allowed here
}
```

## Why This Architecture

1. **Performance** - Server components reduce JS bundle (no client-side hydration for static content)
2. **SEO** - Server-rendered content visible to crawlers
3. **Security** - Sensitive operations (auth check, DB queries) happen server-side
4. **User Experience** - Interactive elements still client-side (cart, forms, animations)

## Pattern in R.R Corporation

| File | Type | Reason |
|------|------|--------|
| `app/page.tsx` | Server | Static homepage, data fetched at build/request |
| `components/sections/HeroSection.tsx` | Client | Framer Motion animations |
| `lib/cart-context.tsx` | Client | React Context requires client |
| `components/products/CartDrawer.tsx` | Client | State (open/close), animations |
| `app/admin/page.tsx` | Client | useEffect for data fetching, state |

## When to Use Client Component

- Uses `useState`, `useEffect`, `useContext`
- Has event handlers (onClick, onChange)
- Uses Framer Motion or animations
- Is a Context Provider
- Needs browser APIs

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/AdminDashboard]] - Client component data fetching pattern
- [[concepts/patterns/CartPersistence]] - Client-side state management