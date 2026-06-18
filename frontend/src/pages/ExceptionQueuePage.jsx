import React, { useState, useEffect, useCallback } from 'react';
import { Tabs } from '../components/common/Tabs';
import { Alert } from '../components/common/Alert';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ExceptionQueueTable } from '../components/ExceptionQueueTable';
import { ExceptionReviewDrawer } from '../components/ExceptionReviewDrawer';
import { getExceptions } from '../services/exceptionService';

const STATUS_TABS = [
  { key: 'all', label: 'All' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'OVERRIDDEN', label: 'Overridden' },
  { key: 'REJECTED', label: 'Rejected' },
];

export default function ExceptionQueuePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [exceptions, setExceptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedExc, setSelectedExc] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fetchExceptions = useCallback(async (status) => {
    setLoading(true);
    setError('');
    try {
      const data = await getExceptions(status === 'all' ? undefined : status);
      setExceptions(Array.isArray(data) ? data : []);
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || 'Failed to load exceptions.';
      setError(message);
      setExceptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExceptions(activeTab);
  }, [activeTab, fetchExceptions]);

  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  const handleReview = (exception) => {
    setSelectedExc(exception);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedExc(null);
  };

  const handleReviewComplete = () => {
    setDrawerOpen(false);
    setSelectedExc(null);
    fetchExceptions(activeTab);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Exception Queue</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Review and manage asset compliance exceptions. Filter by status and take
          action on pending items before their SLA deadlines.
        </p>
      </div>

      {/* Status filter tabs */}
      <Tabs tabs={STATUS_TABS} activeTab={activeTab} onChange={handleTabChange} />

      {/* Error state */}
      {error && (
        <Alert variant="error" title="Error loading exceptions" dismissible onDismiss={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Table */}
      <ExceptionQueueTable
        exceptions={exceptions}
        loading={loading}
        onReview={handleReview}
      />

      {/* Review drawer */}
      <ExceptionReviewDrawer
        exception={selectedExc}
        isOpen={drawerOpen}
        onClose={handleDrawerClose}
        onComplete={handleReviewComplete}
      />
    </div>
  );
}
