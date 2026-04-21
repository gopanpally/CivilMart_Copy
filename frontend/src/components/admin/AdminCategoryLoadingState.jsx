'use client';

export default function AdminCategoryLoadingState() {
  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="shimmer-card p-6">
          <div className="shimmer-block h-4 w-28 rounded" />
          <div className="shimmer-block mt-3 h-10 w-72 rounded" />
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="rounded-2xl bg-slate-50 p-4">
                <div className="shimmer-block h-4 w-24 rounded" />
                <div className="shimmer-block mt-3 h-8 w-20 rounded" />
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="shimmer-card min-h-[240px]">
                <div className="shimmer-block h-32" />
                <div className="space-y-3 p-5">
                  <div className="shimmer-block h-3 w-20 rounded" />
                  <div className="shimmer-block h-6 w-2/3 rounded" />
                  <div className="shimmer-block h-4 w-1/2 rounded" />
                  <div className="shimmer-block h-14 w-full rounded" />
                  <div className="flex gap-2 pt-4">
                    <div className="shimmer-block h-10 w-24 rounded-full" />
                    <div className="shimmer-block h-10 w-24 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="shimmer-card space-y-4 p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="shimmer-block h-4 w-32 rounded" />
              <div className="shimmer-block h-9 w-20 rounded-full" />
            </div>
            <div className="grid gap-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="shimmer-block h-12 w-full rounded-xl" />
              ))}
            </div>
            <div className="shimmer-block h-12 w-full rounded-full" />
          </div>

          <div className="shimmer-card p-6">
            <div className="shimmer-block h-4 w-32 rounded" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="shimmer-block h-14 w-full rounded-2xl" />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
