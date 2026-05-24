---
title: "Overview"
tags: [meta, project, architecture]
created: 2026-05-24
updated: 2026-05-26
---

# R.R Corporation - Project Overview

## Project Definition

**R.R Corporation** is a B2B e-commerce platform for chemical and food additive products, built with **Next.js 14 (App Router)** and **Supabase** (PostgreSQL + Auth). The platform serves as a digital storefront for a Bangladesh-based chemical distribution company specializing in food-grade additives, pharmaceuticals, and industrial chemicals.

**Key Business Model**: Sells bulk chemical products (Xanthan Gum, Cantaxanthin) to food manufacturers, pharmaceutical companies, and industrial buyers. Pricing is primarily quote-based (not fixed prices).

---

## Technology Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | ^14.2.0 | React framework with App Router |
| **React** | ^18.3.0 | UI library |
| **TypeScript** | ^5.5.0 | Type safety |

### Database & Authentication
| Technology | Version | Purpose |
|------------|---------|---------|
| **Supabase** | ^2.45.0 | PostgreSQL database + auth |
| `@supabase/supabase-js` | ^2.45.0 | Supabase JavaScript client |
| `@supabase/auth-helpers-nextjs` | ^0.15.0 | Auth helpers |
| `@supabase/ssr` | ^0.10.3 | Server-side rendering support |

