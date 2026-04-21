'use client';

import { formatOrderStatusLabel, getAllowedAdminStatusOptions, isTerminalOrderStatus } from '@/lib/orderStatus';

const statusBadgeStyles = {
  Placed: 'bg-teal-50 text-teal-700 border-teal-200',
  Accepted: 'bg-blue-50 text-blue-700 border-blue-200',
  Shipped: 'bg-orange-50 text-orange-700 border-orange-200',
  'Out for delivery': 'bg-purple-50 text-purple-700 border-purple-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

const statusBorderColors = {
  Placed: 'border-l-teal-500',
  Accepted: 'border-l-blue-500',
  Shipped: 'border-l-orange-500',
  'Out for delivery': 'border-l-purple-500',
  Delivered: 'border-l-emerald-500',
  Rejected: 'border-l-rose-500',
};

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

function buildAddress(order) {
  const address = order?.shipping_address || {};
  return [address.addressLine, address.city, address.pincode].filter(Boolean).join(', ');
}

export default function AdminOrderManagementPanel({
  orders,
  ordersLoading,
  updatingOrderId,
  onStatusChange,
}) {
  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Order management</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Track and update orders</h2>
        </div>
        <p className="text-sm text-slate-500">{orders.length} orders</p>
      </div>

      {ordersLoading ? (
        <div className="mt-4 shimmer-block h-56 w-full rounded-2xl" />
      ) : orders.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 px-4 py-6 text-sm text-slate-500">
          Orders will appear here as soon as customers start placing them.
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {orders.map((order) => {
            const currentStatus = formatOrderStatusLabel(order.order_status);
            const allowedStatusOptions = getAllowedAdminStatusOptions(order.order_status);
            const isTerminal = isTerminalOrderStatus(order.order_status);
            const address = buildAddress(order);
            const isUpdating = updatingOrderId === order.id;
            const badgeStyle = statusBadgeStyles[currentStatus] || 'bg-slate-100 text-slate-700 border-slate-200';
            const borderColor = statusBorderColors[currentStatus] || 'border-l-slate-300';

            return (
              <div
                key={order.id}
                className={`rounded-2xl border border-slate-200 border-l-4 ${borderColor} bg-white p-4 shadow-sm ${isTerminal ? 'opacity-75' : ''}`}
              >
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-base font-semibold text-slate-950">
                        {order?.shipping_address?.fullName || order.user_email || 'Customer'}
                      </p>
                      <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}>
                        {currentStatus}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-slate-900">
                      {formatCurrency(order.total_amount)}
                      <span className="ml-2 text-sm font-normal text-slate-500">· {order.item_count || 0} items</span>
                    </p>
                    <div className="text-sm text-slate-500">
                      <p>
                        <span className="text-slate-400">Order</span>{' '}
                        <span className="font-medium text-slate-600">{order.id}</span>
                        <span className="mx-2">·</span>
                        {new Date(order.created_at).toLocaleString()}
                      </p>
                      <p className="mt-1 text-slate-700">{order.user_email || 'No email on order'}</p>
                      {order?.shipping_address?.phone ? <p>{order.shipping_address.phone}</p> : null}
                      {address ? <p>{address}</p> : null}
                    </div>
                  </div>

                  <label className="text-sm font-medium text-slate-700">
                    <span className="mb-2 block">Update status</span>
                    <select
                      value={currentStatus}
                      onChange={(event) => onStatusChange(order.id, event.target.value)}
                      disabled={isUpdating || isTerminal}
                      className="min-w-[220px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {allowedStatusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <p className="mt-2 text-xs text-slate-500">
                      {isUpdating ? 'Saving status and sending customer email...' : isTerminal ? 'This order has reached its final status.' : 'Orders can only move forward to the next valid step.'}
                    </p>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
