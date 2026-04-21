import { supabase } from '@/lib/supabase';

function fromRow(row) {
  return {
    id: row.id,
    userId: row.user_id,
    label: row.label || 'Saved address',
    fullName: row.full_name || '',
    phone: row.phone || '',
    addressLine: row.address_line || '',
    city: row.city || '',
    pincode: row.pincode || '',
    gstNumber: row.gst_number || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function normalizeAddress(addressInput = {}) {
  return {
    label: addressInput.label?.trim() || 'Saved address',
    full_name: addressInput.fullName?.trim() || '',
    phone: addressInput.phone?.trim() || '',
    address_line: addressInput.addressLine?.trim() || '',
    city: addressInput.city?.trim() || '',
    pincode: addressInput.pincode?.trim() || '',
    gst_number: addressInput.gstNumber?.trim() || '',
  };
}

export async function fetchSavedAddresses(userId) {
  if (!userId) {
    return [];
  }

  const { data, error } = await supabase
    .from('user_addresses')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return (data || []).map(fromRow);
}

export async function saveUserAddress(userId, addressInput) {
  if (!userId) {
    throw new Error('User is required to save an address.');
  }

  const payload = {
    user_id: userId,
    ...normalizeAddress(addressInput),
  };

  if (addressInput.id) {
    const { data, error } = await supabase
      .from('user_addresses')
      .update(payload)
      .eq('id', addressInput.id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return fromRow(data);
  }

  const { data, error } = await supabase
    .from('user_addresses')
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return fromRow(data);
}

export async function deleteUserAddress(userId, addressId) {
  if (!userId || !addressId) {
    return;
  }

  const { error } = await supabase
    .from('user_addresses')
    .delete()
    .eq('id', addressId)
    .eq('user_id', userId);

  if (error) {
    throw error;
  }
}
