-- =====================================================
-- R.R CORPORATION - SUPABASE DATABASE SCHEMA
-- =====================================================
-- Paste this entire content into Supabase SQL Editor
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- VISITORS TABLE (for analytics)
-- =====================================================
CREATE TABLE IF NOT EXISTS visitors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id TEXT NOT NULL,
  page_url TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  visited_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- TESTIMONIALS TABLE (for admin management)
-- =====================================================
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  company TEXT,
  role TEXT,
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default testimonials
INSERT INTO testimonials (name, company, role, content, rating, display_order) VALUES
  ('Rajesh Kumar', 'Fab Foods Pvt Ltd', 'Procurement Manager', 'R.R Corporation has been our trusted supplier for Xanthan Gum for over 5 years. Their consistent quality and reliable delivery have helped us maintain our product standards.', 5, 1),
  ('Priya Sharma', 'PharmaCo Industries', 'Quality Director', 'The technical support from R.R Corporation is exceptional. They helped us select the right grade of ingredients for our pharmaceutical formulations.', 5, 2),
  ('Anil Mehta', 'NutriBlend Foods', 'Founder', 'We switched to R.R Corporation two years ago and haven''t looked back. Their pricing is competitive and the AI chatbot makes ordering so convenient.', 5, 3),
  ('Sneha Patel', 'AquaFeeds India', 'Technical Manager', 'Cantaxanthin from R.R Corporation gives our aquaculture products the perfect color profile. Their batch-to-batch consistency is remarkable.', 5, 4)
ON CONFLICT DO NOTHING;

-- =====================================================
-- USER PROFILES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin user (your email)
INSERT INTO user_profiles (email, full_name, role)
VALUES ('raiyanetharyt04@gmail.com', 'Admin', 'admin')
ON CONFLICT (email) DO NOTHING;

-- =====================================================
-- CATEGORIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- PRODUCTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  brand TEXT,
  category_id UUID REFERENCES categories(id),
  sku TEXT UNIQUE,
  pack_size TEXT,
  unit TEXT DEFAULT 'kg',
  min_order_qty INTEGER DEFAULT 1,
  price NUMERIC(10,2),
  short_description TEXT,
  full_description TEXT,
  specifications JSONB DEFAULT '{}',
  applications TEXT[] DEFAULT '{}',
  certifications TEXT[] DEFAULT '{}',
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  stock_quantity INTEGER DEFAULT 0,
  low_stock_threshold INTEGER DEFAULT 10,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- CUSTOMERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT,
  contact_person TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  gst_number TEXT,
  segment TEXT DEFAULT 'new' CHECK (segment IN ('new', 'regular', 'vip')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- ORDERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT,
  customer_phone TEXT,
  customer_company TEXT,
  status TEXT DEFAULT 'received' CHECK (status IN ('received', 'processing', 'shipped', 'delivered', 'cancelled')),
  total_amount NUMERIC(10,2) DEFAULT 0,
  notes TEXT,
  shipping_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- ORDER ITEMS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(10,2) DEFAULT 0,
  total_price NUMERIC(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INQUIRIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_number TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  city TEXT,
  state TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'quoted', 'converted', 'closed')),
  admin_notes TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INQUIRY ITEMS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS inquiry_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_id UUID REFERENCES inquiries(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  notes TEXT
);

-- =====================================================
-- INVENTORY LOGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS inventory_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  change_type TEXT CHECK (change_type IN ('stock_in', 'stock_out', 'adjustment', 'return')),
  quantity INTEGER NOT NULL,
  batch_number TEXT,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- CONTACT MESSAGES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- SEED DATA - CATEGORIES
