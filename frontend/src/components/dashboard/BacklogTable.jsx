import React from 'react';
import PropTypes from 'prop-types';
import { Card } from '../common/Card';
import { DataTable } from '../common/DataTable';
import { StatusBadge } from '../common/StatusBadge';

/**
 * Format an ISO date string to a readable format.
 * @param {string} dateStr - ISO date string
 * @returns {string} Formatted date
 */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Check if a date is in the past.
 * @param {string} dateStr - ISO date string
 * @returns {boolean}
 */
function isOverdue(dateStr) {
  if (!dateStr) return false;
  try {
    return new Date(dateStr) < new Date();
  } catch {
    return false;
  }
}

const columns = [
  {
    key: 'exceptionId',
    label: 'Exception ID',
    sortable: true,
  },
  {
    key: 'assetName',
    label: 'Asset Name',
    sortable: true,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (value) => <StatusBadge status={value} />,
  },
  {
    key: 'slaDeadline',
    label: 'SLA Deadline',
    sortable: true,
    render: (value) => {
      const overdue = isOverdue(value);
      return (
        <span className={overdue ? 'font-semibold text-error' : 'text-neutral-700'}>
          {formatDate(value)}
        </span>
      );
    },
  },
];

export function BacklogTable({ data }) {
  const items = data?.items ?? [];

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-neutral-800">
        IT Operations Backlog
      </h3>
      <DataTable
        columns={columns}
        data={items}
        searchable
        searchPlaceholder="Search backlog..."
        emptyMessage="No backlog items"
      />
    </Card>
  );
}

BacklogTable.propTypes = {
  data: PropTypes.shape({
    items: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        exceptionId: PropTypes.string,
        assetName: PropTypes.string,
        status: PropTypes.string,
        slaDeadline: PropTypes.string,
      }),
    ),
  }).isRequired,
};
