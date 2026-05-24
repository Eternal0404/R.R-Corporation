---
title: "Middleware"
tags: [component, auth, security, nextjs]
created: 2026-05-24
updated: 2026-05-25
source: "middleware.ts"
---

# Middleware

## Purpose

Next.js middleware for route protection, authentication checks, and Supabase session management. **Runs on every request before the page renders** at the Edge runtime, providing a first line of defense for protected routes.

## Location

`middleware.ts` (project root)

## Architecture

### Technology

- **Supabase SSR**: `@supabase/ssr` package's `createServerClient`
- **Next.js**: `NextResponse` and `NextRequest` from `next/server`
- **Edge Runtime**: Executes at the edge for minimal latency

### Supabase Server Client Setup

```typescript
const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  }
);
```

**Important**: Uses `request.cookies.getAll()` directly instead of parsing the cookie header string. This is the correct pattern for Next.js middleware.

## Route Classification

### Public Routes (No Auth Required)

```typescript
const isPublicRoute =
  request.nextUrl.pathname === "/" ||
  request.nextUrl.pathname === "/products" ||
  request.nextUrl.pathname === "/about" ||
  request.nextUrl.pathname === "/contact" ||
  request.nextUrl.pathname === "/inquiry" ||
  request.nextUrl.pathname.startsWith("/products/");
```

| Route | Purpose |
|-------|---------|
| `/` | Homepage |
| `/products` | Product listing |
| `/products/[slug]` | Product detail pages |
| `/about` | About page |
| `/contact` | Contact page |
| `/inquiry` | Quote request form |

### Auth Routes (`/auth/*`)

```typescript
const isAuthRoute = request.nextUrl.pathname.startsWith("/auth");
```

Authenticated users are **redirected to `/`** if they try to access auth pages (login/register while already logged in).

### Admin Routes (`/admin/*`)

```typescript
const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
```

Protected by **BOTH**:
1. Valid Supabase session (authenticated user)
2. Email must match `process.env.ADMIN_EMAIL`

Non-admins are redirected to `/` (homepage).

## Admin Check Logic (CRITICAL)

```typescript
if (isAdminRoute) {
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    return NextResponse.redirect(url);
  }

  if (user.email !== process.env.ADMIN_EMAIL) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }
}
```

**SECURITY ISSUES**:

1. **Hardcoded Fallback**: `process.env.ADMIN_EMAIL` has no fallback here, but `lib/auth.ts` and `lib/supabase-auth.tsx` do. This inconsistency means:
   - Middleware: Will fail closed (reject all) if env var missing
   - Auth lib: Will use hardcoded fallback

2. **Single Admin Only**: No database-driven roles. All admin routes require the exact same email.

3. **No Role-based Access**: All `/admin/*` routes require the same single email. Cannot have multiple admins with different permissions.

## Response Flow

```
Request
  │
  ▼
Extract cookies from request
  │
  ▼
Create Supabase server client
  │
  ▼
Get user from Supabase session
  │
  ▼
Classify route (public / auth / admin / protected)
  │
  ├─── Admin route?
  │     ├─── No user → Redirect to /auth/login
  │     └─── User email ≠ ADMIN_EMAIL → Redirect to /
  │
  ├─── Auth route?
  │     └─── User authenticated → Redirect to /
  │
  ├─── Protected route (non-public)?
  │     └─── No user → Redirect to /auth/login
  │
  └─── Public route → Allow
```

## Matcher Pattern

```typescript
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

**Excluded Patterns**:
| Pattern | Purpose |
|---------|---------|
| `_next/static/*` | Static assets (JS, CSS) |
| `_next/image/*` | Next.js image optimization |
| `favicon.ico` | Favicon |
| `.*\\.(?:svg\|png\|jpg\|jpeg\|gif\|webp)$` | Image files |

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |
| `ADMIN_EMAIL` | Yes | Admin email for admin routes |

## Known Limitations

1. **Single Admin**: Only one email (`ADMIN_EMAIL`) has admin access
2. **Client-side Validation Bypass Possible**: API routes don't validate auth server-side (would need to add auth checks to each API route)
3. **No Role-based Access**: `user_profiles.role` field exists but not used
4. **Session Validation**: Uses `getUser()` (server-side) not `getSession()` (could miss cookie issues)

## Files Affected by Admin Email Change

| File | Line | Method |
|------|------|--------|
| `middleware.ts` | 53 | Direct comparison |
| `lib/auth.ts` | 40 | `ADMIN_EMAIL` constant with fallback |
| `lib/supabase-auth.tsx` | 41 | Direct comparison with fallback |

**To change admin**: Must update `ADMIN_EMAIL` env var and potentially all three files' fallback values.

## Related Pages

- [[Overview]] - Project context
- [[lib/auth]] - Auth utilities
- [[lib/supabase-auth]] - Auth context
- [[concepts/architecture/RouteProtection]] - Route protection concept
- [[entities/pages/AdminDashboard]] - Admin dashboard