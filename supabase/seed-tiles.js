/**
 * Seed more tiles into Supabase.
 *
 * Usage:
 *   SUPABASE_SERVICE_ROLE_KEY=<your-key> node supabase/seed-tiles.js
 *
 * OR add the key to bolt project/.env as SUPABASE_SERVICE_ROLE_KEY and run:
 *   node supabase/seed-tiles.js
 *
 * The service role key is in your Supabase dashboard:
 *   Project Settings → API → service_role (secret)
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const { createClient } = require('../node_modules/@supabase/supabase-js/dist/main/index.js');

const SUPABASE_URL          = 'https://bfqonupfudbiivmwnlqp.supabase.co';
const SUPABASE_SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_SERVICE_KEY) {
  console.error('❌  Missing SUPABASE_SERVICE_ROLE_KEY in environment.');
  console.error('   Add it to bolt project/.env or pass it inline:');
  console.error('   SUPABASE_SERVICE_ROLE_KEY=<key> node supabase/seed-tiles.js');
  process.exit(1);
}

// Service-role client bypasses RLS
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false },
});

const SECTION_IDS = {
  seating:  'ea93343c-e44a-49a8-af79-d4146234d8d9',
  featured: 'bf652f44-7195-48eb-ab9f-2f90a47e2850',
  lighting: '5804abd5-3091-4e05-a0a5-02cd6b2c4ef1',
};

function img(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;
}
function imgHover(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600&sat=-80`;
}

const NEW_TILES = [
  /* ── Statement Seating (orders 5-12) ─────────────────────── */
  { section_id: SECTION_IDS.seating, title: 'Kona Lounge Chair',  subtitle: 'Viso Project',    image_url: img(2062431), hover_image_url: imgHover(2062431), link_url: '#', display_order: 5 },
  { section_id: SECTION_IDS.seating, title: 'Orbit Armchair',     subtitle: 'Atelier Oì',       image_url: img(116910),  hover_image_url: imgHover(116910),  link_url: '#', display_order: 6 },
  { section_id: SECTION_IDS.seating, title: 'Oslo Bench',         subtitle: 'Bohinc Studio',    image_url: img(271795),  hover_image_url: imgHover(271795),  link_url: '#', display_order: 7 },
  { section_id: SECTION_IDS.seating, title: 'Wing Chair No. 2',   subtitle: 'Studio Zeren',     image_url: img(1648776), hover_image_url: imgHover(1648776), link_url: '#', display_order: 8 },
  { section_id: SECTION_IDS.seating, title: 'Petal Settee',       subtitle: 'Natalia Criado',   image_url: img(276583),  hover_image_url: imgHover(276583),  link_url: '#', display_order: 9 },
  { section_id: SECTION_IDS.seating, title: 'Shell Seat',         subtitle: 'Apparatus',        image_url: img(963486),  hover_image_url: imgHover(963486),  link_url: '#', display_order: 10 },
  { section_id: SECTION_IDS.seating, title: 'Rocking Form',       subtitle: 'David Weeks',      image_url: img(1571453), hover_image_url: imgHover(1571453), link_url: '#', display_order: 11 },
  { section_id: SECTION_IDS.seating, title: 'Tusk Ottoman',       subtitle: 'Studio Job',       image_url: img(3049121), hover_image_url: imgHover(3049121), link_url: '#', display_order: 12 },

  /* ── Featured Designer (orders 5-12) ─────────────────────── */
  { section_id: SECTION_IDS.featured, title: 'Media Console',    subtitle: 'Viso Project',     image_url: img(1743229), hover_image_url: imgHover(1743229), link_url: '#', display_order: 5 },
  { section_id: SECTION_IDS.featured, title: 'Entry Table',      subtitle: 'Bohinc Studio',    image_url: img(2180883), hover_image_url: imgHover(2180883), link_url: '#', display_order: 6 },
  { section_id: SECTION_IDS.featured, title: 'Display Shelf',    subtitle: 'Atelier Oì',       image_url: img(1090638), hover_image_url: imgHover(1090638), link_url: '#', display_order: 7 },
  { section_id: SECTION_IDS.featured, title: 'Credenza No. 1',   subtitle: 'Studio Zeren',     image_url: img(667838),  hover_image_url: imgHover(667838),  link_url: '#', display_order: 8 },
  { section_id: SECTION_IDS.featured, title: 'Coffee Table',     subtitle: 'Natalia Criado',   image_url: img(279746),  hover_image_url: imgHover(279746),  link_url: '#', display_order: 9 },
  { section_id: SECTION_IDS.featured, title: 'Accent Chest',     subtitle: 'Apparatus',        image_url: img(2121121), hover_image_url: imgHover(2121121), link_url: '#', display_order: 10 },
  { section_id: SECTION_IDS.featured, title: 'Vanity Console',   subtitle: 'Studio Job',       image_url: img(1457842), hover_image_url: imgHover(1457842), link_url: '#', display_order: 11 },
  { section_id: SECTION_IDS.featured, title: 'Object No. 3',     subtitle: 'David Weeks',      image_url: img(3944379), hover_image_url: imgHover(3944379), link_url: '#', display_order: 12 },

  /* ── Luxury Lighting (orders 5-12) ───────────────────────── */
  { section_id: SECTION_IDS.lighting, title: 'Arc Floor Lamp',     subtitle: 'Atelier Oì',      image_url: img(2254065), hover_image_url: imgHover(2254065), link_url: '#', display_order: 5 },
  { section_id: SECTION_IDS.lighting, title: 'Table Lamp No. 3',   subtitle: 'Bohinc Studio',   image_url: img(380769),  hover_image_url: imgHover(380769),  link_url: '#', display_order: 6 },
  { section_id: SECTION_IDS.lighting, title: 'Dome Pendant',       subtitle: 'Viso Project',    image_url: img(2062426), hover_image_url: imgHover(2062426), link_url: '#', display_order: 7 },
  { section_id: SECTION_IDS.lighting, title: 'Coil Light',         subtitle: 'Studio Zeren',    image_url: img(3555615), hover_image_url: imgHover(3555615), link_url: '#', display_order: 8 },
  { section_id: SECTION_IDS.lighting, title: 'Column Lamp',        subtitle: 'Apparatus',       image_url: img(1350789), hover_image_url: imgHover(1350789), link_url: '#', display_order: 9 },
  { section_id: SECTION_IDS.lighting, title: 'Eclipse Sconce',     subtitle: 'Natalia Criado',  image_url: img(1643383), hover_image_url: imgHover(1643383), link_url: '#', display_order: 10 },
  { section_id: SECTION_IDS.lighting, title: 'Ribbon Floor Light', subtitle: 'Studio Job',      image_url: img(2079249), hover_image_url: imgHover(2079249), link_url: '#', display_order: 11 },
  { section_id: SECTION_IDS.lighting, title: 'Tripod Lamp',        subtitle: 'David Weeks',     image_url: img(1571460), hover_image_url: imgHover(1571460), link_url: '#', display_order: 12 },
];

async function seed() {
  console.log(`Inserting ${NEW_TILES.length} tiles across 3 sections…\n`);

  const { data, error } = await supabase.from('tiles').insert(NEW_TILES).select('id, title');

  if (error) {
    console.error('❌  Insert failed:', error.message);
    process.exit(1);
  }

  console.log(`✅  Inserted ${data.length} tiles:`);
  data.forEach(t => console.log(`   • ${t.title}  (${t.id})`));
}

seed();
