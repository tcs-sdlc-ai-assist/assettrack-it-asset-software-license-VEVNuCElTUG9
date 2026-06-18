import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Alert } from '../components/common/Alert';
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton';
import { ComplianceChart } from '../components/dashboard/ComplianceChart';
import { ExceptionTrendBar } from '../components/dashboard/ExceptionTrendBar';
import { SLAMetricCard } from '../components/dashboard/SLAMetricCard';
import { BacklogTable } from '../components/dashboard/BacklogTable';
import { OverdueRenewalsTable } from '../components/dashboard/OverdueRenewalsTable';
import {
  getCompliance,
  getOverdueRenewals,
  getExceptionTrends,
  getSlaMetrics,
  getBacklog,
} from '../services/dashboardService';

/**
 * Map of role → list of data fetchers needed for that role.
 * Each entry has a key (used to store the result) and a fetcher function.
 */
const ROLE_FETCHERS = {
  ROLE_MANAGER: [
    { key: 'compliance', fetcher: getCompliance },
    { key: 'overdueRenewals', fetcher: getOverdueRenewals },
  ],
  ROLE_COMPLIANCE: [
    { key: 'compliance', fetcher: getCompliance },
    { key: 'exceptionTrends', fetcher: getExceptionTrends },
    { key: 'slaMetrics', fetcher: getSlaMetrics },
  ],
  ROLE_ITOPS: [
    { key: 'slaMetrics', fetcher: getSlaMetrics },
    { key: 'backlog', fetcher: getBacklog },
  ],
  ROLE_SPONSOR: [
    { key: 'compliance', fetcher: getCompliance },
    { key: 'exceptionTrends', fetcher: getExceptionTrends },
    { key: 'slaMetrics', fetcher: getSlaMetrics },
    { key: 'overdueRenewals', fetcher: getOverdueRenewals },
    { key: 'backlog', fetcher: getBacklog },
  ],
};

/**
 * Render the correct set of widgets based on the user's role.
 */
function RoleWidgets({ role, data }) {
  switch (role) {
    case 'ROLE_MANAGER':
      return (
        <>
          {data.compliance && <ComplianceChart data={data.compliance} />}
          {data.overdueRenewals && (
            <OverdueRenewalsTable data={data.overdueRenewals} />
          )}
        </>
      );

    case 'ROLE_COMPLIANCE':
      return (
        <>
          {data.compliance && <ComplianceChart data={data.compliance} />}
          {data.exceptionTrends && (
            <ExceptionTrendBar data={data.exceptionTrends} />
          )}
          {data.slaMetrics && <SLAMetricCard data={data.slaMetrics} />}
        </>
      );

    case 'ROLE_ITOPS':
      return (
        <>
          {data.slaMetrics && <SLAMetricCard data={data.slaMetrics} />}
          {data.backlog && <BacklogTable data={data.backlog} />}
        </>
      );

    case 'ROLE_SPONSOR':
      return (
        <>
          {data.compliance && <ComplianceChart data={data.compliance} />}
          {data.exceptionTrends && (
            <ExceptionTrendBar data={data.exceptionTrends} />
          )}
          {data.slaMetrics && <SLAMetricCard data={data.slaMetrics} />}
          {data.overdueRenewals && (
            <OverdueRenewalsTable data={data.overdueRenewals} />
          )}
          {data.backlog && <BacklogTable data={data.backlog} />}
        </>
      );

    default:
      return (
        <Alert variant="warning" title="Unknown Role">
          Your role ({role}) does not have a configured dashboard view.
        </Alert>
      );
  }
}

export default function DashboardPage() {
  const { user } = useAuth();
  const role = user?.role || '';

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    const fetchers = ROLE_FETCHERS[role];
    if (!fetchers) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await Promise.all(
        fetchers.map((f) => f.fetcher()),
      );

      const dataMap = {};
      fetchers.forEach((f, index) => {
        dataMap[f.key] = results[index];
      });

      setData(dataMap);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Failed to load dashboard data. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
        <DashboardSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
        <Alert variant="error" title="Error Loading Dashboard">
          {error}
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
        aria-live="polite"
      >
        <RoleWidgets role={role} data={data} />
      </div>
    </div>
  );
}
