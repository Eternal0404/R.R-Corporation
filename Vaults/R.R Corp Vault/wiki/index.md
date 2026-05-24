---
title: "Wiki Index"
tags: [meta, index]
created: 2026-05-24
updated: 2026-05-26
---

# Index

## Entities

### Pages
- [[entities/pages/HomePage]] - Homepage (6 sections: Hero, Stats, Featured, WhyChooseUs, Testimonials, CTA)
- [[entities/pages/ProductPages]] - Product listing + detail pages with search/filter
- [[entities/pages/CheckoutFlow]] - Multi-step checkout + inquiry wizard
- [[entities/pages/AuthPages]] - Login, register, forgot-password
- [[entities/pages/AdminDashboard]] - Admin dashboard (753 lines, Recharts, real DB metrics)

### Components

#### Layout Components
- [[entities/components/Navbar]] - Fixed navigation with mobile drawer
- [[entities/components/Footer]] - Footer with links
- [[entities/components/AdminLayout]] - Collapsible admin sidebar (256px expanded / 64px collapsed)

#### Product Components
- [[entities/components/ProductCard]] - Product grid card (399 lines, wishlist, compare, quick-add)
- [[entities/components/CartDrawer]] - Slide-in cart drawer with quantity controls
- [[entities/components/InquiryForm]] - Quote request sidebar form

#### Section Components
- [[entities/components/HeroSection]] - Parallax hero (393 lines, 15 particles, 5 molecules, mouse tracking)
- [[entities/components/StatsSection]] - Animated counters (hardcoded values: 10+ years, 50+ products, 200+ clients, 5 countries)
- [[entities/components/FeaturedProducts]] - 4-product featured grid from DB
- [[entities/components/WhyChooseUs]] - 6-card features grid with staggered animations
- [[entities/components/Testimonials]] - Auto-rotating carousel (5s interval, fallback data)
- [[entities/components/CTABanner]] - Gradient CTA banner (phone: +880 1711699978)

#### Admin Components
- [[entities/components/AdminLayout]] - Sidebar layout (collapsible)
- [[entities/admin/StatsCard]] - Stats card with sparkline
- [[entities/admin/ActivityFeed]] - Activity timeline
- [[entities/admin/Breadcrumbs]] - Admin breadcrumbs
- [[entities/admin/StatsCard]] - Individual stat display

#### State Management
- [[entities/components/CartContext]] - Cart state (localStorage + isInitialized race prevention)
- [[entities/components/AuthLibrary]] - Auth utilities (38 temp mail domains)
- [[entities/components/Middleware]] - Route protection (Supabase SSR)
- [[entities/components/ChatBot]] - AI chatbot (892 lines, 18 topics, Puter.js, sound effects)

## Concepts

### Architecture
- [[concepts/architecture/ServerClientSplit]] - Next.js 14 App Router pattern
- [[concepts/architecture/RouteProtection]] - Middleware auth pattern

### Design System
- [[concepts/design-system/ColorSystem]] - Primary (#1E40AF), Secondary (#0F766E), Accent (#F59E0B)
- [[concepts/design-system/Typography]] - Inter font family

### Patterns
- [[concepts/patterns/CartPersistence]] - localStorage cart with Context + isInitialized flag
- [[concepts/patterns/MultiStepForms]] - Wizard pattern (checkout: cart→info→review, inquiry: info→products→review)
- [[concepts/patterns/TempEmailBlocking]] - 38 disposable email domains blocked (uses includes() not endsWith())
- [[concepts/patterns/SearchDebouncing]] - useDeferredValue for search performance

### Audit
- [[concepts/audit/AuditFindings-May2026]] - May 2026 multi-agent audit: 90+ issues, 22 high/critical, 13 fixes applied

## Sources

### Database
- [[sources/database-schema]] - Full PostgreSQL schema (11 tables, 3 functions, 14 indexes)
- [[sources/DatabaseFunctions]] - Stored procedures (generate_order_number [RACE CONDITION], decrement_stock [safe], generate_inquiry_number [RACE CONDITION])
- [[sources/types]] - All TypeScript interfaces (Product, Order, Customer, Inquiry, etc.)
- [[sources/utils]] - Utility functions (cn, formatCurrency, formatDate, getStockStatus, debounce)

### Dependencies
- [[sources/dependencies]] - package.json (Next.js 14, Supabase, framer-motion, recharts, etc.)
- [[sources/supabase-client]] - Supabase client setup (lib/supabase.ts)
- [[sources/storage]] - LocalStorage utilities