---
title: "StatsSection"
tags: [component, homepage, sections]
created: 2026-05-24
source: "components/sections/StatsSection.tsx"
---

# StatsSection

## Purpose

Animated statistics counter section displaying company metrics. Numbers animate (count up) when scrolled into view.

## Location

`components/sections/StatsSection.tsx`

## Stats Data

```typescript
const stats = [
  { label: "Years in Business", value: 10, suffix: "+", icon: "🏢" },
  { label: "Products", value: 50, suffix: "+", icon: "📦" },
  { label: "Happy Clients", value: 200, suffix: "+", icon: "😊" },
  { label: "Countries", value: 5, suffix: "", icon: "🌍" },
]
```

**Note**: All values are hardcoded - not fetched from database.

## Animation Behavior

### AnimatedCounter Component
- Uses `useInView` from Framer Motion to detect when visible
- On first view: starts interval that increments counter every 50ms
- Animation completes in ~2000ms (40 steps * 50ms)
- `decimalPlaces: 0` - no decimals

### Trigger
- Uses `once: true` - only animates once, not on re-scroll

## Related Pages

- [[entities/pages/HomePage]] - Parent page that includes this section
- [[concepts/patterns/AnimationSystem]] - Framer Motion usage patterns