'use client';

export default function AdminCategoryMetrics({ adminMetrics }) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Categories</p>
        <p className="mt-1 text-2xl font-bold text-slate-950">{adminMetrics.totalCategories}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Products</p>
        <p className="mt-1 text-2xl font-bold text-slate-950">{adminMetrics.totalProducts}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Low / Out of stock</p>
        <p className="mt-1 text-2xl font-bold text-slate-950">{adminMetrics.lowStock} / {adminMetrics.outOfStock}</p>
      </div>
    </div>
  );
}