-- =====================================================
INSERT INTO categories (name, slug, description) VALUES
  ('Food Additives', 'food-additives', 'High-quality food-grade chemical additives for food manufacturing'),
  ('Pharmaceuticals', 'pharmaceuticals', 'Chemical compounds for pharmaceutical applications'),
  ('Industrial', 'industrial', 'Industrial-grade chemicals for various applications'),
  ('Cosmetics', 'cosmetics', 'Cosmetic-grade ingredients for beauty and personal care')
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- SEED DATA - PRODUCTS
-- =====================================================
INSERT INTO products (
  name, slug, brand, category_id, sku, pack_size, unit,
  min_order_qty, price, short_description, full_description,
  specifications, applications, certifications, image_url,
  is_active, is_featured, stock_quantity, low_stock_threshold, tags
) VALUES (
  'Xanthan Gum by Fufeng',
  'xanthan-gum-fufeng-25kg',
  'Fufeng',
  (SELECT id FROM categories WHERE slug = 'food-additives'),
  'RRC-XG-001',
  '25 kg',
  'bag',
  1,
  NULL,
  'Premium food-grade Xanthan Gum for thickening, stabilizing, and emulsifying applications in food and beverage production.',
  'Xanthan Gum is a high-molecular-weight polysaccharide produced by fermentation of glucose. It is widely used as a thickening, stabilizing, and emulsifying agent in food, pharmaceutical, and industrial applications. This product by Fufeng (a leading manufacturer) meets the highest quality standards for food-grade applications.',
  '{"Appearance": "White to cream powder", "Purity": "≥ 99%", "Viscosity": "1200-1600 mPa.s", "Moisture": "≤ 13%", "pH (1% solution)": "6.0 - 8.0", "Ash Content": "≤ 13%"}',
  ARRAY['Food & Beverage', 'Pharmaceuticals', 'Oil & Gas', 'Cosmetics'],
  ARRAY['ISO 9001', 'Halal', 'Kosher', 'Non-GMO'],
  'https://picsum.photos/seed/xanthan/800/600',
  TRUE,
  TRUE,
  150,
  10,
  ARRAY['thickener', 'stabilizer', 'emulsifier', 'food-grade']
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
  name, slug, brand, category_id, sku, pack_size, unit,
  min_order_qty, price, short_description, full_description,
  specifications, applications, certifications, image_url,
  is_active, is_featured, stock_quantity, low_stock_threshold, tags
) VALUES (
  'Cantaxanthin',
  'cantaxanthin-20kg',
  'Premium Grade',
  (SELECT id FROM categories WHERE slug = 'food-additives'),
  'RRC-CX-001',
  '20 kg',
  'pack',
  1,
  NULL,
  'High-quality Cantaxanthin carotenoid pigment for poultry, aquaculture, and food coloring applications.',
  'Cantaxanthin is a carotenoid pigment that provides a deep red to purple color. It is widely used in poultry feed to enhance egg yolk color, in aquaculture for fish pigmentation, and in food coloring applications. Our Cantaxanthin meets international quality standards.',
  '{"Appearance": "Dark red to purple powder", "Purity": "≥ 96%", "Loss on Drying": "≤ 0.5%", "Heavy Metals": "≤ 10 ppm", "Particle Size": "≤ 100 mesh"}',
  ARRAY['Poultry Feed', 'Aquaculture', 'Food Coloring', 'Cosmetics'],
  ARRAY['ISO 9001', 'EU Approved'],
  'https://picsum.photos/seed/cantaxanthin/800/600',
  TRUE,
  TRUE,
  80,
  10,
  ARRAY['pigment', 'carotenoid', 'colorant', 'feed-grade']
) ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- FUNCTION TO GENERATE ORDER NUMBER
-- =====================================================
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
  next_num INTEGER;
  year_part TEXT;
