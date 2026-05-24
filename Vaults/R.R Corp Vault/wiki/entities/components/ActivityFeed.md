---
title: "ActivityFeed"
tags: [component, admin, dashboard]
created: 2026-05-24
source: "components/admin/ActivityFeed.tsx"
---

# ActivityFeed

## Purpose

Activity timeline component for admin dashboard. Groups recent events by date and includes charts for order status distribution.

## Location

`components/admin/ActivityFeed.tsx`

## Exports

| Export | Purpose |
|---------|---------|
| `ActivityFeed` | Main component showing grouped activity timeline |
| `DonutChart` | SVG donut chart for order status distribution |
| `ProgressBar` | Fulfillment progress bar (Received → Delivered) |

## ActivityFeed Component

### Props
```typescript
interface ActivityFeedProps {
  orders: Order[]
  inquiries: Inquiry[]
}
```

### Grouping Logic
```typescript
const groupByDate = (items: Activity[]) => {
  const today = startOfDay(new Date())
  const yesterday = startOfDay(subDays(today, 1))
  const thisWeek = startOfDay(subDays(today, 7))
  // Returns: { today: [...], yesterday: [...], thisWeek: [...], earlier: [...] }
}
```

### Activity Item Structure
```typescript
interface Activity {
  id: string
  type: "new_order" | "inquiry" | "product_added" | "customer_added" | "order_delivered" | "low_stock"
  title: string
  description?: string
  timestamp: Date
  metadata?: Record<string, any>
}
```

### ActivityConfig Mapping
```typescript
const activityConfig: Record<ActivityType, { icon: LucideIcon, color: string, bgColor: string }>
```

| Type | Icon | Color |
|------|------|-------|
| `new_order` | ShoppingCart | blue |
| `inquiry` | MessageSquare | purple |
| `product_added` | Package | green |
| `customer_added` | UserPlus | teal |
| `order_delivered` | CheckCircle | green |
| `low_stock` | AlertTriangle | amber |

## DonutChart Component

### Props
```typescript
interface DonutChartProps {
  data: { name: string, value: number, color: string }[]
  size?: number       // Default 120
  strokeWidth?: number // Default 24
}
```

SVG-based donut with centered label showing total.

### Order Status Colors
```typescript
const statusColors: Record<string, string> = {
  received: "#3B82F6",     // blue
  processing: "#8B5CF6",   // purple
  shipped: "#F59E0B",       // amber
  delivered: "#10B981",    // green
  cancelled: "#EF4444"     // red
}
```

## ProgressBar Component

### Props
```typescript
interface ProgressBarProps {
  received: number
  processing: number
  shipped: number
  delivered: number
}
```

Shows fulfillment pipeline: Received → Processing → Shipped → Delivered

## Related Pages

- [[entities/pages/AdminDashboard]] - Parent dashboard using this component
- [[sources/database-schema]] - orders and inquiries tables