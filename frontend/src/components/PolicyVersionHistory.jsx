import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Card } from './common/Card';
import { Alert } from './common/Alert';
import { LoadingSpinner } from './common/LoadingSpinner';
import * as policyService from '../services/policyService';

const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export function PolicyVersionHistory({ policyId, policyName }) {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchVersions = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await policyService.getPolicyVersions(policyId);
        if (!cancelled) {
          setVersions(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load version history');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    fetchVersions();
    return () => {
      cancelled = true;
    };
  }, [policyId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="error" title="Error loading history">
        {error}
      </Alert>
    );
  }

  if (versions.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-neutral-500">
        No version history available for &ldquo;{policyName}&rdquo;.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3 max-h-96 overflow-y-auto">
      {versions.map((version, index) => (
        <Card key={version.id ?? index} className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-800">
                  v{version.versionNumber ?? index + 1}
                </span>
                <span className="text-xs text-neutral-400">
                  {formatDateTime(version.changedAt)}
                </span>
              </div>
              <p className="mt-1 text-sm text-neutral-700">
                {version.changeSummary || 'No summary provided'}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Changed by: {version.changedBy || 'Unknown'}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

PolicyVersionHistory.propTypes = {
  policyId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  policyName: PropTypes.string.isRequired,
};
