---
title: "AuthPages"
tags: [page, auth, frontend]
created: 2026-05-24
source: "app/auth/"
---

# AuthPages

## Purpose

Custom login and registration pages using Supabase auth directly (no external auth UI providers).

## Locations

- Login: `app/auth/login/page.tsx`
- Register: `app/auth/register/page.tsx`
- Layout: `app/auth/layout.tsx`

## Login Page (`/auth/login`)

### Features
- Email + password form
- Remember me checkbox
- Forgot password link
- Link to register

### Validation
- Email format validation
- Temp email domain blocking (34 domains)
- Password required

### On Success
- Admin email (`raiyanetharyt04@gmail.com`) → redirect to `/admin`
- Other emails → redirect to `/`

### Error Handling
- Invalid credentials shows error message
- Rate limiting handled by Supabase

## Register Page (`/auth/register`)

### Features
- Name, email, password, confirm password
- Terms acceptance checkbox
- Link to login

### Validation
- All fields required
- Email format + temp email blocking
- Password min 6 chars
- Password match
- Terms acceptance

### On Submit
1. Creates auth user via `supabase.auth.signUp()`
2. If successful, creates customer record in `customers` table
3. Creates `user_profiles` record with role (admin/customer)
4. Redirects to login with `?registered=true` param

### Email Confirmation Issue

If Supabase has email confirmation enabled, `signUp` returns no session. The code handles this by showing message to check email. To disable email confirmation:
- Supabase Dashboard → Authentication → Settings → Disable "Confirm email"

## Related Pages

- [[Overview]] - Project context
- [[concepts/patterns/TempEmailBlocking]] - Temp email blocking pattern
- [[concepts/architecture/RouteProtection]] - Auth middleware