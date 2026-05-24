---
title: "WhyChooseUs"
tags: [component, homepage, sections]
created: 2026-05-24
source: "components/sections/WhyChooseUs.tsx"
---

# WhyChooseUs

## Purpose

Features grid showcasing company strengths/value propositions.

## Location

`components/sections/WhyChooseUs.tsx`

## Features Data

```typescript
const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Our products meet the highest international standards and certifications."
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Fast and dependable shipping to your location, worldwide."
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description: "Best market prices with flexible payment options."
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Our knowledgeable team is ready to assist you with any inquiries."
  },
  {
    icon: Award,
    title: "Trusted Brands",
    description: "We partner with industry-leading manufacturers and brands."
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "We're always here to help, whenever you need us."
  },
]
```

**Icons**: Shield, Truck, DollarSign, Headphones, Award, Clock (all from Lucide)

## Animation

```typescript
whileInView={{
  opacity: 1,
  y: 0,
  transition: { duration: 0.5, delay: index * 0.1 }
}}
initial={{ opacity: 0, y: 20 }}
viewport={{ once: true }}
```

Staggered fade-in from bottom: each card delays 0.1s more than previous.

## Related Pages

- [[entities/pages/HomePage]] - Parent page that includes this section