### UI & Animation
| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | ^3.4.0 | Utility-first CSS framework |
| **framer-motion** | ^11.0.0 | Animations and transitions |
| **lucide-react** | ^0.400.0 | Icon library |
| **@radix-ui/** | ^1.1.0+ | UI primitives (Dialog, Toast) |

### Forms & Validation
| Technology | Version | Purpose |
|------------|---------|---------|
| **react-hook-form** | ^7.52.0 | Form state management |
| **@hookform/resolvers** | ^3.9.0 | Form validation resolvers |
| **zod** | ^3.23.0 | Schema validation |

### Charts & Data Visualization
| Technology | Version | Purpose |
|------------|---------|---------|
| **recharts** | ^2.12.0 | Admin dashboard charts (Line, Bar, Donut) |

### External Services
| Technology | Purpose |
|------------|---------|
| **Puter.js** (CDN) | Client-side AI for chatbot (loaded in `app/layout.tsx`) |

---

## Project Directory Structure

```
R.R Corporation/
├── app/                              # Next.js 14 App Router pages
│   ├── page.tsx                      # Homepage (Server Component)
│   ├── layout.tsx                    # Root layout (providers, metadata)
│   ├── not-found.tsx                 # 404 page
│   │
│   ├── products/
│   │   ├── page.tsx                 # Product listing (Client - useDeferredValue search)
│   │   ├── [slug]/page.tsx          # Product detail (Client - tabs, quantity)
│   │   └── loading.tsx             # Products loading skeleton
│   │
│   ├── checkout/
│   │   ├── page.tsx                # 3-step checkout (cart → info → review)
│   │   └── success/page.tsx        # Order confirmation
│   │
│   ├── inquiry/
│   │   └── page.tsx                # 3-step quote request wizard
│   │
│   ├── auth/
│   │   ├── login/page.tsx           # Email/password login
│   │   ├── register/page.tsx       # Registration with profile creation
│   │   ├── forgot-password/page.tsx
│   │   └── layout.tsx               # Auth pages layout
│   │
│   ├── admin/                       # Admin dashboard (protected)
│   │   ├── page.tsx                # Main dashboard (753 lines, Recharts)
│   │   ├── products/page.tsx       # Product CRUD
│   │   ├── orders/page.tsx         # Order management
│   │   ├── customers/page.tsx       # Customer management
│   │   ├── inquiries/page.tsx        # Inquiry management
│   │   ├── inventory/page.tsx       # Inventory tracking
│   │   ├── analytics/
│   │   │   ├── page.tsx            # Analytics overview
│   │   │   └── visitors/page.tsx    # Visitor analytics
│   │   ├── testimonials/page.tsx   # Testimonial CRUD
│   │   └── settings/page.tsx        # Admin settings
│   │
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── faq/page.tsx
│   ├── terms/page.tsx
│   ├── privacy/page.tsx
│   ├── cookies/page.tsx
│   └── shipping/page.tsx
│
├── components/
│   ├── ai/
│   │   └── ChatBot.tsx             # 892-line AI chatbot (18 knowledge topics)
│   │
│   ├── layout/
│   │   ├── Navbar.tsx              # Fixed nav with mobile drawer (212 lines)
│   │   ├── Footer.tsx              # 4-column footer with social links (182 lines)
│   │   └── AdminLayout.tsx        # Collapsible admin sidebar
│   │
│   ├── products/
│   │   ├── ProductCard.tsx         # Product grid card (399 lines)
│   │   ├── CartDrawer.tsx          # Slide-in cart drawer (154 lines)
│   │   ├── InquiryForm.tsx        # Quote request form
│   │   └── ProductForm.tsx         # Admin product form
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx         # Parallax hero (393 lines)
│   │   ├── StatsSection.tsx        # Animated counters
│   │   ├── FeaturedProducts.tsx    # 4-product grid
│   │   ├── WhyChooseUs.tsx         # 6-card features
│   │   ├── Testimonials.tsx        # Auto-rotating carousel
│   │   └── CTABanner.tsx           # CTA section
│   │
│   ├── admin/
│   │   ├── StatsCard.tsx           # Admin stat card with sparkline
│   │   ├── ActivityFeed.tsx        # Activity timeline + donut chart
│   │   └── Breadcrumbs.tsx        # Admin breadcrumbs
│   │
│   └── ui/
│       ├── toast.tsx               # Toast component
│       ├── toaster.tsx             # Toast container
│       └── use-toast.ts            # Toast hook
│
├── lib/
│   ├── supabase.ts                 # Supabase client + generators (55 lines)
│   ├── supabase-auth.tsx           # Auth context provider (50 lines)
│   ├── auth.ts                     # Temp email blocking (38 domains, 55 lines)
│   ├── cart-context.tsx            # Cart state management (115 lines)
│   ├── utils.ts                    # Utility functions (81 lines)
│   └── storage.ts                  # LocalStorage helpers
│
├── types/
│   └── index.ts                    # TypeScript interfaces (211 lines)
│
├── middleware.ts                    # Route protection (73 lines)
├── middleware.ts
├── tailwind.config.ts
└── supabase/
    └── schema.sql                  # Database schema (368 lines)
```

---

## Core Features

### Customer-Facing Features

| Feature | Implementation | Key Files |
|---------|---------------|----------|
| Product catalog | Supabase queries with category filtering | `app/products/page.tsx` |
| Product details | Dynamic routes with specs/applications/certs tabs | `app/products/[slug]/page.tsx` |
| Shopping cart | localStorage + Context, persists across sessions | `lib/cart-context.tsx` |
| Cart drawer | Framer Motion slide-in, quantity controls | `components/products/CartDrawer.tsx` |
| Checkout | 3-step wizard (cart review → customer info → review/submit) | `app/checkout/page.tsx` |
| Quote requests | Multi-step inquiry wizard | `app/inquiry/page.tsx` |
| AI chatbot | 18-topic knowledge base, Puter.js AI, sounds | `components/ai/ChatBot.tsx` |
| Search | `useDeferredValue` for debounced filtering | `app/products/page.tsx` |

### Admin Dashboard Features

| Feature | Implementation | Key Files |
|---------|---------------|----------|
| Dashboard metrics | Real DB queries, customer retention, top product | `app/admin/page.tsx` |
| Revenue charts | Recharts LineChart (orders + revenue over time) | `app/admin/page.tsx` |
| Order status | DonutChart showing status distribution | `components/admin/ActivityFeed.tsx` |
| Activity feed | Timeline of recent orders and inquiries | `components/admin/ActivityFeed.tsx` |
| Low stock alerts | Products where `stock_quantity <= low_stock_threshold` | `app/admin/page.tsx` |
| Product management | CRUD operations | `app/admin/products/page.tsx` |
| Order management | Status updates workflow | `app/admin/orders/page.tsx` |
| Customer management | Customer list with segment badges | `app/admin/customers/page.tsx` |
| Inquiry management | Status workflow (pending→in_review→quoted→converted→closed) | `app/admin/inquiries/page.tsx` |
| Testimonial CRUD | Enable/disable customer reviews | `app/admin/testimonials/page.tsx` |

### Authentication & Security

| Feature | Implementation | Key Files |
|---------|---------------|----------|
| User registration | Supabase auth + temp email blocking | `app/auth/register/page.tsx` |
| User login | Email/password with remember me | `app/auth/login/page.tsx` |
| Admin access | Single admin email check | `middleware.ts` |
| Route protection | Middleware auth on all routes | `middleware.ts` |
| Temp email blocking | 38 domains rejected | `lib/auth.ts` |

---

## Database Schema (11 Tables)

### E-commerce Tables

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `products` | Product catalog | `name`, `slug`, `brand`, `category_id`, `price` (nullable), `stock_quantity`, `is_featured`, `is_active`, `specifications` (JSONB), `applications` (TEXT[]), `certifications` (TEXT[]) |
| `categories` | Product categories | `name`, `slug` |
| `orders` | Customer orders | `order_number` (RRC-YYYY-NNNN), `customer_id`, `status`, `total_amount` |
| `order_items` | Line items per order | `order_id`, `product_id`, `quantity`, `unit_price`, `total_price` |
| `customers` | Business customers | `company_name`, `contact_person`, `email`, `gst_number`, `segment` (new/regular/vip) |

### Inquiry Tables

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `inquiries` | Quote requests | `inquiry_number` (INQ-YYYY-NNNN), `name`, `email`, `company_name`, `status`, `is_read` |
| `inquiry_items` | Products in inquiry | `inquiry_id`, `product_id`, `quantity` |

### Auth Extension

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `user_profiles` | Auth extension | `id` (FK auth.users), `email`, `role` (customer/admin) |

### Reference Data

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `testimonials` | Customer reviews | `name`, `company`, `role`, `content`, `rating` (1-5), `is_active`, `display_order` |

### Analytics

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `visitors` | Traffic tracking | `session_id`, `page_url`, `referrer`, `country`, `city`, `visited_at` |
| `inventory_logs` | Stock changes | `product_id`, `change_type`, `quantity`, `reason` |
| `contact_messages` | Contact form submissions | `name`, `email`, `subject`, `message`, `is_read` |

---

## Database Functions (3)

| Function | Returns | Purpose | Known Issue |
|----------|---------|---------|-------------|
| `generate_order_number()` | TEXT | Creates RRC-YYYY-NNNN format | **Race condition** under concurrent requests |
| `generate_inquiry_number()` | TEXT | Creates INQ-YYYY-NNNN format | **Race condition** under concurrent requests |
| `decrement_stock()` | VOID | Reduces product stock atomically | Safe - uses `GREATEST(0, ...)` |

**Total indexes**: 14 (added May 2026 for query performance)

---

## Key Architectural Patterns

### 1. Server/Client Component Split
- **Server Components** (default): No `"use client"` directive. Used for data fetching, static content.
- **Client Components**: Marked with `"use client"`. Used for:
  - React hooks (`useState`, `useEffect`, `useContext`)
  - Event handlers
  - Framer Motion animations
  - Context Providers

**Rule**: Context providers must be client components even when wrapping server component pages.

### 2. Cart Persistence (localStorage + isInitialized Flag)
```
User visits site
    ↓
CartProvider initializes
    ↓
isInitialized = false
    ↓
useEffect reads localStorage → sets items
    ↓
isInitialized = true
    ↓
useEffect saves items to localStorage (only now!)
```
**Why isInitialized is critical**: Without it, the second useEffect would run on first render with empty `[]` and overwrite localStorage.

### 3. Route Protection Middleware
```
Request arrives
    ↓
Middleware extracts cookies
    ↓
Creates Supabase server client
    ↓
Gets user from session
    ↓
Classifies route:
├── Admin route? → Check session + email → Allow or redirect to /
├── Auth route + logged in? → Redirect to /
├── Protected route + no session? → Redirect to /auth/login
└── Public route → Allow
```

### 4. Temp Email Blocking
```typescript
checkTempMail(email) {
  const domain = email.toLowerCase().split('@')[1];
  if (!domain) return false;
  return TEMP_MAIL_DOMAINS.some(tempDomain => domain.includes(tempDomain));
}
```
**Bug**: Uses `includes()` not `endsWith()`. Causes false positives (e.g., `nottempmail.com` blocked).

### 5. Search Debouncing (useDeferredValue)
```typescript
const [searchQuery, setSearchQuery] = useState("");
const deferredSearchQuery = useDeferredValue(searchQuery);

const filteredProducts = useMemo(() => {
  return products.filter(product => {
    return deferredSearchQuery === "" ||
      product.name.toLowerCase().includes(deferredSearchQuery.toLowerCase());
  });
}, [products, deferredSearchQuery]);
```
- `searchQuery` updates immediately (instant typing feedback)
- `deferredSearchQuery` tells React this can be deferred

---

## Environment Variables

| Variable | Required | Default | Purpose |
|----------|----------|---------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | - | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | - | Supabase anonymous key |
| `ADMIN_EMAIL` | Yes | `raiyanetharyt04@gmail.com` | Admin login email (single admin only) |

---

## Known Issues (Not Yet Fixed)

### Critical
1. **Race Condition in Order Numbers**: `generate_order_number()` and `generate_inquiry_number()` can produce duplicates under concurrent load. Fix: Add `FOR UPDATE` lock.
2. **Admin Email Fallback Inconsistency**: 3 files handle missing `ADMIN_EMAIL` differently:
   - `middleware.ts`: No fallback (fails closed)
   - `lib/auth.ts`: Has fallback
   - `lib/supabase-auth.tsx`: Has fallback

### High Priority
3. **Temp Email False Positives**: `checkTempMail()` uses `includes()` not `endsWith()`
4. **No Stock Validation in Cart**: Can add more items than available
5. **No Rate Limiting**: Auth endpoints vulnerable to brute force

### Medium Priority
6. **No RLS Policies**: Row-level security not enabled
7. **`<img>` vs `<Image>`**: Product images use `<img>` not Next.js Image component

---

## Related Pages

- [[entities/components/ChatBot]] - 892-line AI chatbot
- [[entities/components/CartContext]] - localStorage cart with race prevention
- [[entities/components/Middleware]] - Route protection
- [[entities/components/AuthLibrary]] - 38-domain temp email blocklist
- [[entities/pages/CheckoutFlow]] - Multi-step checkout
- [[entities/pages/AdminDashboard]] - Admin dashboard with real metrics
- [[sources/database-schema]] - Full PostgreSQL schema
- [[sources/DatabaseFunctions]] - DB functions with race conditions
- [[concepts/audit/AuditFindings-May2026]] - All 90+ issues found