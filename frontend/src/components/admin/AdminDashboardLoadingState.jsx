'use client';

export default function AdminDashboardLoadingState() {
  return (
    <div className="page-shell py-8">
      <div className="surface-card p-6">
        <div className="shimmer-block h-4 w-32 rounded" />
        <div className="shimmer-block mt-3 h-10 w-72 rounded" />
        <div className="mt-6 shimmer-block h-80 w-full rounded-3xl" />
      </div>
    </div>
  );
}
