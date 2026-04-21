export const ORDER_STATUS_OPTIONS = [
  'Placed',
  'Accepted',
  'Shipped',
  'Out for delivery',
  'Delivered',
  'Rejected',
];

const ADMIN_STATUS_TRANSITIONS = {
  Placed: ['Placed', 'Accepted', 'Rejected'],
  Accepted: ['Accepted', 'Shipped', 'Rejected'],
  Shipped: ['Shipped', 'Out for delivery', 'Rejected'],
  'Out for delivery': ['Out for delivery', 'Delivered', 'Rejected'],
  Delivered: ['Delivered'],
  Rejected: ['Rejected'],
};

export const CUSTOMER_ORDER_TRACKING_STEPS = [
  { key: 'placed', label: 'Order placed' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'out for delivery', label: 'Out for delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export function normalizeOrderStatus(status) {
  return String(status || 'Placed').trim().toLowerCase();
}

export function getCanonicalOrderStatus(status) {
  const normalizedStatus = normalizeOrderStatus(status);
  return ORDER_STATUS_OPTIONS.find((option) => normalizeOrderStatus(option) === normalizedStatus) || null;
}

export function formatOrderStatusLabel(status) {
  const canonicalStatus = getCanonicalOrderStatus(status);

  if (canonicalStatus) {
    return canonicalStatus;
  }

  return String(status || 'Placed')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function isValidOrderStatus(status) {
  return Boolean(getCanonicalOrderStatus(status));
}

export function canTransitionOrderStatus(currentStatus, nextStatus) {
  const current = formatOrderStatusLabel(currentStatus);
  const next = formatOrderStatusLabel(nextStatus);
  const allowedTransitions = ADMIN_STATUS_TRANSITIONS[current] || [current];

  return allowedTransitions.includes(next);
}

export function getAllowedAdminStatusOptions(currentStatus) {
  const current = formatOrderStatusLabel(currentStatus);
  return ADMIN_STATUS_TRANSITIONS[current] || [current];
}

export function isTerminalOrderStatus(status) {
  const options = getAllowedAdminStatusOptions(status);
  return options.length === 1;
}

export function getOrderTrackingStepState(status) {
  const normalizedStatus = normalizeOrderStatus(status);

  if (normalizedStatus === 'rejected') {
    return CUSTOMER_ORDER_TRACKING_STEPS.map((step, index) => ({
      ...step,
      state: index === 0 ? 'completed' : 'inactive',
    }));
  }

  const activeIndex = CUSTOMER_ORDER_TRACKING_STEPS.findIndex(
    (step) => normalizeOrderStatus(step.key) === normalizedStatus,
  );

  return CUSTOMER_ORDER_TRACKING_STEPS.map((step, index) => {
    if (activeIndex === -1) {
      return { ...step, state: index === 0 ? 'active' : 'inactive' };
    }

    if (index < activeIndex) {
      return { ...step, state: 'completed' };
    }

    if (index === activeIndex) {
      return { ...step, state: 'active' };
    }

    return { ...step, state: 'inactive' };
  });
}
