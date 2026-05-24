---
title: "StatsCard"
tags: [component, admin, dashboard]
created: 2026-05-24
source: "components/admin/StatsCard.tsx"
---

# StatsCard

## Purpose

Reusable metric display card for admin dashboard. Shows value, optional trend change, optional sparkline chart.

## Location

`components/admin/StatsCard.tsx`

## Props

```typescript
interface StatsCardProps {
  title: string                           // Card label
  value: string | number                  // Metric value
  change?: number                          // Percentage change (positive or negative)
  changeLabel?: string                     // e.g., "vs last month"
  icon: LucideIcon                         // Lucide icon component
  iconColor?: string                       // Tailwind color class (e.g., "text-blue-600")
  sparklineData?: SparklinePoint[]         // Optional mini chart data
}

interface SparklinePoint {
  value: number
  timestamp?: number
}
```

## Sparkline Chart

SVG-based mini line chart showing trend:
- Width: 80px, Height: 24px
- Blue fill area under line
- No axes or labels
- `sparklineData` is array of `{ value: number }`

## Trend Indicator

| Scenario | Icon | Color |
|----------|------|-------|
| `change > 0` | TrendingUp | green |
| `change < 0` | TrendingDown | red |
| `change === 0` | No icon shown |

## Related Pages

- [[entities/pages/AdminDashboard]] - Uses this component for stats display