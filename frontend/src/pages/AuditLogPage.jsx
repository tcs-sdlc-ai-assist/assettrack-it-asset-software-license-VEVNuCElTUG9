import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../components/common/Card';
import { FormField } from '../components/common/FormField';
import { Alert } from '../components/common/Alert';
import { Button } from '../components/common/Button';
import { FilterIcon } from '../components/common/icons';
import { AuditLogTable } from '../components/AuditLogTable';
import { getAuditLogs } from '../services/auditLogService';

const ACTION_OPTIONS = ['All', 'CREATE', 'UPDATE', 'DELETE'];
const DEFAULT_PAGE_SIZE = 10;

export default function AuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state
  const [username, setUsername] = useState('');
  const [action, setAction] = useState('All');

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page,
        size: DEFAULT_PAGE_SIZE,
      };
      if (username.trim()) {
        params.username = username.trim();
      }
      if (action && action !== 'All') {
        params.action = action;
      }
      const result = await getAuditLogs(params);
      setLogs(result.content ?? result.data ?? []);
      setTotal(result.totalElements ?? result.total ?? 0);
    } catch (err) {
      setError(err.message || 'Failed to load audit logs. Please try again.');
      setLogs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, username, action]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleFilter = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Audit Log</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Review all system activity including create, update, and delete operations across entities.
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleFilter} className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <FormField
              label="Username"
              name="auditUsername"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Filter by username"
            />
          </div>

          <div className="flex-1">
            <FormField label="Action" name="auditAction">
              <select
                id="auditAction"
                name="auditAction"
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition-colors duration-150 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              >
                {ACTION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Actions' : opt}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="flex-shrink-0">
            <Button type="submit" variant="primary" size="md">
              <FilterIcon className="h-4 w-4" />
              Apply Filters
            </Button>
          </div>
        </form>
      </Card>

      {error && (
        <Alert variant="error" title="Error loading audit logs" dismissible onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      <AuditLogTable
        logs={logs}
        loading={loading}
        total={total}
        page={page}
        size={DEFAULT_PAGE_SIZE}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
