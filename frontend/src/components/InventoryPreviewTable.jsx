import React from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { StatusBadge } from './common/StatusBadge';

const columns = [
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
    key: 'owner',
    label: 'Owner',
    sortable: true,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (value) => <StatusBadge status={value || 'PENDING'} />,
  },
];

export function InventoryPreviewTable({ records = [], loading = false }) {
  return (
    <DataTable
      columns={columns}
      data={records}
      loading={loading}
      searchable
      searchPlaceholder="Search inventory records..."
      emptyMessage="No inventory records to preview"
      pageSize={10}
    />
  );
}

InventoryPreviewTable.propTypes = {
  records: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      assetName: PropTypes.string,
      serial: PropTypes.string,
      owner: PropTypes.string,
      status: PropTypes.string,
    })
  ),
  loading: PropTypes.bool,
};
