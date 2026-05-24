---
title: "Breadcrumbs"
tags: [component, admin, navigation]
created: 2026-05-24
source: "components/admin/Breadcrumbs.tsx"
---

# Breadcrumbs

## Purpose

Navigation breadcrumb trail for admin pages. Shows path from home to current page.

## Location

`components/admin/Breadcrumbs.tsx`

## Props

```typescript
interface BreadcrumbsProps {
  items: { label: string; href?: string }[]
}
```

## Usage Example

```typescript
<Breadcrumbs items={[
  { label: "Admin", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Edit Product" }  // No href = current page, not clickable
]} />
```

## Rendering Logic

- Renders all items in horizontal flex row
- Separator: `/` character between items
- Last item (or items without href) rendered as plain text (not link)
- Items with href rendered as link

## Related Pages

- [[entities/pages/AdminDashboard]] - Used in admin sub-pages