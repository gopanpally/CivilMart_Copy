'use client';

const categoryIconOptions = [
  'Package',
  'Shovel',
  'Blocks',
  'Truck',
  'PaintRoller',
  'PanelTop',
  'Zap',
  'Droplets',
  'Factory',
  'LayoutGrid',
];

export default function AdminCategoryForm({
  editingCategorySlug,
  categoryForm,
  fieldErrors,
  onChange,
  onReset,
  onSubmit,
  error,
  successMessage,
  categorySaving,
  adminMetrics,
  sortedCategoriesLength,
}) {
  return (
    <section className="space-y-6">
      <form onSubmit={onSubmit} className="surface-card space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            {editingCategorySlug ? 'Update category' : 'Create category'}
          </p>
          {editingCategorySlug ? (
            <button
              type="button"
              onClick={onReset}
              className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
          ) : null}
        </div>

        <div className="grid gap-4">
          <input
            name="name"
            value={categoryForm.name}
            onChange={onChange}
            placeholder="Category name"
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.name ? 'border-rose-400' : 'border-slate-200'}`}
          />
          {fieldErrors.name ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.name}</p> : null}
          <input
            name="slug"
            value={categoryForm.slug}
            onChange={onChange}
            placeholder="category-slug"
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.slug ? 'border-rose-400' : 'border-slate-200'}`}
          />
          {fieldErrors.slug ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.slug}</p> : null}
          <select
            name="icon"
            value={categoryForm.icon}
            onChange={onChange}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
          >
            {categoryIconOptions.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </select>
          <input
            name="image"
            value={categoryForm.image}
            onChange={onChange}
            placeholder="Image URL or /images/..."
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.image ? 'border-rose-400' : 'border-slate-200'}`}
          />
          {fieldErrors.image ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.image}</p> : null}
          <textarea
            name="description"
            value={categoryForm.description}
            onChange={onChange}
            rows={3}
            placeholder="Category description"
            className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.description ? 'border-rose-400' : 'border-slate-200'}`}
          />
          {fieldErrors.description ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.description}</p> : null}
        </div>

        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        {successMessage ? <p className="text-sm font-medium text-emerald-600">{successMessage}</p> : null}

        <button type="submit" disabled={categorySaving} className="w-full rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-60">
          {categorySaving ? 'Saving...' : editingCategorySlug ? 'Update category' : 'Create category'}
        </button>
      </form>

      <div className="surface-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Category summary</p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-600">Total categories</span>
            <span className="text-lg font-bold text-slate-950">{sortedCategoriesLength}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-600">Low stock products</span>
            <span className="text-lg font-bold text-amber-700">{adminMetrics.lowStock}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-600">Out of stock products</span>
            <span className="text-lg font-bold text-rose-700">{adminMetrics.outOfStock}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
