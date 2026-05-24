---
title: "Navbar"
tags: [component, layout, frontend]
created: 2026-05-24
updated: 2026-05-26
source: "components/layout/Navbar.tsx"
---

# Navbar

## Purpose

Fixed-top navigation bar for customer-facing pages. Provides logo, navigation links, mobile menu with drawer, and "Request Quote" CTA button. Uses scroll position to toggle between transparent and solid backgrounds.

## Location

`components/layout/Navbar.tsx` (212 lines)

## Architecture

**Client Component**: Uses `"use client"` for:
- `useState` for scroll detection and mobile menu
- `useEffect` for scroll event listener
- `usePathname` for active route detection
- Framer Motion for mobile menu animations
- `AnimatePresence` for mobile menu transitions

## Navigation Links

```typescript
const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];
```

## State Variables

| Variable | Type | Initial | Purpose |
|----------|------|---------|---------|
| `isScrolled` | `boolean` | `false` | Toggles background/shadow on scroll |
| `isMobileMenuOpen` | `boolean` | `false` | Controls mobile drawer visibility |

## Scroll Behavior

```typescript
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20);
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
```

**Threshold**: `window.scrollY > 20`

**Before scroll** (`isScrolled = false`):
```css
bg-white
(no shadow)
```

**After scroll** (`isScrolled = true`):
```css
bg-white/90 backdrop-blur-xl shadow-lg shadow-gray-200/50
```

## Desktop Layout

```
┌─────────────────────────────────────────────────────────┐
│ [Top bar - gradient - hidden on mobile]                 │
│  Phone: +880 1711699978  •  Email: info@rrcorporation.com │
├─────────────────────────────────────────────────────────┤
│ [Main navbar]                                          │
│ Logo | Nav Links | [Request Quote CTA]                  │
└─────────────────────────────────────────────────────────┘
```

### Logo Component
```typescript
<Link href="/" className="group flex items-center gap-3">
  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg">
    <span className="text-xl font-bold text-white">R</span>
  </div>
  <div>
    <span className="text-xl font-bold text-primary">R.R</span>
    <span className="absolute -bottom-1 left-0 w-full text-[10px] text-muted-foreground">Corporation</span>
  </div>
</Link>
```

### Active Route Indicator
Uses Framer Motion's `layoutId` for shared element animation:
```typescript
<Link className={pathname === link.href ? "text-primary" : "text-gray-600"}>
  {pathname === link.href && (
    <motion.div layoutId="activeNav" className="absolute inset-0 rounded-lg bg-primary/10" />
  )}
  <span className="relative z-10">{link.name}</span>
</Link>
```

## Mobile Layout

### Trigger
```typescript
<button
  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
  className="rounded-xl bg-gray-100/80 p-2.5 text-gray-700 lg:hidden"
>
  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
</button>
```

### Mobile Menu (AnimatePresence)
```typescript
<motion.div
  initial={{ opacity: 0, height: 0 }}
  animate={{ opacity: 1, height: "auto" }}
  exit={{ opacity: 0, height: 0 }}
  transition={{ duration: 0.3 }}
  className="overflow-hidden bg-white/95 backdrop-blur-xl lg:hidden"
>
```

### Mobile Links Animation
Staggered entry with `delay: index * 0.05`:
```typescript
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: index * 0.05 }}
>
  <Link className={pathname === link.href ? "bg-primary/10 text-primary" : "text-gray-600"}>
    {link.name}
    <ChevronRight className="h-4 w-4" />
  </Link>
</motion.div>
```

## CTA Button Gradient

```typescript
<Link
  href="/inquiry"
  className="bg-gradient-to-r from-accent to-amber-500 text-accent-foreground"
>
  Request Quote
</Link>
```

**Animation**: Gradient shimmer on hover via `translate-x-full` → `translate-x-0`

## Top Bar (Desktop Only)

Hidden on mobile (`hidden lg:block`):
```typescript
<div className="bg-gradient-to-r from-primary via-primary/95 to-secondary">
  <div className="flex items-center justify-between px-4 py-2">
    <div className="flex items-center gap-6 text-sm text-white/90">
      <span><Phone /> +880 1711699978</span>
      <span><Mail /> info@rrcorporation.com</span>
    </div>
    <span>Available 24/7</span>
  </div>
</div>
```

## Route Change Behavior

Mobile menu closes on route change:
```typescript
useEffect(() => {
  setIsMobileMenuOpen(false);
}, [pathname]);
```

## Related Pages

- [[entities/components/Footer]] - Footer companion
- [[entities/pages/HomePage]] - Where navbar appears
- [[concepts/design-system/ColorSystem]] - Gradient colors used