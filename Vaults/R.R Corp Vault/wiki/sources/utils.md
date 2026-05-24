---
title: "Utility Functions"
tags: [source, utils, typescript]
created: 2026-05-24
updated: 2026-05-26
source: "lib/utils.ts"
---

# Utility Functions

## Purpose

Shared utility functions used across the application. Provides formatting, validation, and helper functions for common operations.

## Location

`lib/utils.ts`

## Dependencies

| Package | Purpose |
|---------|---------|
| `clsx` | Conditional class names |
| `tailwind-merge` | Tailwind class merging |

## Main Export

### `cn(...inputs: ClassValue[]): string`

Merges multiple class name inputs using Tailwind CSS best practices.

```typescript
import { cn } from "@/lib/utils";

// Usage
<div className={cn("base classes", condition && "conditional classes", "another")} />
```

**How it works**:
1. `clsx` handles conditional and array class names
2. `tailwind-merge` deduplicates Tailwind classes (later wins)
3. Returns single space-separated string

---

## Formatting Functions

### `formatCurrency(amount: number): string`

Formats a number as Indian Rupee (INR) currency.

```typescript
formatCurrency(12345);    // "₹12,345"
formatCurrency(1000000);   // "₹10,00,000" (Indian format)
formatCurrency(0);        // "₹0"
```

**Settings**:
- Currency: INR (Indian Rupee)
- Style: `currency`
- Minimum fraction digits: 0
- Maximum fraction digits: 0
- Locale: `en-IN` (Indian English formatting with commas)

---

### `formatDate(date: string | Date): string`

Formats a date as `DD MMM YYYY`.

```typescript
formatDate("2026-05-25");      // "25 May 2026"
formatDate(new Date());         // "25 May 2026"
```

**Format**: `day: 2-digit`, `month: short`, `year: numeric`

---

### `formatDateTime(date: string | Date): string`

Formats a date and time as `DD MMM YYYY HH:MM`.

```typescript
formatDateTime("2026-05-25T14:30:00Z");  // "25 May 2026 02:30 PM"
```

**Format**: `day: 2-digit`, `month: short`, `year: numeric`, `hour: 2-digit`, `minute: 2-digit`

---

## Stock Status Functions

### `getStockStatus(quantity: number, threshold: number): 'in-stock' | 'low-stock' | 'out-of-stock'`

Determines stock status based on quantity and threshold.

```typescript
getStockStatus(100, 10);   // 'in-stock'
getStockStatus(5, 10);     // 'low-stock'
getStockStatus(0, 10);     // 'out-of-stock'
getStockStatus(-3, 10);   // 'out-of-stock' (negative treated as 0)
```

**Logic**:
| Condition | Result |
|-----------|--------|
| `quantity <= 0` | `'out-of-stock'` |
| `quantity <= threshold` | `'low-stock'` |
| otherwise | `'in-stock'` |

---

### `getStockStatusLabel(status: StockStatus): string`

Returns human-readable label for stock status.

```typescript
getStockStatusLabel('in-stock');     // "In Stock"
getStockStatusLabel('low-stock');     // "Low Stock"
getStockStatusLabel('out-of-stock'); // "Out of Stock"
```

---

### `getStockStatusColor(status: StockStatus): string`

Returns Tailwind classes for stock status badge colors.

```typescript
getStockStatusColor('in-stock');
// Returns: "text-green-600 bg-green-50"

getStockStatusColor('low-stock');
// Returns: "text-amber-600 bg-amber-50"

getStockStatusColor('out-of-stock');
// Returns: "text-red-600 bg-red-50"
```

**Usage in components**:
```tsx
<span className={getStockStatusColor(stockStatus)}>
  {getStockStatusLabel(stockStatus)}
</span>
```

---

## Text Helpers

### `truncateText(text: string, maxLength: number): string`

Truncates text to specified length, adding ellipsis.

```typescript
truncateText("Hello World", 8);   // "Hello..."
truncateText("Hi", 10);           // "Hi" (no truncation needed)
truncateText("Exactly 10!", 10);  // "Exactly..." (11 chars becomes 10 + "...")
```

**Note**: Uses `String.slice()` - counts characters, not bytes.

---

### `capitalizeFirst(text: string): string`

Capitalizes the first character of a string.

```typescript
capitalizeFirst("hello");   // "Hello"
capitalizeFirst("a");       // "A"
capitalizeFirst("123abc"); // "123abc" (first char is digit)
```

**Edge cases**:
- Empty string → returns empty string
- String starting with number → number is returned as-is

---

## Debounce Function

### `debounce<T>(func: T, wait: number): (...args: Parameters<T>) => void`

Creates a debounced version of a function that delays execution.

```typescript
const debouncedSearch = debounce((query: string) => {
  // Expensive search operation
  performSearch(query);
}, 300);

// In component
<input onChange={(e) => debouncedSearch(e.target.value)} />
```

**Behavior**:
1. Each call resets the timer
2. Function only executes after `wait` ms of no calls
3. Returns void (function runs as side effect)

**Implementation**:
```typescript
let timeout: NodeJS.Timeout;
return (...args: Parameters<T>) => {
  clearTimeout(timeout);
  timeout = setTimeout(() => func(...args), wait);
};
```

**Note**: Uses Node.js `setTimeout` type. In browser, this is `window.setTimeout`.

---

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/ProductPages]] - Stock status usage
- [[entities/components/ProductCard]] - Stock display
- [[entities/pages/CheckoutFlow]] - Currency formatting