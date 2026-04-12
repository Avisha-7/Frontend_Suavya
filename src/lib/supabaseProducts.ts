import { createClient } from '@supabase/supabase-js';

// Separate client for the product-catalog project (zmbupoomytmktbgqogpk)
// VITE_SUPABASE_PRODUCTS_ANON_KEY must be the **anon public** key from
// Supabase Dashboard → Settings → API (NOT the service_role key)
const url  = 'https://zmbupoomytmktbgqogpk.supabase.co';
const key  = import.meta.env.VITE_SUPABASE_PRODUCTS_ANON_KEY as string;

export const supabaseProducts = createClient(url, key);
