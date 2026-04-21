import { supabase } from '@/lib/supabase';

export async function fetchSupabaseCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function insertSupabaseCategory(category) {
  const { data, error } = await supabase.from('categories').insert(category).select().single();
  if (error) throw error;
  return data;
}

export async function updateSupabaseCategory(slug, category) {
  const { data, error } = await supabase.from('categories').update(category).eq('slug', slug).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSupabaseCategory(slug) {
  const { error } = await supabase.from('categories').delete().eq('slug', slug);
  if (error) throw error;
}
