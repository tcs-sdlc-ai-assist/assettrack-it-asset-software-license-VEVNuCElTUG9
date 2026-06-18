import React from 'react';
import PropTypes from 'prop-types';
import { Card } from '../common/Card';
import { DataTable } from '../common/DataTable';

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

const columns = [
  {
    key: 'assetName',
    label: 'Asset Name',
    sortable: true,
  },
  {
    key: 'renewalDate',
    label: 'Renewal Date',
    sortable: true,
    render: (value) => (
      <span className="text-neutral-700">{formatDate(value)}</span>
    ),
  },
  {
    key: 'daysOverdue',
    label: 'Days Overdue',
    sortable: true,
    render: (value) => (
      <span className="font-semibold text-error">{value}</span>
    ),
  },
  {
    key: 'ownerTeam',
    label: 'Owner Team',
    sortable: true,
  },
];

export function OverdueRenewalsTable({ data }) {
  const items = data?.items ?? [];

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-neutral-800">
        Overdue Renewals
      </h3>
      <DataTable
        columns={columns}
        data={items}
        searchable
        searchPlaceholder="Search overdue renewals..."
        emptyMessage="No overdue renewals"
      />
    </Card>
  );
}

OverdueRenewalsTable.propTypes = {
  data: PropTypes.shape({
    items: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        assetName: PropTypes.string,
        renewalDate: PropTypes.string,
        daysOverdue: PropTypes.number,
        ownerTeam: PropTypes.string,
      }),
    ),
  }).isRequired,
};
