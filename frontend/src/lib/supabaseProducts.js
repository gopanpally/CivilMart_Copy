import { supabase } from '@/lib/supabase';

export async function fetchSupabaseProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function insertSupabaseProduct(product) {
  const { data, error } = await supabase.from('products').insert(product).select().single();
  if (error) throw error;
  return data;
}

export async function updateSupabaseProduct(id, product) {
  const { data, error } = await supabase.from('products').update(product).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSupabaseProduct(id) {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function updateSupabaseProductsForCategory(currentSlug, updates) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('category', currentSlug)
    .select('*');

  if (error) throw error;
  return data || [];
}

export async function deleteSupabaseProductsByCategory(categorySlug) {
  const { error } = await supabase.from('products').delete().eq('category', categorySlug);
  if (error) throw error;
}

export async function incrementSupabaseProductSales(items) {
  for (const item of items) {
    const { data: product, error: fetchError } = await supabase
      .from('products')
      .select('id, sales_count')
      .eq('id', item.id)
      .maybeSingle();

    if (fetchError) throw fetchError;
    if (!product) continue;

    const nextSalesCount = Number(product.sales_count || 0) + Number(item.quantity || 0);
    const { error: updateError } = await supabase
      .from('products')
      .update({ sales_count: nextSalesCount })
      .eq('id', item.id);

    if (updateError) throw updateError;
  }
}

export async function decrementSupabaseProductQuantity(items) {
  for (const item of items) {
    const { data: product, error: fetchError } = await supabase
      .from('products')
      .select('id, specifications')
      .eq('id', item.id)
      .maybeSingle();

    if (fetchError) throw fetchError;
    if (!product) continue;

    const currentQuantity = Math.max(0, Number(product.specifications?.quantity) || 0);
    const purchasedQuantity = Math.max(0, Number(item.quantity) || 0);
    const nextQuantity = Math.max(0, currentQuantity - purchasedQuantity);
    const nextSpecifications = {
      ...(product.specifications || {}),
      quantity: nextQuantity,
    };

    const { error: updateError } = await supabase
      .from('products')
      .update({ specifications: nextSpecifications })
      .eq('id', item.id);

    if (updateError) throw updateError;
  }
}
