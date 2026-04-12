import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Section, Tile } from '../types';

export function useContent() {
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContent() {
      try {
        const { data: sectionsData, error: sectionsError } = await supabase
          .from('sections')
          .select('*')
          .order('display_order', { ascending: true });

        if (sectionsError) throw sectionsError;

        const { data: tilesData, error: tilesError } = await supabase
          .from('tiles')
          .select('*')
          .order('display_order', { ascending: true });

        if (tilesError) throw tilesError;

        const enriched = (sectionsData as Section[]).map((section) => ({
          ...section,
          tiles: (tilesData as Tile[]).filter((t) => t.section_id === section.id),
        }));

        setSections(enriched);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load content');
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, []);

  return { sections, loading, error };
}
