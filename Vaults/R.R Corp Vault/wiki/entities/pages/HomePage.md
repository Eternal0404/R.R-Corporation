---
title: "HomePage"
tags: [page, customer, frontend]
created: 2026-05-24
updated: 2026-05-26
source: "app/page.tsx"
---

# HomePage

## Purpose

Main landing page for the R.R Corporation customer-facing store. Serves as the primary visual impression for visitors, showcasing the company, products, and value propositions through a series of section components.

## Location

`app/page.tsx`

## Architecture

**Server Component**: No `"use client"` directive - this is a pure Server Component that renders child sections. The sections themselves are Client Components for animations and interactivity.

## Component Hierarchy

```
HomePage (Server Component)
├── HeroSection (Client - animations, parallax, mouse tracking)
├── StatsSection (Client - animated counters)
├── FeaturedProducts (Client - data fetching)
├── WhyChooseUs (Client - staggered animations)
├── Testimonials (Client - carousel, auto-rotation)
└── CTABanner (Client - gradient CTA)
```

## Section Breakdown

### 1. HeroSection (`components/sections/HeroSection.tsx`)

**Lines**: 393

**Key Features**:
- **Parallax scroll progress bar** - Fixed at top, uses `useScroll` and `useTransform` from framer-motion
- **Mouse tracking** - Magnetic hover effect on CTAs using `useEffect` + `mousemove` listener
- **15 animated particles** - White dots that float with random trajectories
- **5 floating molecule elements** - Chemical formulas (C₆H₁₀O₅, NaCl, C₄₀H₅₆O₂, H₂O, CO₂) with floating animation
- **2 decorative SVG molecular structures** - Hexagon with rotating animation
- **5 animated background blobs** - `blur-3xl` divs with scale and position animations
- **Trust badges** - ISO 9001, Halal, Kosher with rotating icons
- **Grid pattern overlay** - `opacity-[0.03]` subtle grid
- **Scroll indicator** - Bouncing dot at bottom

**Animation Patterns**:
```typescript
// Scroll progress
const scaleX = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

// Magnetic effect
const handleMouseMove = (e: MouseEvent) => {
  const rect = containerRef.current.getBoundingClientRect();
  setMousePosition({
    x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
    y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
  });
};
```

**Visual Effects**:
- `bg-gradient-to-br from-primary via-primary to-secondary`
- `backdrop-blur-sm` on floating cards
- `shimmer-text` on gradient text
- 2MB hero image from picsum.photos

---

### 2. StatsSection (`components/sections/StatsSection.tsx`)

**Key Features**:
- **4 animated counters**: Years (10+), Products (50+), Happy Clients (200+), Countries (5)
- **useInView trigger** - Animates once when scrolled into view
- **50ms interval** - Counter increments every 50ms over ~2000ms (40 steps)

**Hardcoded Values** (not from database):
```typescript
const stats = [
  { label: "Years in Business", value: 10, suffix: "+", icon: "🏢" },
  { label: "Products", value: 50, suffix: "+", icon: "📦" },
  { label: "Happy Clients", value: 200, suffix: "+", icon: "😊" },
  { label: "Countries", value: 5, suffix: "", icon: "🌍" },
];
```

---

### 3. FeaturedProducts (`components/sections/FeaturedProducts.tsx`)

**Data Fetching**:
```typescript
const { data, error } = await supabase
  .from("products")
  .select("*, category:categories(name)")
  .eq("is_featured", true)
  .eq("is_active", true)
  .limit(4);
```

**Features**:
- 4-column grid (responsive: 1 → 2 → 4 columns)
- Skeleton loading state (4 placeholder cards)
- Hover animation: `hover:-translate-y-2 hover:shadow-2xl`
- Image zoom on hover: `group-hover:scale-110`
- Stock status badge
- "View Details" link to `/products/{slug}`

---

### 4. WhyChooseUs (`components/sections/WhyChooseUs.tsx`)

**Features Grid** (6 cards):
```typescript
const features = [
  { icon: Shield, title: "Premium Quality", description: "..." },
  { icon: Truck, title: "Reliable Delivery", description: "..." },
  { icon: DollarSign, title: "Competitive Pricing", description: "..." },
  { icon: Headphones, title: "Expert Support", description: "..." },
  { icon: Award, title: "Trusted Brands", description: "..." },
  { icon: Clock, title: "24/7 Availability", description: "..." },
];
```

**Animation**: Staggered `whileInView` with 0.1s delay per card

---

### 5. Testimonials (`components/sections/Testimonials.tsx`)

**Data Fetching**:
```typescript
const { data } = await supabase
  .from("testimonials")
  .select("id, name, company, role, content, rating")
  .eq("is_active", true)
  .order("display_order", { ascending: true });
```

**Fallback Data** (4 hardcoded testimonials):
- Rajesh Kumar, Fab Foods Pvt Ltd, Procurement Manager
- Priya Sharma, PharmaCo Industries, Quality Director
- Anil Mehta, NutriBlend Foods, Founder
- Sneha Patel, AquaFeeds India, Technical Manager

**Carousel Behavior**:
- Auto-rotation: Every 5 seconds via `setInterval`
- Manual: Previous/Next buttons
- Indicators: Dot pagination (wide pill for active, circle for inactive)
- `key={current}` forces re-render for exit animation

---

### 6. CTABanner (`components/sections/CTABanner.tsx`)

**Content**:
- "Ready to do business?" heading
- Partner description
- Two CTAs: "Request a Quote" → `/inquiry`, "Call Us Now" → `tel:+8801711699978`

**Gradient**: `bg-gradient-to-r from-primary to-secondary`

---

## SEO Metadata

Defined in `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "R.R Corporation | Trusted Chemical & Food Additive Distributor",
  description: "B2B distributor of food-grade chemicals...",
  keywords: ["Xanthan Gum", "Fufeng", "Cantaxanthin", "food additives", ...],
};
```

---

## Data Dependencies

| Section | Data Source | Query |
|---------|------------|-------|
| FeaturedProducts | Supabase `products` | `is_featured=true, is_active=true` |
| Testimonials | Supabase `testimonials` | `is_active=true` |

All other sections use hardcoded/static data.

---

## Performance Considerations

- **HeroSection**: Heavy animations (particles, mouse tracking) - may cause jank on low-end devices
- **FeaturedProducts**: Single query with join, cached at component level
- **Testimonials**: 4-item array, auto-rotation uses `setInterval` which is cleaned up on unmount

---

## Related Pages

- [[Overview]] - Project context
- [[entities/components/HeroSection]] - Hero animations
- [[entities/components/FeaturedProducts]] - Product grid
- [[entities/components/StatsSection]] - Animated counters
- [[entities/components/Testimonials]] - Customer reviews
- [[entities/components/WhyChooseUs]] - Features
- [[entities/components/CTABanner]] - CTA section
- [[entities/pages/ProductPages]] - Products page (link from FeaturedProducts)