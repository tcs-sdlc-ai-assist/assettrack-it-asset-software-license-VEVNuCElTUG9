import React from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { StatusBadge } from './common/StatusBadge';
import { Button } from './common/Button';
import { SlaCountdown } from './SlaCountdown';

const columns = [
  {
    key: 'id',
    label: 'ID',
    sortable: true,
  },
  {
    key: 'assetName',
    label: 'Asset Name',
    sortable: true,
  },
  {
    key: 'exceptionType',
    label: 'Exception Type',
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
    render: (value) => (value ? <SlaCountdown deadline={value} /> : '—'),
  },
];

export function ExceptionQueueTable({ exceptions, loading, onReview }) {
  return (
    <DataTable
      columns={columns}
      data={exceptions}
      loading={loading}
      searchable
      searchPlaceholder="Search exceptions..."
      emptyMessage="No exceptions found"
      pageSize={10}
      actions={(row) =>
        row.status === 'PENDING' ? (
          <Button variant="primary" size="sm" onClick={() => onReview(row)}>
            Review
          </Button>
        ) : null
      }
    />
  );
}

ExceptionQueueTable.propTypes = {
  exceptions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      assetName: PropTypes.string,
      exceptionType: PropTypes.string,
      status: PropTypes.string,
      slaDeadline: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  onReview: PropTypes.func.isRequired,
};
