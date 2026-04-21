function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

function formatItems(items = []) {
  if (!Array.isArray(items) || items.length === 0) {
    return '<li>No items provided</li>';
  }

  return items
    .map((item) => {
      const name = escapeHtml(item.name || 'Item');
      const quantity = Number(item.quantity || item.qty || 0);
      const price = formatCurrency(Number(item.price || 0) * quantity);
      return `<li>${name} x ${quantity} - ${price}</li>`;
    })
    .join('');
}

function formatAddress(address = {}) {
  return [address.addressLine, address.city, address.pincode]
    .filter(Boolean)
    .join(', ');
}

function getOrderDetails({ order, customer }) {
  const orderId = escapeHtml(order?.id || order?.invoiceNumber || 'New order');
  const total = formatCurrency(order?.total_amount || order?.totalPrice);
  const fullName = escapeHtml(customer?.fullName || order?.shipping_address?.fullName || 'Customer');
  const phone = escapeHtml(customer?.phone || order?.shipping_address?.phone || '');
  const addressLine = escapeHtml(formatAddress(order?.shipping_address || {}));

  return { orderId, total, fullName, phone, addressLine };
}

export function buildCustomerOrderEmail({ order, customer }) {
  const { orderId, total, fullName, phone, addressLine } = getOrderDetails({ order, customer });

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.5">
      <h1 style="font-size:22px;margin:0 0 16px">Thanks for your order</h1>
      <p>Hi ${fullName}, your CivilMart order has been placed successfully.</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Total:</strong> ${total}</p>
      <h2 style="font-size:16px;margin:24px 0 8px">Items</h2>
      <ul>${formatItems(order?.items)}</ul>
      <h2 style="font-size:16px;margin:24px 0 8px">Delivery details</h2>
      <p>${fullName}${phone ? `<br>${phone}` : ''}${addressLine ? `<br>${addressLine}` : ''}</p>
      <p style="margin-top:24px;color:#475569">We will contact you soon with delivery updates and next steps.</p>
    </div>
  `;

  const text = [
    `Thanks for your order: ${orderId}`,
    `Customer: ${customer?.fullName || order?.shipping_address?.fullName || 'Customer'}`,
    `Total: ${total}`,
    `Phone: ${customer?.phone || order?.shipping_address?.phone || ''}`,
    `Address: ${formatAddress(order?.shipping_address || {})}`,
    'We will contact you soon with delivery updates and next steps.',
  ].join('\n');

  return { html, text };
}

export function buildAdminOrderEmail({ order, customer }) {
  const { orderId, total, fullName, phone, addressLine } = getOrderDetails({ order, customer });
  const customerEmail = escapeHtml(customer?.email || order?.user_email || '');
  const itemCount = Array.isArray(order?.items)
    ? order.items.reduce((count, item) => count + Number(item.quantity || item.qty || 0), 0)
    : 0;

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.5">
      <h1 style="font-size:22px;margin:0 0 16px">New order placed</h1>
      <p>A new order has been placed on CivilMart.</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Total:</strong> ${total}</p>
      <p><strong>Items count:</strong> ${itemCount}</p>
      <h2 style="font-size:16px;margin:24px 0 8px">Customer details</h2>
      <p>
        ${fullName}
        ${customerEmail ? `<br>${customerEmail}` : ''}
        ${phone ? `<br>${phone}` : ''}
        ${addressLine ? `<br>${addressLine}` : ''}
      </p>
      <h2 style="font-size:16px;margin:24px 0 8px">Ordered items</h2>
      <ul>${formatItems(order?.items)}</ul>
      <p style="margin-top:24px;color:#475569">Please review and process this order in the admin workflow.</p>
    </div>
  `;

  const text = [
    `New order placed: ${orderId}`,
    `Total: ${total}`,
    `Items count: ${itemCount}`,
    `Customer: ${customer?.fullName || order?.shipping_address?.fullName || 'Customer'}`,
    `Email: ${customer?.email || order?.user_email || ''}`,
    `Phone: ${customer?.phone || order?.shipping_address?.phone || ''}`,
    `Address: ${formatAddress(order?.shipping_address || {})}`,
    `Items: ${(order?.items || [])
      .map((item) => `${item.name || 'Item'} x ${Number(item.quantity || item.qty || 0)}`)
      .join(', ')}`,
    'Please review and process this order in the admin workflow.',
  ].join('\n');

  return { html, text };
}

export function buildOrderStatusUpdateEmail({ order, customer, status }) {
  const { orderId, fullName } = getOrderDetails({ order, customer });
  const safeStatus = escapeHtml(status || order?.order_status || 'Updated');

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.5">
      <h1 style="font-size:22px;margin:0 0 16px">Order status updated</h1>
      <p>Hi ${fullName}, your CivilMart order status has been updated.</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Current status:</strong> ${safeStatus}</p>
      <p style="margin-top:24px;color:#475569">We will keep you posted as your order moves forward.</p>
    </div>
  `;

  const text = [
    `Order status updated: ${orderId}`,
    `Current status: ${status || order?.order_status || 'Updated'}`,
    'We will keep you posted as your order moves forward.',
  ].join('\n');

  return { html, text };
}
