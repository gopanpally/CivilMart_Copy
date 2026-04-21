export function getMonthRange(year, month) {
  const safeYear = Number(year);
  const safeMonth = Number(month);
  const rangeStart = new Date(Date.UTC(safeYear, safeMonth, 1, 0, 0, 0, 0));
  const rangeEnd = new Date(Date.UTC(safeYear, safeMonth + 1, 1, 0, 0, 0, 0));

  return {
    start: rangeStart.toISOString(),
    end: rangeEnd.toISOString(),
  };
}

export function buildAdminOrderYearOptions(totalYears = 5) {
  const currentYear = new Date().getUTCFullYear();

  return Array.from({ length: totalYears }, (_, index) => currentYear - index);
}

export async function fetchAdminDashboardOrders({ month, year, accessToken }) {
  if (!accessToken) {
    throw new Error('Admin session is required.');
  }

  const searchParams = new URLSearchParams();

  if (month === 'all' || year === 'all') {
    searchParams.set('range', 'all');
  } else {
    searchParams.set('month', String(month));
    searchParams.set('year', String(year));
  }

  const response = await fetch(`/api/admin/orders-dashboard?${searchParams.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || 'Unable to load admin dashboard data.');
  }

  return payload.orders || [];
}

export async function updateAdminOrderStatus({ orderId, orderStatus, accessToken }) {
  if (!accessToken) {
    throw new Error('Admin session is required.');
  }

  const response = await fetch(`/api/admin/orders/${orderId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ orderStatus }),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || 'Unable to update order status.');
  }

  return {
    order: payload?.order,
    notificationWarning: payload?.notificationWarning || '',
  };
}
