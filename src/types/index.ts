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
