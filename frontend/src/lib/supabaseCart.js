import { supabase } from '@/lib/supabase';

export async function fetchUserCart(userId) {
  if (!userId) {
    return [];
  }

  const { data, error } = await supabase
    .from('user_carts')
    .select('items')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Array.isArray(data?.items) ? data.items : [];
}

export async function saveUserCart(userId, items) {
  if (!userId) {
    throw new Error('User is required to save cart.');
  }

  const { error } = await supabase
    .from('user_carts')
    .upsert({ user_id: userId, items }, { onConflict: 'user_id' });

  if (error) {
    throw error;
  }
}
