import { useState, useEffect } from 'react';
import { supabaseProducts } from '../lib/supabaseProducts';

export interface InstallationImage {
  id: string;
  installation_id: string;
  url: string;
  sort_order: number;
  is_thumbnail: boolean;
}

export interface Installation {
  id: string;
  name: string;
  name_1: string;
  location: string;
  slug: string;
  description: string;
  images: InstallationImage[];
  thumbnail?: InstallationImage;
}

const isBrowserRenderable = (url: string) =>
  !url.match(/\.(heic|heif)$/i);

export function useInstallations() {
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [{ data: instData }, { data: imgData }] = await Promise.all([
          supabaseProducts.from('installations').select('*').order('sort_order', { ascending: true, nullsFirst: false }).order('created_at', { ascending: true }),
          supabaseProducts.from('installation_images').select('*').order('sort_order', { ascending: true }),
        ]);

        const usable = (imgData ?? []).filter((img: InstallationImage) => isBrowserRenderable(img.url));

        const enriched: Installation[] = (instData ?? []).map((inst: Installation) => {
          const imgs = usable.filter((img: InstallationImage) => img.installation_id === inst.id);
          const thumbnail = imgs.find((img: InstallationImage) => img.is_thumbnail) ?? imgs[0];
          return { ...inst, images: imgs, thumbnail };
        });

        setInstallations(enriched);
      } catch (err) {
        console.error('Failed to load installations', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  return { installations, loading };
}
