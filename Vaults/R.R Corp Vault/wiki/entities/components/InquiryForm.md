---
title: "InquiryForm"
tags: [component, commerce, products]
created: 2026-05-24
source: "components/products/InquiryForm.tsx"
---

# InquiryForm

## Purpose

Sidebar quote request form for product pages. Can be pre-filled with product name.

## Location

`components/products/InquiryForm.tsx`

## Props

```typescript
interface InquiryFormProps {
  productId?: string      // Preselect product
  productName?: string     // Prefill message
}
```

## Form Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `name` | text | Yes | Not empty |
| `email` | text | Yes | Email format |
| `phone` | text | No | |
| `company` | text | No | |
| `message` | textarea | Yes | Not empty |

## Message Prefill

If `productName` prop provided:
```typescript
const [message, setMessage] = useState(
  `I am interested in ${productName}. Please provide a quote.`
)
```

## Submission Flow

1. Validate form
2. Call `generateInquiryNumber()` from `lib/supabase.ts`
3. Insert into `inquiries` table:
   ```typescript
   {
     inquiry_number: number,
     name: formData.name,
     email: formData.email,
     phone: formData.phone || null,
     company_name: formData.company || null,
     city: null,
     state: null,
     message: formData.message,
     status: 'pending',
     is_read: false
   }
   ```
4. If `productId` provided, also insert into `inquiry_items`:
   ```typescript
   {
     inquiry_id: newInquiry.id,
     product_id: productId,
     product_name: productName,
     quantity: 1
   }
   ```
5. Show success toast
6. Reset form

## Related Pages

- [[entities/pages/ProductPages]] - Used on product detail page
- [[entities/pages/CheckoutFlow]] - Inquiry flow for multi-step quote request
- [[sources/database-schema]] - inquiries and inquiry_items tables