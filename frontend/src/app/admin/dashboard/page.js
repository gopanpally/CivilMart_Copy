'use client';

import AdminAccessGateState from '@/components/admin/AdminAccessGateState';
import AdminDashboardLoadingState from '@/components/admin/AdminDashboardLoadingState';
import AdminOrderManagementPanel from '@/components/admin/AdminOrderManagementPanel';
import AdminDashboardPageHeader from '@/components/admin/AdminDashboardPageHeader';
import AdminOrderStatusChart from '@/components/admin/AdminOrderStatusChart';
import { useAdminAccess } from '@/hooks/useAdminAccess';
import { useAdminDashboardPage } from '@/hooks/useAdminDashboardPage';

export default function AdminDashboardPage() {
  const adminAccess = useAdminAccess();
  const dashboardPage = useAdminDashboardPage(adminAccess);

  if (adminAccess.accessState === 'loading') {
    return <AdminDashboardLoadingState />;
  }

  if (adminAccess.accessState === 'guest' || adminAccess.accessState === 'forbidden') {
    return <AdminAccessGateState state={adminAccess.accessState} />;
  }

  return (
    <div className="page-shell py-8">
      <section className="surface-card p-6">
        <AdminDashboardPageHeader />

        {dashboardPage.error ? <p className="mt-4 text-sm font-medium text-rose-600">{dashboardPage.error}</p> : null}

        <AdminOrderStatusChart
          selectedRange={dashboardPage.selectedRange}
          selectedMonth={dashboardPage.selectedMonth}
          selectedYear={dashboardPage.selectedYear}
          setSelectedRange={dashboardPage.setSelectedRange}
          setSelectedMonth={dashboardPage.setSelectedMonth}
          setSelectedYear={dashboardPage.setSelectedYear}
          yearOptions={dashboardPage.yearOptions}
          orderMetrics={dashboardPage.orderMetrics}
          ordersLoading={dashboardPage.ordersLoading}
        />

        <AdminOrderManagementPanel
          orders={dashboardPage.orders}
          ordersLoading={dashboardPage.ordersLoading}
          updatingOrderId={dashboardPage.updatingOrderId}
          onStatusChange={dashboardPage.handleStatusChange}
        />
      </section>
    </div>
  );
}
