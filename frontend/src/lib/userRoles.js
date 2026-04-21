import { supabase } from '@/lib/supabase';

export async function ensureUserProfile(user) {
  if (!user?.id) {
    return;
  }

  const { data: existingProfile } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', user.id)
    .maybeSingle();

  if (existingProfile) {
    return;
  }

  await supabase.from('profiles').insert({
    id: user.id,
    email: user.email || '',
    role: 'user',
  });
}

export async function fetchUserRole(userId) {
  if (!userId) {
    return 'guest';
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    return 'user';
  }

  return data?.role || 'user';
}
