---
title: "SearchDebouncing"
tags: [concept, pattern, performance, react]
created: 2026-05-25
source: "app/products/page.tsx"
---

# SearchDebouncing

## Definition

Deferring expensive filter operations to prevent UI blocking on every keystroke. Uses React's `useDeferredValue` hook to separate fast typing input from expensive filter calculations.

## Implementation in R.R Corporation

```typescript
import { useDeferredValue } from "react";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        deferredSearchQuery === "" ||
        product.name.toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
        product.short_description?.toLowerCase().includes(deferredSearchQuery.toLowerCase());

      const matchesCategory = selectedCategory === "" || product.category_id === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, deferredSearchQuery, selectedCategory]);
}
```

## Why useDeferredValue?

| Approach | Behavior | Performance |
|----------|----------|-------------|
| Direct state | Filters on every keystroke | Poor - blocks UI |
| `useDeferredValue` | Filters run at lower priority | Better - typing stays smooth |

## How It Works

1. User types in search input
2. `searchQuery` state updates immediately (fast)
3. `deferredSearchQuery` marks filter as deferrable
4. React renders filtered list when it can (non-blocking)
5. User sees input update instantly, filtered results update when possible

## When To Use

- Text search inputs that filter large lists
- Expensive computations triggered by input changes
- Autocomplete/Typeahead patterns

## Related Pages

- [[entities/pages/ProductPages]] - Where search debouncing is used
- [[concepts/patterns/CartPersistence]] - Another localStorage optimization pattern
- [[concepts/patterns/MultiStepForms]] - Form optimization patterns