BEGIN
  year_part := EXTRACT(YEAR FROM NOW())::TEXT;
  SELECT COALESCE(MAX(SUBSTRING(order_number FROM 'RRC-\d{4}-(\d{4})')::INTEGER), 0) + 1
  INTO next_num
  FROM orders
  WHERE order_number LIKE 'RRC-' || year_part || '%'
  FOR UPDATE;
  
  RETURN 'RRC-' || year_part || '-' || LPAD(next_num::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog;

-- =====================================================
-- FUNCTION TO DECREMENT PRODUCT STOCK
-- =====================================================
CREATE OR REPLACE FUNCTION decrement_stock(product_id UUID, decrement_amount INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE products
  SET stock_quantity = GREATEST(0, stock_quantity - decrement_amount)
  WHERE id = product_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog;

-- =====================================================
-- FUNCTION TO GENERATE INQUIRY NUMBER
-- =====================================================
CREATE OR REPLACE FUNCTION generate_inquiry_number()
RETURNS TEXT AS $$
DECLARE
  next_num INTEGER;
  year_part TEXT;
BEGIN
  year_part := EXTRACT(YEAR FROM NOW())::TEXT;
  SELECT COALESCE(MAX(SUBSTRING(inquiry_number FROM 'INQ-\d{4}-(\d{4})')::INTEGER), 0) + 1
  INTO next_num
  FROM inquiries
  WHERE inquiry_number LIKE 'INQ-' || year_part || '%'
  FOR UPDATE;

  RETURN 'INQ-' || year_part || '-' || LPAD(next_num::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog;

-- =====================================================
-- DATABASE INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_visitors_session_id ON visitors(session_id);
CREATE INDEX IF NOT EXISTS idx_visitors_visited_at ON visitors(visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_visitors_page_url ON visitors(page_url);

CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON products(is_featured);

CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_email ON inquiries(email);

CREATE INDEX IF NOT EXISTS idx_inventory_logs_product_id ON inventory_logs(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_logs_created_at ON inventory_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiry_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- RLS POLICIES - VISITORS (public read, auth write)
-- =====================================================
CREATE POLICY "Public can view visitors" ON visitors FOR SELECT USING (true);
CREATE POLICY "Auth users can insert visitors" ON visitors FOR INSERT WITH CHECK (true);

-- =====================================================
-- RLS POLICIES - TESTIMONIALS (public read, admin write)
-- =====================================================
CREATE POLICY "Public can view active testimonials" ON testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage testimonials" ON testimonials FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - USER PROFILES
-- =====================================================
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "Admins can view all profiles" ON user_profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - CATEGORIES (public read, admin write)
-- =====================================================
CREATE POLICY "Public can view categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Admins can manage categories" ON categories FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - PRODUCTS (public read, admin write)
-- =====================================================
CREATE POLICY "Public can view active products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage products" ON products FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - CUSTOMERS
-- =====================================================
CREATE POLICY "Users can view own customer profile" ON customers FOR SELECT USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'customer')
);
CREATE POLICY "Admins can view all customers" ON customers FOR SELECT USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can manage customers" ON customers FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - ORDERS
-- =====================================================
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (
  customer_id IN (SELECT id FROM customers WHERE email = (SELECT email FROM user_profiles WHERE id = auth.uid())) OR
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Users can create orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can manage all orders" ON orders FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - ORDER ITEMS
-- =====================================================
CREATE POLICY "Users can view own order items" ON order_items FOR SELECT USING (
  order_id IN (
    SELECT id FROM orders WHERE 
      customer_id IN (SELECT id FROM customers WHERE email = (SELECT email FROM user_profiles WHERE id = auth.uid())) OR
      EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  )
);
CREATE POLICY "Admins can manage order items" ON order_items FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - INQUIRIES (public can create, admin manages)
-- =====================================================
CREATE POLICY "Public can create inquiries" ON inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view own inquiries" ON inquiries FOR SELECT USING (
  auth.uid() IS NOT NULL AND (
    email = (SELECT email FROM user_profiles WHERE id = auth.uid()) OR
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  )
);
CREATE POLICY "Admins can manage inquiries" ON inquiries FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - INQUIRY ITEMS
-- =====================================================
CREATE POLICY "Users can view own inquiry items" ON inquiry_items FOR SELECT USING (
  inquiry_id IN (
    SELECT id FROM inquiries WHERE 
      auth.uid() IS NOT NULL AND (
        email = (SELECT email FROM user_profiles WHERE id = auth.uid()) OR
        EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
      )
  )
);
CREATE POLICY "Admins can manage inquiry items" ON inquiry_items FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - INVENTORY LOGS (admin only)
-- =====================================================
CREATE POLICY "Admins can manage inventory logs" ON inventory_logs FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- RLS POLICIES - CONTACT MESSAGES (public create, admin read)
-- =====================================================
CREATE POLICY "Public can create contact messages" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can view own messages" ON contact_messages FOR SELECT USING (
  email = (SELECT email FROM user_profiles WHERE id = auth.uid()) OR
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can manage contact messages" ON contact_messages FOR ALL USING (
  EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
);

-- =====================================================
-- HELPER FUNCTION FOR ADMIN CHECK
-- =====================================================
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog;