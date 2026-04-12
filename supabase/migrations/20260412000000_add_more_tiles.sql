/*
  # Add More Tiles

  Adds 8 additional tiles to each of the three tile_grid sections:
    - STATEMENT SEATING  (chairs, benches, ottomans)
    - FEATURED DESIGNER  (tables, cabinets, objects)
    - LUXURY LIGHTING    (floor lamps, pendants, table lamps)

  Run this in the Supabase SQL Editor (project dashboard → SQL Editor → New query).
  It uses hard-coded section UUIDs queried from the live database.
*/

DO $$
DECLARE
  seating_id  uuid := 'ea93343c-e44a-49a8-af79-d4146234d8d9';
  featured_id uuid := 'bf652f44-7195-48eb-ab9f-2f90a47e2850';
  lighting_id uuid := '5804abd5-3091-4e05-a0a5-02cd6b2c4ef1';
BEGIN

  /* ── STATEMENT SEATING — 8 more pieces (orders 5-12) ── */
  INSERT INTO tiles (section_id, title, subtitle, image_url, hover_image_url, link_url, display_order) VALUES

  (seating_id, 'Kona Lounge Chair',  'Viso Project',
    'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 5),

  (seating_id, 'Orbit Armchair',    'Atelier Oì',
    'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 6),

  (seating_id, 'Oslo Bench',        'Bohinc Studio',
    'https://images.pexels.com/photos/271795/pexels-photo-271795.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/271795/pexels-photo-271795.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 7),

  (seating_id, 'Wing Chair No. 2',  'Studio Zeren',
    'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 8),

  (seating_id, 'Petal Settee',      'Natalia Criado',
    'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 9),

  (seating_id, 'Shell Seat',        'Apparatus',
    'https://images.pexels.com/photos/963486/pexels-photo-963486.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/963486/pexels-photo-963486.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 10),

  (seating_id, 'Rocking Form',      'David Weeks',
    'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 11),

  (seating_id, 'Tusk Ottoman',      'Studio Job',
    'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 12);


  /* ── FEATURED DESIGNER — 8 more pieces (orders 5-12) ── */
  INSERT INTO tiles (section_id, title, subtitle, image_url, hover_image_url, link_url, display_order) VALUES

  (featured_id, 'Media Console',    'Viso Project',
    'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 5),

  (featured_id, 'Entry Table',      'Bohinc Studio',
    'https://images.pexels.com/photos/2180883/pexels-photo-2180883.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2180883/pexels-photo-2180883.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 6),

  (featured_id, 'Display Shelf',    'Atelier Oì',
    'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 7),

  (featured_id, 'Credenza No. 1',   'Studio Zeren',
    'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 8),

  (featured_id, 'Coffee Table',     'Natalia Criado',
    'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 9),

  (featured_id, 'Accent Chest',     'Apparatus',
    'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 10),

  (featured_id, 'Vanity Console',   'Studio Job',
    'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 11),

  (featured_id, 'Object No. 3',     'David Weeks',
    'https://images.pexels.com/photos/3944379/pexels-photo-3944379.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3944379/pexels-photo-3944379.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 12);


  /* ── LUXURY LIGHTING — 8 more pieces (orders 5-12) ── */
  INSERT INTO tiles (section_id, title, subtitle, image_url, hover_image_url, link_url, display_order) VALUES

  (lighting_id, 'Arc Floor Lamp',      'Atelier Oì',
    'https://images.pexels.com/photos/2254065/pexels-photo-2254065.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2254065/pexels-photo-2254065.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 5),

  (lighting_id, 'Table Lamp No. 3',   'Bohinc Studio',
    'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 6),

  (lighting_id, 'Dome Pendant',        'Viso Project',
    'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 7),

  (lighting_id, 'Coil Light',          'Studio Zeren',
    'https://images.pexels.com/photos/3555615/pexels-photo-3555615.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3555615/pexels-photo-3555615.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 8),

  (lighting_id, 'Column Lamp',         'Apparatus',
    'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 9),

  (lighting_id, 'Eclipse Sconce',      'Natalia Criado',
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 10),

  (lighting_id, 'Ribbon Floor Light',  'Studio Job',
    'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 11),

  (lighting_id, 'Tripod Lamp',         'David Weeks',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80',
    '#', 12);

END $$;
