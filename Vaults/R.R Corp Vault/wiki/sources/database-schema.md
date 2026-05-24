---
title: "Database Schema"
tags: [source, database, supabase]
created: 2026-05-24
source: "supabase/schema.sql"
---

# Database Schema

## Overview

PostgreSQL database hosted on Supabase. Schema includes B2B e-commerce entities, auth extension, and analytics.

## Tables

### Core E-commerce

#### `products`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | Required |
| slug | text | Unique, URL-friendly |
| brand | text | Optional |
| category_id | uuid | FK to categories |
| sku | text | Stock keeping unit |
| pack_size | text | e.g., "25 kg" |
| unit | text | kg, L, etc. |
| price | numeric | Nullable (quote-based) |
| specs | jsonb | Technical specifications |
| applications | text[] | Array of use cases |
| certifications | text[] | ISO, FDA, etc. |
| image_url | text | Product image |
| stock_quantity | integer | Default 0 |
| is_featured | boolean | Show on homepage |
| is_active | boolean | Available for ordering |
| tags | text[] | Searchable tags |
| created_at | timestamptz | Auto |

#### `orders`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_number | text | Unique, e.g., RRC-2026-0001 |
| customer_id | uuid | FK to customers (nullable) |
| customer_name | text | Denormalized |
| customer_email | text | Denormalized |
| customer_phone | text | Denormalized |
| customer_company | text | Denormalized |
| shipping_address | text | Full address |
| status | text | received/processing/shipped/delivered/cancelled |
| total_amount | numeric | Calculated from items |
| notes | text | Special instructions |
| created_at | timestamptz | Auto |

#### `order_items`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_id | uuid | FK to orders |
| product_id | uuid | FK to products |
| product_name | text | Denormalized |
| quantity | integer | Line quantity |
| unit_price | numeric | Price at time of order |
| total_price | numeric | quantity × unit_price |

#### `customers`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| company_name | text | Business name |
| contact_person | text | Primary contact |
| email | text | Unique |
| phone | text | Contact number |
| address | text | Billing/shipping |
| city | text | |
| state | text | |
| gst_number | text | Indian tax ID |
| segment | text | new/regular/vip |
| created_at | timestamptz | Auto |

### Inquiry System

#### `inquiries`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| inquiry_number | text | Unique, e.g., INQ-2026-0001 |
| name | text | Requester name |
| email | text | |
| phone | text | |
| company_name | text | |
| city | text | |
| state | text | |
| message | text | Additional notes |
| status | text | pending/in_review/quoted/converted/closed |
| is_read | boolean | Admin flag |
| admin_notes | text | Internal notes |
| created_at | timestamptz | Auto |

#### `inquiry_items`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| inquiry_id | uuid | FK to inquiries |
| product_id | uuid | FK to products |
| product_name | text | Denormalized |
| quantity | integer | Requested quantity |

### Reference Data

#### `categories`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | Category name |
| slug | text | URL-friendly |
| description | text | |

#### `testimonials`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | |
| company | text | |
| role | text | |
| content | text | Review text |
| rating | integer | 1-5 |
| is_active | boolean | Show on site |
| display_order | integer | Sort order |

### Auth Extension

#### `user_profiles`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK, FK to auth.users |
| email | text | |
| full_name | text | |
| role | text | customer/admin |
| created_at | timestamptz | Auto |

### Analytics

#### `visitors`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| session_id | text | Unique session |
| page_url | text | Current page |
| referrer | text | Traffic source |
| user_agent | text | Browser info |
| country | text | GeoIP |
| city | text | GeoIP |
| visited_at | timestamptz | |

#### `inventory_logs`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| product_id | uuid | FK to products |
| change_type | text | stock_in/stock_out/adjustment/return |
| quantity | integer | Change amount |
| batch_number | text | Optional |
| reason | text | |
| created_at | timestamptz | |

#### `contact_messages`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | |
| email | text | |
| phone | text | |
| company | text | |
| subject | text | |
| message | text | |
| is_read | boolean | Admin flag |
| created_at | timestamptz | |

## Seed Data

- **4 Categories**: Food Additives, Pharmaceuticals, Industrial, Cosmetics
- **2 Products**: Xanthan Gum (Fufeng, 25kg), Cantaxanthin (20kg)
- **4 Testimonials**: From Fab Foods, PharmaCo, NutriBlend, AquaFeeds
- **1 Admin User**: `raiyanetharyt04@gmail.com`

## Related Pages

- [[Overview]] - Project context
- [[entities/pages/AdminDashboard]] - Admin dashboard queries these tables
- [[entities/pages/CheckoutFlow]] - Creates orders and order_items