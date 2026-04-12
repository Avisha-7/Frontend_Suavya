import { useState, useEffect } from 'react';
import { supabaseProducts } from '../lib/supabaseProducts';
import type { Category, Product, ProductImage } from '../types';

export function useProducts() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        // 1 – categories (ordered by id since they use sequential UUIDs)
        const { data: cats, error: catErr } = await supabaseProducts
          .from('categories')
          .select('*')
          .order('sort_order', { ascending: true, nullsFirst: false })
          .order('name', { ascending: true });
        if (catErr) throw catErr;

        // 2 – products
        const { data: prods, error: prodErr } = await supabaseProducts
          .from('products')
          .select('*')
          .order('sort_order', { ascending: true, nullsFirst: false })
          .order('name', { ascending: true });
        if (prodErr) throw prodErr;

        // 3 – product images (sorted so primary comes first)
        const { data: imgs, error: imgErr } = await supabaseProducts
          .from('product_images')
          .select('*')
          .order('sort_order', { ascending: true });
        if (imgErr) throw imgErr;

        // Attach images → products
        const productsWithImages: Product[] = (prods as Product[]).map((p) => ({
          ...p,
          images: (imgs as ProductImage[]).filter((img) => img.product_id === p.id),
        }));

        // Attach products → categories
        const enriched: Category[] = (cats as Category[]).map((cat) => ({
          ...cat,
          products: productsWithImages.filter((p) => p.category_id === cat.id),
        }));

        setCategories(enriched);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, []);

  return { categories, loading, error };
}
