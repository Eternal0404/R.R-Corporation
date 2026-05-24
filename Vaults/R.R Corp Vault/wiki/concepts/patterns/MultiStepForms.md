---
title: "MultiStepForms"
tags: [concept, pattern, forms]
created: 2026-05-24
---

# Multi-Step Forms (Wizard Pattern)

## Definition

A form broken into sequential steps with validation at each step before proceeding. Used for checkout and inquiry flows.

## Implementation in R.R Corporation

### Checkout (`app/checkout/page.tsx`)

```typescript
const [step, setStep] = useState<"cart" | "info" | "review">("cart");

// Step 1: Cart review
// Step 2: Customer info with validation
// Step 3: Review and submit
```

### Inquiry (`app/inquiry/page.tsx`)

```typescript
const [step, setStep] = useState<"info" | "products" | "review">("info");

// Step 1: Personal info
// Step 2: Product selection (dynamic rows)
// Step 3: Review and submit
```

## Validation Pattern

```typescript
const validateInfo = () => {
  const newErrors: Record<string, string> = {};
  if (!formData.name.trim()) newErrors.name = "Name is required";
  if (!formData.email.trim()) newErrors.email = "Email is required";
  // ...
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

Only proceeds to next step if validation passes.

## State Management

All form data lives in component state:
```typescript
const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  // ...
});
```

On final submit, all data posted to Supabase in single transaction.

## UX Patterns

- **Back button** - Always available to go to previous step
- **Progress indicator** - Shows current step
- **Inline validation** - Errors shown immediately on field blur
- **Disabled submit** - Can't submit if validation fails

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/CheckoutFlow]] - Full checkout flow
- [[entities/pages/AuthPages]] - Registration also uses multi-step validation