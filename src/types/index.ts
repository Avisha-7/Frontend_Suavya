export type SectionType = 'hero' | 'tile_grid' | 'banner' | 'designer_spotlight' | 'cta';

export interface Section {
  id: string;
  type: SectionType;
  title: string;
  subtitle: string;
  description: string;
  label: string;
  image_url: string;
  link_text: string;
  link_url: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  tiles?: Tile[];
}

export interface Tile {
  id: string;
  section_id: string;
  title: string;
  subtitle: string;
  image_url: string;
  hover_image_url: string;
  link_url: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

// ── Product catalog (new DB: zmbupoomytmktbgqogpk) ────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover_image_url: string | null;
  created_at: string;
  products?: Product[];
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  dimensions: string | null;
  price: number | null;
  is_featured: boolean;
  created_at: string;
  images?: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  sort_order: number;
  slug_suffix: string | null;
  is_primary: boolean;
  created_at: string;
}
