import { buildOrderStatusUpdateEmail } from '@/lib/orderNotificationTemplates';
import { canTransitionOrderStatus, formatOrderStatusLabel, isValidOrderStatus } from '@/lib/orderStatus';
import { sendResendEmail } from '@/lib/server/resend';

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase environment variables are missing.');
  }

  return { url, anonKey };
}

async function fetchSupabaseJson(url, { method = 'GET', anonKey, accessToken, body }) {
  const response = await fetch(url, {
    method,
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || payload?.error_description || payload?.error || 'Supabase request failed.');
  }

  return payload;
}

async function requireAdmin({ accessToken, anonKey, url }) {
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
    throw new Error('Admin access only.');
  }
}

async function sendStatusEmail({ order, status }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_NOTIFICATION_FROM;
  const customerEmail = order?.user_email;

  if (!apiKey || !from || !customerEmail) {
    return;
  }

  const email = buildOrderStatusUpdateEmail({
    order: {
      ...order,
      order_status: status,
    },
    customer: {
      email: customerEmail,
      fullName: order?.shipping_address?.fullName,
      phone: order?.shipping_address?.phone,
    },
    status,
  });

  await sendResendEmail({
    apiKey,
    from,
    to: customerEmail,
    subject: `CivilMart order ${order.id} is now ${formatOrderStatusLabel(status)}`,
    html: email.html,
    text: email.text,
  });
}

export async function PATCH(request, context) {
  const authHeader = request.headers.get('authorization') || '';
  const accessToken = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!accessToken) {
    return Response.json({ ok: false, message: 'Missing admin session token.' }, { status: 401 });
  }

  try {
    const { id } = await Promise.resolve(context.params);
    const body = await request.json();
    const nextStatus = formatOrderStatusLabel(body?.orderStatus);

    if (!id) {
      return Response.json({ ok: false, message: 'Order ID is required.' }, { status: 400 });
    }

    if (!isValidOrderStatus(nextStatus) || nextStatus === 'Placed') {
      return Response.json({ ok: false, message: 'Invalid order status.' }, { status: 400 });
    }

    const { url, anonKey } = getSupabaseConfig();
    await requireAdmin({ accessToken, anonKey, url });

    const orderParams = new URLSearchParams({
      select: '*',
      id: `eq.${id}`,
      limit: '1',
    });
    const existingOrders = await fetchSupabaseJson(`${url}/rest/v1/orders?${orderParams.toString()}`, {
      anonKey,
      accessToken,
    });
    const existingOrder = existingOrders?.[0];

    if (!existingOrder) {
      return Response.json({ ok: false, message: 'Order not found.' }, { status: 404 });
    }

    if (!canTransitionOrderStatus(existingOrder.order_status, nextStatus)) {
      return Response.json({ ok: false, message: 'You cannot move an order back to a previous step.' }, { status: 400 });
    }

    const updatedOrders = await fetchSupabaseJson(
      `${url}/rest/v1/orders?id=eq.${id}&select=*`,
      {
        method: 'PATCH',
        anonKey,
        accessToken,
        body: {
          order_status: nextStatus,
        },
      },
    );

    const updatedOrder = updatedOrders?.[0];

    if (!updatedOrder) {
      throw new Error('Order status update did not return an updated row.');
    }

    let notificationWarning = '';

    try {
      await sendStatusEmail({
        order: updatedOrder,
        status: nextStatus,
      });
    } catch (emailError) {
      notificationWarning = emailError.message || 'Order status changed, but the customer email could not be sent.';
      console.error('Order status email failed:', notificationWarning);
    }

    return Response.json({ ok: true, order: updatedOrder, notificationWarning });
  } catch (error) {
    console.error('Admin order update failed:', error);
    const status =
      error.message === 'Admin access only.'
        ? 403
        : 500;

    return Response.json(
      { ok: false, message: error.message || 'Unable to update order status.' },
      { status },
    );
  }
}
