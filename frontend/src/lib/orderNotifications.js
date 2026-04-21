export async function sendOrderNotification({ order, customer }) {
  const response = await fetch('/api/order-notifications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ order, customer }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Unable to send order notification.');
  }

  return response.json();
}
