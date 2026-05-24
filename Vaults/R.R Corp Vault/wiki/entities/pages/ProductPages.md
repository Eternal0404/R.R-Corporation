---
title: "ProductPages"
tags: [page, customer, frontend]
created: 2026-05-24
updated: 2026-05-26
source: "app/products/page.tsx, app/products/[slug]/page.tsx"
---

# ProductPages

## Purpose

Product browsing and detail pages. The listing page provides filtering and search, while the detail page shows full product information with tabs for specs, applications, and certifications.

## Locations

| Page | Route | File |
|------|-------|------|
| Listing | `/products` | `app/products/page.tsx` (220 lines) |
| Detail | `/products/[slug]` | `app/products/[slug]/page.tsx` (407 lines) |

---

## Product Listing Page (`/products`)

### Data Fetching

```typescript
const [products, setProducts] = useState<Product[]>([]);
const [categories, setCategories] = useState<Category[]>([]);

useEffect(() => {
  async function fetchData() {
    const [productsRes, categoriesRes] = await Promise.all([
      supabase.from("products").select("*, category:categories(name)").eq("is_active", true).order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("name"),
    ]);
    // ...
  }
  fetchData();
}, []);
```

**Query**: `is_active = true` filter ensures only available products are shown.

---

### Search Implementation

**Pattern**: `useDeferredValue` for search debouncing (React 18)

```typescript
const [searchQuery, setSearchQuery] = useState("");
const deferredSearchQuery = useDeferredValue(searchQuery);

const filteredProducts = useMemo(() => {
  return products.filter((product) => {
    const matchesSearch =
      deferredSearchQuery === "" ||
      product.name.toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
      product.brand?.toLowerCase().includes(deferredSearchQuery.toLowerCase()) ||
      product.short_description?.toLowerCase().includes(deferredSearchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || product.category_id === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}, [products, deferredSearchQuery, selectedCategory]);
```

**Why useDeferredValue?**:
- `searchQuery` updates immediately (fast typing feedback)
- `deferredSearchQuery` allows React to defer the expensive filter operation
- UI stays responsive during filtering

---

### Filters Sidebar

| Filter | Type | Notes |
|--------|------|-------|
| Search | Text input | Client-side filtering |
| Category | `<select>` dropdown | Filtered by `category_id` |
| Clear Filters | Button | Resets both search and category |

**Mobile**: Hidden by default, toggled via "Show Filters" button.

---

### Grid Layout

```typescript
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {filteredProducts.map((product, index) => (
    <ProductCard key={product.id} product={product} index={index} />
  ))}
</div>
```

**Skeleton Loading**: 6 placeholder cards during initial load.

---

## Product Detail Page (`/products/[slug]`)

### Route Parameters

```typescript
export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;  // e.g., "xanthan-gum-fufeng-25kg"
  // ...
}
```

---

### Data Fetching

```typescript
useEffect(() => {
  async function fetchProduct() {
    // Primary product query
    const { data, error } = await supabase
      .from("products")
      .select("*, category:categories(name)")
      .eq("slug", slug)
      .single();

    // Related products (same category, excluding current)
    if (data?.category_id) {
      const { data: related } = await supabase
        .from("products")
        .select("*, category:categories(name)")
        .eq("category_id", data.category_id)
        .neq("id", data.id)
        .eq("is_active", true)
        .limit(4);
    }
  }
  fetchProduct();
}, [slug]);
```

**Edge Cases**:
- Product not found (`error`): Shows "Product not found" UI
- Loading state: Skeleton grid layout
- No related products: Section is hidden

---

### Tab System

```typescript
const [activeTab, setActiveTab] = useState<"overview" | "specs" | "applications" | "certifications">("overview");
```

| Tab | Content Source |
|-----|----------------|
| `overview` | `product.full_description` |
| `specs` | `product.specifications` (JSONB object) |
| `applications` | `product.applications` (string array) |
| `certifications` | `product.certifications` (string array) |

**Rendering Specs**:
```typescript
{Object.entries(product.specifications || {}).map(([key, value]) => (
  <tr key={key} className="border-b">
    <td className="py-3 pr-4 font-medium text-gray-700">{key}</td>
    <td className="py-3 text-gray-600">{value}</td>
  </tr>
))}
```

---

### Quantity Selector

```typescript
const [quantity, setQuantity] = useState(1);

<button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
<span>{quantity}</span>
<button onClick={() => setQuantity(quantity + 1)}>+</button>
```

**Constraints**: Minimum 1, no upper limit enforced.

---

### Add to Cart Flow

```typescript
const { addToCart } = useCart();
const { toast } = useToast();

<button onClick={() => {
  addToCart(product, quantity);
  toast({
    title: "Added to Cart",
    description: `${product.name} x${quantity} added to your cart`,
    variant: "success",
  });
}}>
  Add to Cart
</button>

<button onClick={() => {
  addToCart(product, quantity);
  router.push("/checkout");
}}>
  Buy Now
</button>
```

---

### Inquiry Form Pre-fill

```typescript
<InquiryForm productId={product.id} productName={product.name} />
```

The `InquiryForm` component receives product context so users can request a quote specifically for this product.

---

### Breadcrumb Navigation

```tsx
<nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
  <Link href="/">Home</Link>
  <span>/</span>
  <Link href="/products">Products</Link>
  <span>/</span>
  <span className="text-gray-900">{product.name}</span>
</nav>
```

---

### Stock Status Display

```typescript
const stockStatus = getStockStatus(product.stock_quantity, product.low_stock_threshold);

<span className={`rounded-full px-3 py-1 text-sm font-medium ${getStockStatusColor(stockStatus)}`}>
  {getStockStatusLabel(stockStatus)}
</span>
```

| Status | Color | Condition |
|--------|-------|----------|
| In Stock | green | `quantity > threshold` |
| Low Stock | amber | `0 < quantity <= threshold` |
| Out of Stock | red | `quantity <= 0` |

---

## ProductCard Component

**Location**: `components/products/ProductCard.tsx` (399 lines)

### Features

| Feature | Implementation |
|---------|----------------|
| Wishlist | localStorage persistence |
| Compare | Checkbox overlay (optional) |
| Quick Add | Overlay with quantity controls |
| Stock badge | Bottom-right corner |
| Trust badges | Based on certifications array |
| Rating | 5-star display (hardcoded count) |
| Discount badge | `hasDiscount = price < 100` (ARBITRARY) |
| New badge | Created within last 30 days |

### Known Issues

1. **`hasDiscount` Logic**: `product.price < 100` is arbitrary - no original price to compare
2. **Rating Count**: `span className="ml-1 text-xs text-gray-500">(128)</span>` - hardcoded count
3. **Price Display**: `$120.00` hardcoded as original price for discount calculation

---

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/HomePage]] - FeaturedProducts on homepage
- [[entities/components/ProductCard]] - Card component
- [[entities/components/InquiryForm]] - Quote form
- [[entities/components/CartDrawer]] - Cart interaction
- [[entities/pages/CheckoutFlow]] - Checkout flow