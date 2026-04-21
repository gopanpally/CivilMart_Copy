'use client';

import { useEffect, useMemo, useState } from 'react';
import { buildAdminOrderYearOptions, fetchAdminDashboardOrders, updateAdminOrderStatus } from '@/lib/adminOrders';

function buildOrderMetrics(orders) {
  return orders.reduce(
    (summary, order) => {
      const normalizedStatus = String(order.order_status || 'Placed').toLowerCase();
      summary.totalOrders += 1;
      summary.statusCounts[normalizedStatus] = (summary.statusCounts[normalizedStatus] || 0) + 1;
      return summary;
    },
    {
      totalOrders: 0,
      statusCounts: {},
    },
  );
}

export function useAdminDashboardPage({ accessState, accessError, session }) {
  const now = useMemo(() => new Date(), []);
  const yearOptions = useMemo(() => buildAdminOrderYearOptions(5), []);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRange, setSelectedRange] = useState('month');
  const [selectedMonth, setSelectedMonth] = useState(now.getUTCMonth());
  const [selectedYear, setSelectedYear] = useState(now.getUTCFullYear());
  const [updatingOrderId, setUpdatingOrderId] = useState('');

  useEffect(() => {
    if (accessError) {
      setError(accessError);
    }
  }, [accessError]);

  useEffect(() => {
    let mounted = true;

    async function loadOrders() {
      if (accessState !== 'allowed' || !session?.access_token) {
        return;
      }

      setOrdersLoading(true);
      try {
        const orderRows = await fetchAdminDashboardOrders({
          month: selectedRange === 'all' ? 'all' : selectedMonth,
          year: selectedRange === 'all' ? 'all' : selectedYear,
          accessToken: session.access_token,
        });

        if (mounted) {
          setOrders(orderRows);
          setError('');
        }
      } catch (err) {
        if (mounted) {
          setOrders([]);
          setError(err.message || 'Failed to load orders.');
        }
      } finally {
        if (mounted) {
          setOrdersLoading(false);
        }
      }
    }

    loadOrders();
    return () => {
      mounted = false;
    };
  }, [accessState, session, selectedMonth, selectedRange, selectedYear]);

  const orderMetrics = useMemo(() => buildOrderMetrics(orders), [orders]);

  async function handleStatusChange(orderId, orderStatus) {
    if (!session?.access_token) {
      setError('Admin session is required.');
      return;
    }

    const previousOrders = orders;
    setUpdatingOrderId(orderId);
    setOrders((current) =>
      current.map((order) => (order.id === orderId ? { ...order, order_status: orderStatus } : order)),
    );

    try {
      const result = await updateAdminOrderStatus({
        orderId,
        orderStatus,
        accessToken: session.access_token,
      });
      const updatedOrder = result?.order;

      setOrders((current) =>
        current.map((order) => (order.id === orderId ? { ...order, ...updatedOrder } : order)),
      );
      setError(result?.notificationWarning || '');
    } catch (err) {
      setOrders(previousOrders);
      setError(err.message || 'Failed to update order status.');
    } finally {
      setUpdatingOrderId('');
    }
  }

  return {
    orders,
    yearOptions,
    ordersLoading,
    error,
    selectedRange,
    selectedMonth,
    selectedYear,
    setSelectedRange,
    setSelectedMonth,
    setSelectedYear,
    orderMetrics,
    updatingOrderId,
    handleStatusChange,
  };
}
