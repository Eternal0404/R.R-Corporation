---
title: "AdminDashboard"
tags: [page, admin, frontend]
created: 2026-05-24
source: "app/admin/"
---

# AdminDashboard

## Purpose

Full admin dashboard with stats, charts, activity feed, and navigation to all admin sub-pages.

## Location

`app/admin/page.tsx`

## Layout

Uses `AdminLayout.tsx` which provides:
- Collapsible sidebar with icon navigation
- Top bar with notifications
- Mobile drawer for responsive nav

## Sidebar Navigation

| Icon | Route | Purpose |
|------|-------|---------|
| LayoutDashboard | `/admin` | Dashboard |
| Package | `/admin/products` | Product management |
| ShoppingCart | `/admin/orders` | Order management |
| Users | `/admin/customers` | Customer management |
| MessageSquare | `/admin/inquiries` | Inquiry management |
| Archive | `/admin/inventory` | Inventory tracking |
| BarChart3 | `/admin/analytics` | Analytics |
| Star | `/admin/testimonials` | Testimonial CRUD |
| Settings | `/admin/settings` | Settings |

Admin email: `raiyanetharyt04@gmail.com` (hardcoded)

## Dashboard Widgets

### Stats Cards
- Total Products
- Total Orders
- Total Customers
- Pending Inquiries

Each with sparkline chart and trend indicator (↑/↓ vs last month).

### Charts (Recharts)
- **Revenue Overview** - Line chart showing monthly revenue (last 6 months)
- **Order Status Distribution** - Donut chart (received/processing/shipped/delivered/cancelled)
- **Recent Activity** - Timeline of orders and inquiries

### Activity Feed
- Shows recent orders and inquiries
- Status badges
- Relative timestamps ("2 hours ago")

## Data Fetching

```typescript
// Fetches in parallel
const { products } = await supabase.from("products").select("id, price, stock_quantity");
const { orders } = await supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(5);
const { customers } = await supabase.from("customers").select("id, created_at");
const { inquiries } = await supabase.from("inquiries").select("*").eq("status", "pending");
```

## Related Pages

- [[Overview]] - Project context
- [[entities/components/AdminLayout]] - Layout component
- [[sources/database-schema]] - Database tables queried