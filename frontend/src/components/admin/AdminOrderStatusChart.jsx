'use client';

import { formatOrderStatusLabel } from '@/lib/orderStatus';

const monthOptions = [
  { value: 0, label: 'January' },
  { value: 1, label: 'February' },
  { value: 2, label: 'March' },
  { value: 3, label: 'April' },
  { value: 4, label: 'May' },
  { value: 5, label: 'June' },
  { value: 6, label: 'July' },
  { value: 7, label: 'August' },
  { value: 8, label: 'September' },
  { value: 9, label: 'October' },
  { value: 10, label: 'November' },
  { value: 11, label: 'December' },
];

const orderStatusPalette = {
  placed: '#0f766e',
  accepted: '#2563eb',
  shipped: '#ea580c',
  'out for delivery': '#7c3aed',
  delivered: '#16a34a',
  rejected: '#dc2626',
  cancelled: '#dc2626',
};

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(centerX, centerY, radius, startAngle, endAngle) {
  const safeEndAngle = endAngle - 0.01;
  const start = polarToCartesian(centerX, centerY, radius, safeEndAngle);
  const end = polarToCartesian(centerX, centerY, radius, startAngle);
  const largeArcFlag = safeEndAngle - startAngle <= 180 ? '0' : '1';

  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(' ');
}

function buildOrderStatusChart(orderMetrics) {
  const entries = Object.entries(orderMetrics.statusCounts || {});
  const total = orderMetrics.totalOrders || 0;

  if (entries.length === 0 || total === 0) {
    return [];
  }

  let cumulative = 0;

  return entries.map(([status, count]) => {
    const ratio = count / total;
    const start = cumulative * 360;
    const angle = ratio * 360;
    cumulative += ratio;

    return {
      status,
      count,
      percentage: Math.round(ratio * 100),
      color: orderStatusPalette[status] || '#475569',
      path: describeArc(50, 50, 42, start, start + angle),
    };
  });
}

export default function AdminOrderStatusChart({
  selectedRange,
  selectedMonth,
  selectedYear,
  setSelectedRange,
  setSelectedMonth,
  setSelectedYear,
  yearOptions,
  orderMetrics,
  ordersLoading,
}) {
  const activeMonthLabel =
    monthOptions.find((option) => option.value === selectedMonth)?.label || 'Selected month';
  const orderStatusChart = buildOrderStatusChart(orderMetrics);
  const headingLabel = selectedRange === 'all' ? 'All Orders' : `${activeMonthLabel} ${selectedYear}`;

  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Order status chart</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">{headingLabel}</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm font-medium text-slate-700">
            <span className="mb-2 block">View</span>
            <select
              value={selectedRange}
              onChange={(event) => setSelectedRange(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              <option value="month">Monthly</option>
              <option value="all">All orders till now</option>
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            <span className="mb-2 block">Month</span>
            <select
              value={selectedMonth}
              onChange={(event) => setSelectedMonth(Number(event.target.value))}
              disabled={selectedRange === 'all'}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              {monthOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            <span className="mb-2 block">Year</span>
            <select
              value={selectedYear}
              onChange={(event) => setSelectedYear(Number(event.target.value))}
              disabled={selectedRange === 'all'}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Order status mix</p>
            <p className="mt-1 text-sm text-slate-500">
              {selectedRange === 'all' ? 'Pie chart for all orders till now.' : 'Pie chart for the selected month.'}
            </p>
          </div>
        </div>

        {ordersLoading ? (
          <div className="mt-4 shimmer-block h-64 w-full rounded-2xl" />
        ) : orderStatusChart.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-200 px-4 py-6 text-sm text-slate-500">
            Place an order first to see the pie chart.
          </div>
        ) : (
          <div className="mt-4 grid gap-6 lg:grid-cols-[260px_1fr] lg:items-center">
            <div className="mx-auto h-[220px] w-[220px]">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="16" />
                {orderStatusChart.map((segment) => (
                  <path
                    key={segment.status}
                    d={segment.path}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="16"
                    strokeLinecap="butt"
                  />
                ))}
                <circle cx="50" cy="50" r="26" fill="white" />
                <text x="50" y="46" textAnchor="middle" className="fill-slate-400 text-[6px] font-semibold uppercase">
                  Orders
                </text>
                <text x="50" y="56" textAnchor="middle" className="fill-slate-950 text-[10px] font-bold">
                  {orderMetrics.totalOrders}
                </text>
              </svg>
            </div>

            <div className="space-y-3">
              {orderStatusChart.map((segment) => (
                <div key={segment.status} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }} />
                    <span className="text-sm font-medium text-slate-800">{formatOrderStatusLabel(segment.status)}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-950">{segment.count}</p>
                    <p className="text-xs text-slate-500">{segment.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
