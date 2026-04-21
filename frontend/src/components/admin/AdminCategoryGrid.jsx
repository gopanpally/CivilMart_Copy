'use client';

import Image from 'next/image';

export default function AdminCategoryGrid({
  loading,
  sortedCategories,
  productCountByCategory,
  onOpenCategory,
  onEditCategory,
  onDeleteCategory,
  categorySaving,
}) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {loading ? (
        Array.from({ length: 6 }).map((_, index) => (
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
        ))
      ) : sortedCategories.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 px-4 py-6 text-sm text-slate-500">
          No categories available yet.
        </div>
      ) : (
        sortedCategories.map((category) => (
          <div
            key={category.slug}
            onClick={() => onOpenCategory(category.slug)}
            className="surface-card min-h-[240px] cursor-pointer overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-full flex-col">
              <div className="h-32 overflow-hidden bg-slate-100">
                <div className="relative h-full w-full">
                  <Image
                    src={category.image || '/images/categories/building.png'}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{category.icon}</p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-950">{category.name}</h2>
                  <p className="mt-1 text-sm text-slate-500">{category.slug}</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{category.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {productCountByCategory[category.slug]?.total || 0} products
                    </span>
                    {(productCountByCategory[category.slug]?.lowStock || 0) > 0 ? (
                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                        {productCountByCategory[category.slug].lowStock} low stock
                      </span>
                    ) : null}
                    {(productCountByCategory[category.slug]?.outOfStock || 0) > 0 ? (
                      <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                        {productCountByCategory[category.slug].outOfStock} out of stock
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEditCategory(category);
                    }}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDeleteCategory(category);
                    }}
                    className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600"
                    disabled={categorySaving}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
