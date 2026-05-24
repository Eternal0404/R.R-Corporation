---
title: "RouteProtection"
tags: [concept, architecture, security]
created: 2026-05-24
---

# Route Protection

## Definition

Middleware-based authentication and authorization that redirects unauthenticated or unauthorized users away from protected routes.

## Implementation

File: `middleware.ts`

```typescript
export function middleware(request: NextRequest) {
  // Check if route requires auth
  // Check Supabase session cookie
  // Validate admin email for /admin routes
  // Redirect to login or homepage
}
```

## Protected Routes

### Admin Routes (`/admin/*`)
- Requires valid Supabase session
- Requires admin email: `raiyanetharyt04@gmail.com`
- Non-admins redirected to `/`

### Auth Routes (`/auth/*`)
- Redirects authenticated users to `/` (can't visit login/register while logged in)

## Public Routes (No Auth Required)
- `/` - Homepage
- `/products` - Product listing
- `/products/*` - Product detail
- `/about` - About page
- `/contact` - Contact page
- `/auth/*` - Auth pages

## Auth Flow

1. User visits protected route
2. Middleware checks for `sb-access-token` cookie (Supabase SSR)
3. If missing → redirect to `/auth/login`
4. If present → validate session
5. For admin routes: check email matches `raiyanetharyt04@gmail.com`
6. If not admin → redirect to `/`

## Hardcoded Admin Limitation

The admin check uses a hardcoded email string. To add a new admin, code must be modified:
```typescript
const isAdmin = user?.email === 'raiyanetharyt04@gmail.com';
```

This is a known limitation - the schema supports `role` field in `user_profiles` table, but current implementation relies on hardcoded check.

## Related Pages

- [[Overview]] - Project context
- [[concepts/architecture/ServerClientSplit]] - Server-side auth pattern
- [[entities/pages/AuthPages]] - Login/register implementation