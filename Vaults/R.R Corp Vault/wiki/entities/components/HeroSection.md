---
title: "HeroSection"
tags: [component, homepage, frontend]
created: 2026-05-24
source: "components/sections/HeroSection.tsx"
---

# HeroSection

## Purpose

Animated hero section on the homepage featuring parallax effects, floating molecule graphics, trust badges, and CTA buttons. Creates the primary visual impression for visitors.

## Location

`components/sections/HeroSection.tsx`

## Features

### Visual Elements
- Parallax scrolling effect
- Floating molecule SVGs (animated)
- Scroll progress bar at top
- Gradient text for heading

### Trust Badges
- "ISO Certified"
- "Quality Assured"
- "Global Shipping"

### CTAs
- Primary: "Explore Products" → /products
- Secondary: "Get Quote" → /inquiry

## Known Issues (Fixed)
- Changed `shadow-3xl` to `shadow-2xl` in a Framer Motion element - `shadow-3xl` is not a valid Tailwind class

## Related Pages

- [[entities/pages/HomePage]] - Parent page structure
- [[concepts/design-system/ColorSystem]] - Gradient colors used
- [[concepts/patterns/AnimationSystem]] - Framer Motion usage