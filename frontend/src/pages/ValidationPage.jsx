import React, { useState, useCallback } from 'react';
import { Button } from '../components/common/Button';
import { Alert } from '../components/common/Alert';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useToast } from '../components/common/ToastProvider';
import { ShieldCheckIcon } from '../components/common/icons';
import { ValidationResultsTable } from '../components/ValidationResultsTable';
import { runValidation } from '../services/validationService';

const confidenceVariants = {
  high: 'text-success',
  medium: 'text-warning',
  low: 'text-error',
};

function SummaryCard({ label, count, variant }) {
  return (
    <Card className="p-5">
      <p className="text-sm font-medium text-neutral-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${variant || 'text-neutral-900'}`}>
        {count}
      </p>
    </Card>
  );
}

export default function ValidationPage() {
  const { addToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handleRunValidation = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await runValidation();

      const records = data.records || data.results || [];
      const totalValidated = data.totalValidated ?? records.length;
      const highCount =
        data.highCount ??
        records.filter((r) => r.confidence === 'HIGH').length;
      const mediumCount =
        data.mediumCount ??
        records.filter((r) => r.confidence === 'MEDIUM').length;
      const lowCount =
        data.lowCount ??
        records.filter((r) => r.confidence === 'LOW').length;

      setResults({
        records,
        totalValidated,
        highCount,
        mediumCount,
        lowCount,
      });

      addToast(
        `Validation complete — ${totalValidated} records validated`,
        'success'
      );
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        'An error occurred while running validation.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Compliance Validation
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Run compliance validation against uploaded inventory records to
            assess confidence levels and identify exceptions.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleRunValidation}
          loading={loading}
          disabled={loading}
        >
          <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
          Run Validation
        </Button>
      </div>

      {error && (
        <Alert
          variant="error"
          title="Validation Failed"
          dismissible
          onDismiss={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      {loading && (
        <div className="flex flex-col items-center gap-2 py-8">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-neutral-500">
            Running compliance validation…
          </p>
        </div>
      )}

      {results && !loading && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              label="Total Validated"
              count={results.totalValidated}
            />
            <SummaryCard
              label="High Confidence"
              count={results.highCount}
              variant={confidenceVariants.high}
            />
            <SummaryCard
              label="Medium Confidence"
              count={results.mediumCount}
              variant={confidenceVariants.medium}
            />
            <SummaryCard
              label="Low Confidence"
              count={results.lowCount}
              variant={confidenceVariants.low}
            />
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-neutral-800">
              Validation Results
            </h2>
            <ValidationResultsTable
              records={results.records}
              loading={false}
            />
          </div>
        </>
      )}
    </div>
  );
}
