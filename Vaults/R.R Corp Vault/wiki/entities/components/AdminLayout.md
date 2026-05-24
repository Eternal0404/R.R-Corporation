---
title: "AdminLayout"
tags: [component, layout, admin]
created: 2026-05-24
source: "components/layout/AdminLayout.tsx"
---

# AdminLayout

## Purpose

Admin panel sidebar + header layout component. Provides collapsible sidebar navigation for desktop and mobile drawer for mobile.

## Location

`components/layout/AdminLayout.tsx`

## Props

```typescript
interface AdminLayoutProps {
  children: React.ReactNode
}
```

## Structure

```
AdminLayout
├── Header (fixed, full width)
│   ├── Logo + "Admin" text
│   ├── Mobile menu toggle (hamburger)
│   ├── Notifications icon
│   └── User avatar (from email first letter)
├── Sidebar (left side)
│   ├── Nav links with icons
│   └── Collapse toggle
└── Main Content Area
    └── {children}
```

## Sidebar States

### Desktop (md+)
- **Expanded**: 256px width, full labels
- **Collapsed**: 64px width, icons only
- Toggle persists via `localStorage.setItem('sidebar-collapsed', collapsed)`

### Mobile (<md)
- Hidden by default
- Overlay drawer slides in from left
- Backdrop closes drawer on click

## State Variables

| Variable | Type | Purpose |
|----------|------|---------|
| `sidebarOpen` | `boolean` | Desktop sidebar collapsed state |
| `mobileOpen` | `boolean` | Mobile drawer open state |

## Admin Navigation Links

```typescript
const adminLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingCart, label: "Orders" },
  { href: "/admin/customers", icon: Users, label: "Customers" },
  { href: "/admin/inquiries", icon: MessageSquare, label: "Inquiries" },
  { href: "/admin/inventory", icon: Warehouse, label: "Inventory" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]
```

**Missing**: Link for `/admin/testimonials` visible in code but not in adminLinks array above - testimonials likely uses a different navigation or is accessed differently.

## Active Route Detection

Uses `usePathname()` to determine active link:
```typescript
const pathname = usePathname()
const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')
```

## Header Behavior

- **Desktop**: Hidden (sidebar visible)
- **Mobile**: Shows hamburger menu button → triggers mobile drawer

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/AdminDashboard]] - Dashboard page using this layout
- [[entities/components/Middleware]] - Auth protection