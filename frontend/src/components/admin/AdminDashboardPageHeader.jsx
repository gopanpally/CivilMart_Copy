'use client';

export default function AdminDashboardPageHeader() {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Admin dashboard</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Sales dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">
        Monthly order analytics is separated here so category management stays focused.
      </p>
    </div>
  );
}
