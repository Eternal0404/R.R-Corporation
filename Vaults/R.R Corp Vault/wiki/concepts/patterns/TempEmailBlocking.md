---
title: "TempEmailBlocking"
tags: [concept, pattern, security]
created: 2026-05-24
---

# Temp Email Blocking

## Definition

Rejection of disposable/temporary email domains at registration and login to prevent throwaway accounts.

## Implementation

File: `lib/auth.ts`

```typescript
const TEMP_MAIL_DOMAINS = [
  'tempmail.com',
  'guerrillamail.com',
  'mailinator.com',
  '10minutemail.com',
  // ... 34 total
];

export function checkTempMail(email: string): boolean {
  const domain = email.toLowerCase().split('@')[1];
  if (!domain) return false;
  return TEMP_MAIL_DOMAINS.some(tempDomain => domain.includes(tempDomain));
}
```

## Usage

### Login (`app/auth/login/page.tsx`)
```typescript
if (checkTempMail(email)) {
  setError("Temporary email addresses are not allowed...");
  return;
}
```

### Register (`app/auth/register/page.tsx`)
```typescript
if (checkTempMail(formData.email)) {
  setError("Temporary email addresses are not allowed...");
  return;
}
```

## Domain List

34 domains blocked including: tempmail.com, guerrillamail.com, mailinator.com, 10minutemail.com, yopmail.com, throwaway.email, temp-mail.org, fakeinbox.com, trashmail.com, getnada.com, maildrop.cc, mintemail.com, and more variants.

## Why Block?

- B2B platform requires verifiable business identity
- Prevents spam registrations
- Ensures order follow-up is possible
- Maintains lead quality for sales team

## Limitations

- Blocks by domain only, not by specific email pattern
- User can use a different disposable domain if they know one not on the list
- Blocks legitimate users who happen to use these domains (rare for B2B)

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/AuthPages]] - Login and register implementation
- [[concepts/architecture/RouteProtection]] - Auth middleware