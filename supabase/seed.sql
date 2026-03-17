-- ═══════════════════════════════════════
--  Photo Frame Store — Seed Data
-- ═══════════════════════════════════════

-- Categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Classic Wooden', 'classic', 'Timeless wooden frames with rich finishes', 1),
  ('Modern Minimal', 'modern', 'Clean lines and contemporary design', 2),
  ('Vintage', 'vintage', 'Antique-inspired frames with character', 3),
  ('Gallery Walls', 'gallery', 'Sets designed for gallery wall arrangements', 4),
  ('Collage', 'collage', 'Multi-photo frames for your favourite moments', 5),
  ('Floating', 'floating', 'Elegant floating frames for a modern look', 6)
ON CONFLICT (slug) DO NOTHING;

-- Products
INSERT INTO products (name, slug, price, sale_price, category_id, stock_qty, description, is_featured, images) VALUES
  ('Rosewood Classic', 'rosewood-classic', 799, 599, 1, 45, 'Premium rosewood frame with velvet backing. Available in multiple sizes.', true, '[]'),
  ('Nordic White', 'nordic-white', 599, NULL, 2, 30, 'Minimalist white frame with clean edges. Perfect for modern interiors.', true, '[]'),
  ('Brass Vintage', 'brass-vintage', 1299, 999, 3, 12, 'Antique brass frame with ornate corner details and aged patina.', true, '[]'),
  ('Shadow Box', 'shadow-box', 899, NULL, 2, 25, 'Deep shadow box frame for 3D art and memorabilia.', true, '[]'),
  ('Walnut Prime', 'walnut-prime', 649, NULL, 1, 50, 'Rich walnut finish with premium glass and secure backing.', false, '[]'),
  ('Ivory Minimal', 'ivory-minimal', 449, 349, 2, 40, 'Ultra-thin ivory frame with floating mount effect.', false, '[]'),
  ('Bamboo Zen', 'bamboo-zen', 999, NULL, 6, 18, 'Eco-friendly bamboo frame with natural grain patterns.', false, '[]'),
  ('Metro Black', 'metro-black', 549, NULL, 2, 35, 'Sleek matte black frame for urban interiors.', false, '[]'),
  ('Copper Edge', 'copper-edge', 1099, 899, 3, 15, 'Brushed copper frame with industrial-chic appeal.', false, '[]'),
  ('Oak Natural', 'oak-natural', 749, NULL, 1, 28, 'Solid oak frame with natural finish and grain visibility.', false, '[]'),
  ('Silver Modern', 'silver-modern', 899, NULL, 2, 22, 'Polished silver frame with anti-tarnish coating.', false, '[]'),
  ('Mahogany Royal', 'mahogany-royal', 1599, 1299, 1, 10, 'Luxurious mahogany frame with gold accent trim.', true, '[]'),
  ('Gallery Set - Classic', 'gallery-set-classic', 2499, 1999, 4, 15, 'Set of 5 matching frames for a stunning gallery wall.', true, '[]'),
  ('Collage 9-Grid', 'collage-9-grid', 1299, NULL, 5, 20, '9-photo collage frame with equal-sized openings.', false, '[]'),
  ('Float Glass', 'float-glass', 799, NULL, 6, 30, 'Double glass floating frame for a suspended effect.', false, '[]')
ON CONFLICT (slug) DO NOTHING;

-- Coupons
INSERT INTO coupons (code, type, value, max_discount, min_order_value, max_uses, expiry_at) VALUES
  ('WELCOME15', 'percentage', 15, 500, 499, 100, '2026-06-30 23:59:59+05:30'),
  ('FLAT200', 'fixed', 200, NULL, 999, 50, '2026-04-30 23:59:59+05:30'),
  ('SUMMER10', 'percentage', 10, 300, 599, 200, '2026-08-31 23:59:59+05:30')
ON CONFLICT (code) DO NOTHING;

-- Shipping Zones
INSERT INTO shipping_zones (name, description, rate, free_above, estimated_days_min, estimated_days_max, is_cod_available) VALUES
  ('Metro Cities', 'Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata', 49, 999, 3, 5, true),
  ('Rest of India', 'All other serviceable pincodes', 79, 1499, 5, 7, true),
  ('Remote Areas', 'Northeast, J&K, Ladakh, Andaman & Nicobar', 149, NULL, 7, 10, false);
