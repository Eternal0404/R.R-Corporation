---
title: "Audit Findings - May 2026"
tags: [meta, audit, security, performance, ux]
created: 2026-05-24
updated: 2026-05-26
---

# Audit Findings - May 2026

## Audit Summary (Updated May 26)

5 subagents conducted parallel audits covering: UI/UX, Performance, Security, Functionality, and Database/API.

**Total issues found**: 90+
**High/Critical issues**: 22
**Medium issues**: 35
**Low issues**: 30+

---

## ALL FIXES APPLIED (May 25)

| # | Issue | Severity | File | Fix |
|---|-------|----------|------|-----|
| 1 | Placeholder phone in CTA | HIGH | CTABanner.tsx:53 | Changed `tel:+91XXXXXXXXXX` → `tel:+8801711699978` |
| 2 | ChatBot mobile breaking | HIGH | ChatBot.tsx:577 | Responsive dimensions: `h-[calc(100vh-120px)] max-h-[600px]` |
| 3 | ChatBot input missing label | HIGH | ChatBot.tsx:847 | Added `<label htmlFor="chat-input">` accessibility |
| 4 | ChatBot not lazy loaded | HIGH | app/layout.tsx | Used `dynamic()` with `ssr: false` |
| 5 | alert() in checkout | HIGH | checkout/page.tsx:84 | Replaced with toast() |
| 6 | Order items loop not awaited | HIGH | checkout/page.tsx:69-78 | Replaced for loop with `Promise.allSettled` |
| 7 | /inquiry not public route | HIGH | middleware.ts:38-43 | Added `/inquiry` to `isPublicRoute` |
| 8 | Hardcoded admin email (3 files) | CRITICAL | lib/auth.ts, supabase-auth.tsx, middleware.ts | Centralized to `process.env.ADMIN_EMAIL` |
| 9 | Search not debounced | HIGH | products/page.tsx | Added `useDeferredValue` |
| 10 | Console.log leaking auth data | HIGH | auth/register/page.tsx | Removed `console.log("SignUp response:...")` |
| 11 | Hardcoded admin dashboard metrics | HIGH | admin/page.tsx:159-160 | Real metrics from DB |
| 12 | Inventory not decremented | HIGH | checkout/page.tsx + schema.sql | Added `decrement_stock` RPC |
| 13 | No database indexes | MEDIUM | schema.sql | Added 14 indexes |

### Pages Created (6)
- `/terms` - Terms of Service
- `/privacy` - Privacy Policy
- `/cookies` - Cookie Policy
- `/faq` - FAQ page
- `/shipping` - Shipping info
- `/auth/forgot-password` - Password reset

---

## NEW: Environment Variable Added

```bash
# .env.local
ADMIN_EMAIL=raiyanetharyt04@gmail.com
```

---

## CRITICAL: Known Issues Not Yet Fixed

### 1. Race Condition in Order Number Generation

**Location**: `supabase/schema.sql` `generate_order_number()` and `generate_inquiry_number()`

**Problem**: Under concurrent requests, two transactions can read the same MAX value and generate duplicate order/inquiry numbers.

**Current code**:
```sql
SELECT COALESCE(MAX(SUBSTRING(order_number FROM 'RRC-\d{4}-(\d{4})')::INTEGER), 0) + 1
INTO next_num
FROM orders
WHERE order_number LIKE 'RRC-' || year_part || '%';
```

**Fix needed**: Add `FOR UPDATE` lock:
```sql
SELECT COALESCE(MAX(...)...) + 1
INTO next_num
FROM orders
WHERE order_number LIKE 'RRC-' || year_part || '%'
FOR UPDATE;
```

### 2. tempEmail Blocking Uses `includes()` Not `endsWith()`

**Location**: `lib/auth.ts` `checkTempMail()`

**Problem**: Uses `domain.includes(tempDomain)` which can cause false positives.

**Current code**:
```typescript
return TEMP_MAIL_DOMAINS.some(tempDomain => domain.includes(tempDomain));
```

**Examples**:
- `nottempmail.com` is blocked (contains `tempmail`)
- `reallymailinator.com` is blocked (contains `mailinator`)

**Fix needed**: Use `endsWith()`:
```typescript
return TEMP_MAIL_DOMAINS.some(tempDomain => domain.endsWith('.' + tempDomain) || domain === tempDomain);
```

### 3. Admin Email Fallback Inconsistency

**Locations**: `lib/auth.ts`, `lib/supabase-auth.tsx`, `middleware.ts`

**Problem**:
- `lib/auth.ts` line 40: `process.env.ADMIN_EMAIL || 'raiyanetharyt04@gmail.com'`
- `lib/supabase-auth.tsx` line 41: `user.email === process.env.ADMIN_EMAIL || 'raiyanetharyt04@gmail.com'`
- `middleware.ts` line 53: `user.email !== process.env.ADMIN_EMAIL` (no fallback)

This means middleware fails closed (rejects all) if env var missing, while auth lib falls back to hardcoded value.

### 4. CartContext No Stock Validation

**Location**: `lib/cart-context.tsx`

**Problem**: `addToCart()` and `updateQuantity()` do not check if quantity exceeds available stock.

**Impact**: Users can add more items than available to cart.

### 5. ChatBot Keyword Matching is Imperfect

**Location**: `components/ai/ChatBot.tsx` `findBestMatch()`

**Problem**: Uses `String.includes()` substring matching, not word boundaries. Query "I need help with pricing" matches both `help` AND `pricing` topics (first match wins).

---

## Database Additions

### decrement_stock Function
```sql
CREATE OR REPLACE FUNCTION decrement_stock(product_id UUID, decrement_amount INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE products
  SET stock_quantity = GREATEST(0, stock_quantity - decrement_amount)
  WHERE id = product_id;
END;
$$ LANGUAGE plpgsql;
```

### Indexes Added (14)
| Table | Indexes |
|-------|---------|
| visitors | session_id, visited_at, page_url |
| products | category_id, slug, is_active, is_featured |
| orders | customer_id, status, created_at, order_number |
| order_items | order_id, product_id |
| inquiries | status, created_at, email |
| inventory_logs | product_id, created_at |
| customers | email |

---

## Remaining High-Priority Issues

| Issue | Status | Notes |
|-------|--------|-------|
| Rate limiting on auth APIs | Not done | Needs Upstash Redis or middleware |
| next/image migration | Not done | Replacing `<img>` with `<Image>` |
| RLS policies | Not done | Requires Supabase dashboard config |
| Race condition in order numbers | Not done | FOR UPDATE lock needed |
| temp mail false positives | Not done | Use `endsWith()` instead of `includes()` |
| Admin email fallback inconsistency | Not done | Remove hardcoded fallbacks |

---

## Related Pages

- [[Overview]] - Project context
- [[entities/components/ChatBot]] - ChatBot with 18 knowledge topics
- [[entities/pages/CheckoutFlow]] - Checkout with inventory decrement
- [[entities/pages/AdminDashboard]] - Admin with real metrics
- [[sources/database-schema]] - Database schema with indexes
- [[sources/DatabaseFunctions]] - DB functions with race condition details
- [[entities/components/AuthLibrary]] - 38-domain temp mail blocklist
- [[entities/components/Middleware]] - Route protection logic
- [[entities/components/CartContext]] - Cart with localStorage persistence
- [[log]] - Activity log