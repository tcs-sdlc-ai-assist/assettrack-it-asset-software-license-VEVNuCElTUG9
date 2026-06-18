import React from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { StatusBadge } from './common/StatusBadge';

const columns = [
  {
    key: 'recordId',
    label: 'Record ID',
    sortable: true,
  },
  {
    key: 'assetName',
    label: 'Asset Name',
    sortable: true,
  },
  {
    key: 'serial',
    label: 'Serial',
    sortable: true,
  },
  {
    key: 'confidence',
    label: 'Confidence',
    sortable: true,
    render: (value) => <StatusBadge status={value || 'MEDIUM'} />,
  },
  {
    key: 'exceptions',
    label: 'Exceptions',
    sortable: false,
    render: (value) => {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        return <span className="text-neutral-400">None</span>;
      }
      const list = Array.isArray(value) ? value.join(', ') : String(value);
      return <span className="text-sm text-neutral-700">{list}</span>;
    },
  },
];

export function ValidationResultsTable({ records = [], loading = false }) {
  return (
    <DataTable
      columns={columns}
      data={records}
      loading={loading}
      searchable
      searchPlaceholder="Search validation results..."
      emptyMessage="No validation results to display"
      pageSize={10}
    />
  );
}

ValidationResultsTable.propTypes = {
  records: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      recordId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      assetName: PropTypes.string,
      serial: PropTypes.string,
      confidence: PropTypes.string,
      exceptions: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.string),
        PropTypes.string,
      ]),
    })
  ),
  loading: PropTypes.bool,
};
