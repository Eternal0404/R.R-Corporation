---
title: "Auth Library"
tags: [component, auth, security]
created: 2026-05-24
updated: 2026-05-25
source: "lib/auth.ts"
---

# Auth Library (`lib/auth.ts`)

## Purpose

Centralized authentication utilities for email validation, temporary email blocking, and admin email verification. Acts as a single source of truth for auth-related helper functions.

## Location

`lib/auth.ts`

## Constants

### TEMP_MAIL_DOMAINS (38 Domains)

Complete blocklist for disposable/temporary email services:

```typescript
const TEMP_MAIL_DOMAINS = [
  'tempmail.com',           // Generic temp mail
  'guerrillamail.com',      // Guerrilla Mail
  'mailinator.com',         // Mailinator
  '10minutemail.com',       // 10 Minute Mail
  'yopmail.com',            // Yopmail
  'throwaway.email',        // Throwaway Email
  'temp-mail.org',          // Temp Mail
  'fakeinbox.com',          // Fake Inbox
  'trashmail.com',          // TrashMail
  'getnada.com',           // GetNada
  'maildrop.cc',           // MailDrop
  'mintemail.com',         // Mint Email
  'tempail.com',            // Tempail
  'tempmailaddress.com',    // Temp Mail Address
  'throwawaymail.com',      // Throwaway Mail
  'fakeinbox.org',          // Fake Inbox Org
  'tempinbox.com',          // Temp Inbox
  'dispostable.com',       // Dispostable
  'mailnesia.com',          // Mailnesia
  'mailcatch.com',          // Mail Catch
  'mailsac.com',           // MailSac
  'tempr.email',            // Tempr Email
  'discard.email',          // Discard Email
  '33mail.com',             // 33 Mail
  'sharklasers.com',        // Shark Lasers
  'grr.la',                 // GRR LA
  'guerrillamail.info',     // Guerrilla Mail Info
  'guerrillamail.biz',      // Guerrilla Mail Biz
  'guerrillamail.de',       // Guerrilla Mail DE
  'guerrillamail.net',      // Guerrilla Mail Net
  'guerrillamail.org',      // Guerrilla Mail Org
  'spam4.me',               // Spam 4 Me
  'temp-mail.io',           // Temp Mail IO
  'temp-mail.ar',           // Temp Mail AR
  'tmpmail.org',            // TMP Mail Org
  'tmpmail.net',            // TMP Mail Net
];
```

### ADMIN_EMAIL

```typescript
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'raiyanetharyt04@gmail.com';
```

**Security Note**: Fallback to hardcoded email is a security risk. In production, this should only come from environment variables with no fallback.

## Functions

### `checkTempMail(email: string): boolean`

Checks if an email address uses a disposable email domain.

```typescript
export function checkTempMail(email: string): boolean {
  const domain = email.toLowerCase().split('@')[1];
  if (!domain) return false;
  return TEMP_MAIL_DOMAINS.some(tempDomain => domain.includes(tempDomain));
}
```

**Algorithm**:
1. Convert email to lowercase
2. Split by `@` and extract domain (2nd part)
3. If no domain found, return `false` (not a temp email)
4. Check if domain **contains** any blocklisted domain substring

**Critical Bug**: Uses `String.includes()` not `String.endsWith()`. This means:
- `nottempmail.com` would be blocked (contains `tempmail`)
- `reallymailinator.com` would be blocked (contains `mailinator`)

**Mitigation**: The domains are specific enough that false positives are unlikely in practice.

### `isValidEmail(email: string): boolean`

Validates email format using regex.

```typescript
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

**Limitations**:
- Does NOT check if domain has MX records
- Allows invalid TLDs (e.g., `test@foo`)
- Allows spaces in local part (regex allows `^[\s@]+` which is a negated set, not whitespace)

### `isAdminEmail(email: string): boolean`

Checks if email matches the admin email.

```typescript
export function isAdminEmail(email: string): boolean {
  return email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}
```

Case-insensitive comparison.

## Usage Across Codebase

| File | Usage |
|------|-------|
| `app/auth/login/page.tsx` | `checkTempMail()` for registration validation |
| `app/auth/register/page.tsx` | `checkTempMail()` for login validation |
| `middleware.ts` | Compares `user.email` directly (not using this function) |
| `lib/supabase-auth.tsx` | Direct comparison `user.email === process.env.ADMIN_EMAIL` |

## Security Considerations

1. **Centralized Admin Email**: All admin checks should use `isAdminEmail()` from this lib, but currently middleware.ts and supabase-auth.tsx do direct comparisons
2. **Hardcoded Fallback**: Should fail without `ADMIN_EMAIL` env var set in production
3. **Domain Blocking**: Only blocks by domain; specific email patterns not checked

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/AuthPages]] - Login and register implementation
- [[concepts/patterns/TempEmailBlocking]] - Pattern documentation
- [[concepts/architecture/RouteProtection]] - Auth middleware
- [[entities/components/Middleware]] - Route protection implementation