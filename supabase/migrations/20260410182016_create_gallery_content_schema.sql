/*
  # Gallery Content Schema

  ## Summary
  Creates a fully dynamic content management system for a luxury design gallery website.

  ## New Tables

  ### `sections`
  Represents all page content blocks in display order.
  - `id` (uuid, PK)
  - `type` - one of: hero, tile_grid, banner, designer_spotlight, cta
  - `title` - main heading text
  - `subtitle` - secondary heading or designer name
  - `description` - long-form text (used in designer spotlights)
  - `label` - small all-caps label above title (e.g., "STATEMENT SEATING")
  - `image_url` - primary image
  - `link_text` - CTA button label
  - `link_url` - CTA destination
  - `display_order` - controls page order
  - `is_active` - toggle visibility

  ### `tiles`
  Individual product/content tiles inside a tile_grid section.
  - `id` (uuid, PK)
  - `section_id` (FK -> sections)
  - `title` - product name
  - `subtitle` - e.g., "by Designer Name"
  - `image_url` - default image
  - `hover_image_url` - image shown on hover
  - `link_url` - destination link
  - `display_order` - grid order
  - `is_active` - toggle visibility

  ## Security
  - RLS enabled on both tables
  - Public SELECT for active content (anon + authenticated)
  - INSERT/UPDATE/DELETE restricted to authenticated users (admin)

  ## Seed Data
  Includes placeholder sections and tiles so the page renders immediately.
*/

CREATE TABLE IF NOT EXISTS sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('hero', 'tile_grid', 'banner', 'designer_spotlight', 'cta')),
  title text DEFAULT '',
  subtitle text DEFAULT '',
  description text DEFAULT '',
  label text DEFAULT '',
  image_url text DEFAULT '',
  link_text text DEFAULT '',
  link_url text DEFAULT '#',
  display_order integer NOT NULL DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id uuid REFERENCES sections(id) ON DELETE CASCADE,
  title text DEFAULT '',
  subtitle text DEFAULT '',
  image_url text DEFAULT '',
  hover_image_url text DEFAULT '',
  link_url text DEFAULT '#',
  display_order integer NOT NULL DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE tiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active sections"
  ON sections FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can insert sections"
  ON sections FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update sections"
  ON sections FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete sections"
  ON sections FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Public can view active tiles"
  ON tiles FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can insert tiles"
  ON tiles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update tiles"
  ON tiles FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete tiles"
  ON tiles FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_sections_display_order ON sections(display_order);
CREATE INDEX IF NOT EXISTS idx_tiles_section_id ON tiles(section_id);
CREATE INDEX IF NOT EXISTS idx_tiles_display_order ON tiles(display_order);

INSERT INTO sections (type, label, title, subtitle, description, image_url, link_text, link_url, display_order) VALUES
(
  'hero',
  'OPEN BY APPOINTMENT',
  'Where Art Meets Living',
  'A curated gallery of exceptional design objects, furniture, and fine art for the discerning collector.',
  '',
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'Explore the Collection',
  '#',
  10
),
(
  'tile_grid',
  'STATEMENT SEATING',
  'Chair & Lounge',
  '',
  '',
  '',
  '',
  '',
  20
),
(
  'banner',
  'CURRENT COLLECTION',
  'Studio Collection',
  '',
  '',
  'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'View Collection',
  '#',
  30
),
(
  'designer_spotlight',
  'DESIGNER SPOTLIGHT',
  'Designer Name',
  'Artist & Sculptor',
  'Enter a brief biography or statement about this featured designer here. Describe their background, influences, artistic practice, and what makes their work distinctive. This text will be replaced with your content.',
  'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'View Works',
  '#',
  40
),
(
  'banner',
  'FEATURED COLLECTION',
  'Soft Witness',
  '',
  '',
  'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'View Collection',
  '#',
  50
),
(
  'tile_grid',
  'FEATURED DESIGNER',
  'Designer Works',
  '',
  '',
  '',
  '',
  '',
  60
),
(
  'banner',
  'NEW ARRIVAL',
  'The Downing Street Table',
  '',
  '',
  'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'View Product',
  '#',
  70
),
(
  'tile_grid',
  'LUXURY LIGHTING',
  'Lighting Objects',
  '',
  '',
  '',
  '',
  '',
  80
),
(
  'banner',
  'JUST ARRIVED',
  'See What''s New',
  '',
  '',
  'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'Shop New Arrivals',
  '#',
  90
),
(
  'cta',
  'TRADE PROGRAM',
  'Member of the Trade?',
  '',
  'We offer exclusive access and pricing for qualified trade professionals including interior designers, architects, and hospitality buyers.',
  '',
  'Apply to Our Trade Program',
  '#',
  100
);

DO $$
DECLARE
  seating_id uuid;
  featured_id uuid;
  lighting_id uuid;
BEGIN
  SELECT id INTO seating_id FROM sections WHERE label = 'STATEMENT SEATING' LIMIT 1;
  SELECT id INTO featured_id FROM sections WHERE label = 'FEATURED DESIGNER' LIMIT 1;
  SELECT id INTO lighting_id FROM sections WHERE label = 'LUXURY LIGHTING' LIMIT 1;

  INSERT INTO tiles (section_id, title, subtitle, image_url, hover_image_url, link_url, display_order) VALUES
  (seating_id, 'Lounge Chair I', 'Add Designer Name', 'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 1),
  (seating_id, 'Arc Chair', 'Add Designer Name', 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 2),
  (seating_id, 'Perch Stool', 'Add Designer Name', 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 3),
  (seating_id, 'Studio Bench', 'Add Designer Name', 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 4),

  (featured_id, 'Bar Cabinet', 'Add Designer Name', 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 1),
  (featured_id, 'Tall Bookcase', 'Add Designer Name', 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 2),
  (featured_id, 'Side Table', 'Add Designer Name', 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 3),
  (featured_id, 'Dining Table', 'Add Designer Name', 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 4),

  (lighting_id, 'Floor Light No. 1', 'Add Designer Name', 'https://images.pexels.com/photos/2826787/pexels-photo-2826787.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/2826787/pexels-photo-2826787.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 1),
  (lighting_id, 'Cocktail Lamp', 'Add Designer Name', 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 2),
  (lighting_id, 'Standing Object', 'Add Designer Name', 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 3),
  (lighting_id, 'Perception Lamp', 'Add Designer Name', 'https://images.pexels.com/photos/1438248/pexels-photo-1438248.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/1438248/pexels-photo-1438248.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-100', '#', 4);
END $$;
