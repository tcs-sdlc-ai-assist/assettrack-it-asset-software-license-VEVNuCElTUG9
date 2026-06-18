import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { StatusBadge } from './common/StatusBadge';

const actionVariantMap = {
  CREATE: 'ACTIVE',
  UPDATE: 'OVERRIDDEN',
  DELETE: 'REJECTED',
};

/**
 * Format an ISO timestamp to a human-readable local string.
 * @param {string} iso - ISO 8601 timestamp
 * @returns {string}
 */
function formatTimestamp(iso) {
  if (!iso) return '—';
  try {
    const date = new Date(iso);
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return iso;
  }
}

/**
 * Truncate a string to maxLen characters and append ellipsis.
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
function truncateText(text, maxLen = 60) {
  if (!text) return '—';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen) + '…';
}

function DetailsCell({ details }) {
  const [expanded, setExpanded] = useState(false);
  const text = typeof details === 'string' ? details : JSON.stringify(details ?? '');

  if (!text || text.length <= 60) {
    return <span className="text-neutral-600">{text || '—'}</span>;
  }

  return (
    <div className="max-w-xs">
      <span className="text-neutral-600">
        {expanded ? text : truncateText(text)}
      </span>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="ml-1 text-xs font-medium text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 rounded"
      >
        {expanded ? 'Show less' : 'Show more'}
      </button>
    </div>
  );
}

DetailsCell.propTypes = {
  details: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
};

const columns = [
  {
    key: 'timestamp',
    label: 'Timestamp',
    sortable: true,
    render: (value) => (
      <span className="whitespace-nowrap text-neutral-700">{formatTimestamp(value)}</span>
    ),
  },
  {
    key: 'username',
    label: 'User',
    sortable: true,
  },
  {
    key: 'action',
    label: 'Action',
    sortable: true,
    render: (value) => (
      <StatusBadge status={actionVariantMap[value] || value} className="">
        {value}
      </StatusBadge>
    ),
  },
  {
    key: 'entity',
    label: 'Entity',
    sortable: true,
  },
  {
    key: 'entityId',
    label: 'Entity ID',
    sortable: false,
    render: (value) => (
      <span className="font-mono text-xs text-neutral-500">{value ?? '—'}</span>
    ),
  },
  {
    key: 'details',
    label: 'Details',
    sortable: false,
    render: (value) => <DetailsCell details={value} />,
  },
];

export function AuditLogTable({ logs, loading, total, page, size, onPageChange }) {
  return (
    <DataTable
      columns={columns}
      data={logs}
      loading={loading}
      emptyMessage="No audit log entries found"
      totalItems={total}
      currentPage={page}
      pageSize={size}
      onPageChange={onPageChange}
    />
  );
}

AuditLogTable.propTypes = {
  logs: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
  total: PropTypes.number,
  page: PropTypes.number,
  size: PropTypes.number,
  onPageChange: PropTypes.func,
};
