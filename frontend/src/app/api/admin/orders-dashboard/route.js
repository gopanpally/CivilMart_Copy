import { getMonthRange } from '@/lib/adminOrders';

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase environment variables are missing.');
  }

  return { url, anonKey };
}

async function fetchSupabaseJson(url, { anonKey, accessToken }) {
  const response = await fetch(url, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || payload?.error_description || payload?.error || 'Supabase request failed.');
  }

  return payload;
}

export async function GET(request) {
  const authHeader = request.headers.get('authorization') || '';
  const accessToken = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!accessToken) {
    return Response.json({ ok: false, message: 'Missing admin session token.' }, { status: 401 });
  }

  try {
    const { url, anonKey } = getSupabaseConfig();
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range');
    const month = Number(searchParams.get('month'));
    const year = Number(searchParams.get('year'));

    const user = await fetchSupabaseJson(`${url}/auth/v1/user`, { anonKey, accessToken });
    const profileParams = new URLSearchParams({
      select: 'role',
      id: `eq.${user.id}`,
    });

    const profiles = await fetchSupabaseJson(`${url}/rest/v1/profiles?${profileParams.toString()}`, {
      anonKey,
      accessToken,
    });
    const role = profiles?.[0]?.role || 'user';

    if (role !== 'admin') {
      return Response.json({ ok: false, message: 'Admin access only.' }, { status: 403 });
    }

    const orderParams = new URLSearchParams({
      select: '*',
      order: 'created_at.desc',
    });

    if (range !== 'all') {
      if (!Number.isInteger(month) || month < 0 || month > 11 || !Number.isInteger(year)) {
        return Response.json({ ok: false, message: 'Invalid month or year.' }, { status: 400 });
      }

      const { start, end } = getMonthRange(year, month);
      orderParams.append('created_at', `gte.${start}`);
      orderParams.append('created_at', `lt.${end}`);
    }

    const orders = await fetchSupabaseJson(`${url}/rest/v1/orders?${orderParams.toString()}`, {
      anonKey,
      accessToken,
    });

    return Response.json({ ok: true, orders: orders || [] });
  } catch (error) {
    return Response.json(
      { ok: false, message: error.message || 'Unable to load admin dashboard.' },
      { status: 500 },
    );
  }
}
