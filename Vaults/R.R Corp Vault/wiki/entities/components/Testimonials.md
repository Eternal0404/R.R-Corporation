---
title: "Testimonials"
tags: [component, homepage, sections]
created: 2026-05-24
source: "components/sections/Testimonials.tsx"
---

# Testimonials

## Purpose

Customer testimonials carousel with auto-rotation. Data-driven with fallback to hardcoded testimonials if DB is empty.

## Location

`components/sections/Testimonials.tsx`

## Data Fetching

```typescript
const { data: testimonials, error } = await supabase
  .from("testimonials")
  .select("id, name, company, role, content, rating")
  .eq("is_active", true)
  .order("display_order", { ascending: true })
```

## Fallback Data (Hardcoded)

```typescript
const defaultTestimonials = [
  {
    name: "Rajesh Kumar",
    company: "Fab Foods",
    role: "Procurement Manager",
    content: "...",
    rating: 5
  },
  {
    name: "Priya Sharma",
    company: "PharmaCo",
    role: "Quality Assurance Head",
    content: "...",
    rating: 5
  },
  {
    name: "Anil Mehta",
    company: "NutriBlend",
    role: "Founder",
    content: "...",
    rating: 5
  },
  {
    name: "Sneha Patel",
    company: "AquaFeeds",
    role: "Operations Director",
    content: "...",
    rating: 5
  },
]
```

Used when: DB returns empty or error

## Carousel Behavior

- **Auto-rotation**: Every 5 seconds via `useEffect`
- **Manual controls**: Previous/Next buttons
- **Indicators**: Dot pagination (shows current slide)

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, 5000)
  return () => clearInterval(interval)
}, [testimonials.length])
```

- Resets interval when testimonials change
- Cleanup on unmount

## Display Elements

- Quote icon
- Star rating (1-5 filled stars)
- Content text (truncated if > 200 chars via `truncateText`)
- Person name, company, role

## Related Pages

- [[entities/pages/HomePage]] - Parent page that includes this section
- [[sources/database-schema]] - testimonials table schema