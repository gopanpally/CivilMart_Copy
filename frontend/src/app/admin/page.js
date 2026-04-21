'use client';

import { useRouter } from 'next/navigation';
import AdminAccessGateState from '@/components/admin/AdminAccessGateState';
import AdminCategoryForm from '@/components/admin/AdminCategoryForm';
import AdminCategoryGrid from '@/components/admin/AdminCategoryGrid';
import AdminCategoryLoadingState from '@/components/admin/AdminCategoryLoadingState';
import AdminCategoryMetrics from '@/components/admin/AdminCategoryMetrics';
import AdminCategoryPageHeader from '@/components/admin/AdminCategoryPageHeader';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { useAdminAccess } from '@/hooks/useAdminAccess';
import { useAdminCategoryPage } from '@/hooks/useAdminCategoryPage';

export default function AdminPage() {
  const router = useRouter();
  const { accessState, accessError } = useAdminAccess();
  const adminPage = useAdminCategoryPage(accessState, accessError);

  if (accessState === 'loading') {
    return <AdminCategoryLoadingState />;
  }

  if (accessState === 'guest' || accessState === 'forbidden') {
    return <AdminAccessGateState state={accessState} />;
  }

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="surface-card p-6">
          <AdminCategoryPageHeader />

          <AdminCategoryMetrics adminMetrics={adminPage.adminMetrics} />

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Catalogue</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Category management</h2>
            <p className="mt-2 text-sm text-slate-600">
              Open a category to manage its products. Create, edit, and delete categories from this page.
            </p>
          </div>

          <AdminCategoryGrid
            loading={adminPage.loading}
            sortedCategories={adminPage.sortedCategories}
            productCountByCategory={adminPage.productCountByCategory}
            onOpenCategory={(slug) => router.push(`/admin/categories/${slug}`)}
            onEditCategory={adminPage.handleCategoryEdit}
            onDeleteCategory={adminPage.setPendingDeleteCategory}
            categorySaving={adminPage.categorySaving}
          />
        </section>

        <AdminCategoryForm
          editingCategorySlug={adminPage.editingCategorySlug}
          categoryForm={adminPage.categoryForm}
          fieldErrors={adminPage.fieldErrors}
          onChange={adminPage.handleCategoryChange}
          onReset={adminPage.resetCategoryForm}
          onSubmit={adminPage.handleCategorySubmit}
          error={adminPage.error}
          successMessage={adminPage.successMessage}
          categorySaving={adminPage.categorySaving}
          adminMetrics={adminPage.adminMetrics}
          sortedCategoriesLength={adminPage.sortedCategories.length}
        />
      </div>

      <ConfirmDialog
        open={Boolean(adminPage.pendingDeleteCategory)}
        title={`Delete ${adminPage.pendingDeleteCategory?.name || 'category'}?`}
        description="This will remove the category and all of its products. A rollback will be attempted if the category delete fails after product deletion."
        confirmLabel="Delete category"
        busy={adminPage.categorySaving}
        onCancel={() => adminPage.setPendingDeleteCategory(null)}
        onConfirm={adminPage.confirmCategoryDelete}
      />
    </div>
  );
}
