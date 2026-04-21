'use client';

import { useState } from 'react';
import { formatOrderStatusLabel, getOrderTrackingStepState, normalizeOrderStatus } from '@/lib/orderStatus';

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

function buildAddress(order) {
  const address = order?.shipping_address || {};
  return [address.addressLine, address.city, address.pincode].filter(Boolean).join(', ');
}

const STATUS_TONES = {
  placed: 'bg-teal-50 text-teal-700',
  accepted: 'bg-blue-50 text-blue-700',
  shipped: 'bg-orange-50 text-orange-700',
  'out for delivery': 'bg-amber-50 text-amber-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-rose-50 text-rose-700',
};

function getStatusTone(status) {
  return STATUS_TONES[normalizeOrderStatus(status)] || 'bg-slate-100 text-slate-700';
}

export default function CustomerOrderTrackerCard({ order }) {
  const [showTracking, setShowTracking] = useState(false);
  const trackingSteps = getOrderTrackingStepState(order.order_status);
  const statusLabel = formatOrderStatusLabel(order.order_status);
  const address = buildAddress(order);
  const items = Array.isArray(order.items) ? order.items : [];
  const rejected = normalizeOrderStatus(order.order_status) === 'rejected';
  const delivered = normalizeOrderStatus(order.order_status) === 'delivered';
  const showTrackingTimeline = showTracking && !rejected && !delivered;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-2xl font-bold text-slate-950">{order.id}</p>
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusTone(order.order_status)}`}>
              {statusLabel}
            </span>
          </div>
          <p className="mt-2 text-base text-slate-500">
            {new Date(order.created_at).toLocaleDateString()} · {order.item_count} items
          </p>
        </div>

        <p className="text-2xl font-bold text-slate-950">{formatCurrency(order.total_amount)}</p>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Track package</p>
            <p className="mt-1 text-lg font-semibold text-slate-950">
              {rejected
                ? 'This order was rejected'
                : delivered
                  ? 'Order has been delivered'
                  : `Current stage: ${statusLabel}`}
            </p>
          </div>
          {rejected || delivered ? (
            <p className="text-sm text-slate-500">
              {rejected
                ? 'Please contact support if you need help with this order.'
                : 'Your package has reached the delivery address successfully.'}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowTracking((current) => !current)}
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {showTracking ? 'Hide tracking' : 'Track shipment'}
            </button>
          )}
        </div>

        {showTrackingTimeline ? (
          <div className="mt-5 grid gap-3 lg:grid-cols-5">
            {trackingSteps.map((step) => {
              const isCompleted = step.state === 'completed';
              const isActive = step.state === 'active';

              return (
                <div
                  key={step.key}
                  className={`rounded-2xl border px-4 py-3 ${
                    isCompleted
                      ? 'border-emerald-200 bg-emerald-50'
                      : isActive
                        ? 'border-sky-200 bg-sky-50'
                        : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : isActive
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isCompleted ? '✓' : step.state === 'inactive' ? '•' : '→'}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{step.label}</p>
                      <p className="text-xs text-slate-500">
                        {isCompleted ? 'Completed' : isActive ? 'In progress' : 'Waiting'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Items</p>
          <div className="mt-3 space-y-3">
            {items.length === 0 ? (
              <p className="text-sm text-slate-500">Order items will appear here.</p>
            ) : (
              items.map((item, index) => (
                <div key={`${order.id}-${item.id || item.name || index}`} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-950">{item.name || 'Item'}</p>
                    <p className="text-sm text-slate-500">Qty {item.quantity || item.qty || 0}</p>
                  </div>
                  <p className="font-semibold text-slate-900">{formatCurrency((item.price || 0) * (item.quantity || item.qty || 0))}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Delivery</p>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p className="font-semibold text-slate-950">{order?.shipping_address?.fullName || 'Customer'}</p>
            {order?.shipping_address?.phone ? <p>{order.shipping_address.phone}</p> : null}
            {address ? <p>{address}</p> : null}
            {order.user_email ? <p>{order.user_email}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
