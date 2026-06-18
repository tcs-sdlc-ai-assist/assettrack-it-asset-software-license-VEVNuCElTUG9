import React, { useState } from 'react';
import { Alert } from '../components/common/Alert';
import { ExportFilterForm } from '../components/ExportFilterForm';
import { generateExport } from '../services/exportService';
import { useToast } from '../components/common/ToastProvider';

export default function ExportCenterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { addToast } = useToast();

  const handleExport = async (payload) => {
    try {
      setLoading(true);
      setError(null);
      await generateExport(payload);
      addToast('Export downloaded successfully!', 'success');
    } catch (err) {
      const message = err.message || 'Failed to generate export. Please try again.';
      setError(message);
      addToast('Export failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Export Center</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Configure and download exports of your asset, inventory, and exception data in CSV or JSON format.
        </p>
      </div>

      {error && (
        <Alert variant="error" title="Export failed" dismissible onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      <ExportFilterForm onSubmit={handleExport} loading={loading} />
    </div>
  );
}
