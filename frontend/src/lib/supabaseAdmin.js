import { supabase } from '@/lib/supabase';
import { deleteSupabaseCategory } from '@/lib/supabaseCategories';
import { deleteSupabaseProductsByCategory } from '@/lib/supabaseProducts';

export async function fetchSupabaseProductsByCategory(categorySlug) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', categorySlug)
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}

export async function deleteSupabaseCategoryWithProducts(categorySlug) {
  const products = await fetchSupabaseProductsByCategory(categorySlug);

  try {
    await deleteSupabaseProductsByCategory(categorySlug);
    await deleteSupabaseCategory(categorySlug);
  } catch (err) {
    if (products.length > 0) {
      const { error: rollbackError } = await supabase.from('products').insert(products);
      if (rollbackError) {
        throw new Error(`${err.message || 'Delete failed.'} Rollback also failed: ${rollbackError.message}`);
      }
    }

    throw err;
  }
}
