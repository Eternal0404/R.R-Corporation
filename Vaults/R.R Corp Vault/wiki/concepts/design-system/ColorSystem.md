---
title: "ColorSystem"
tags: [concept, design-system, frontend]
created: 2026-05-24
source: "tailwind.config.ts"
---

# Color System

## Definition

Project-wide color palette defined in Tailwind config. Uses semantic naming for primary, secondary, and accent colors.

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#1E40AF` (blue-800) | Buttons, links, CTAs, headers |
| `secondary` | `#0F766E` (teal-700) | Gradients, accents, secondary CTAs |
| `accent` | `#F59E0B` (amber-500) | Highlights, badges, notifications |
| `destructive` | `#EF4444` (red-500) | Error states, delete actions |

## Usage in Code

```tsx
// Tailwind classes
<button className="bg-primary text-white">Primary Button</button>
<div className="bg-secondary">Secondary</div>
<span className="text-accent">Accent text</span>
<p className="text-destructive">Error message</p>

// CSS variables (in globals.css)
--primary: #1E40AF;
--secondary: #0F766E;
```

## Gradient Usage

Hero and CTAs use primary-to-secondary gradient:
```tsx
<div className="bg-gradient-to-r from-primary to-secondary">
```

## Semantic Colors

| Purpose | Color |
|---------|-------|
| Success | green-500/600 |
| Warning | amber-500 |
| Error | red-500 |
| Info | blue-500 |

Stock status badges use these:
- In Stock → green (success)
- Low Stock → amber (warning)
- Out of Stock → red (error)

## Related Pages

- [[Overview]] - Project context
- [[entities/components/HeroSection]] - Uses gradient
- [[entities/components/ProductCard]] - Stock badges use semantic colors