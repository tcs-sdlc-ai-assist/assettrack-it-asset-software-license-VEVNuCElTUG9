import React from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { StatusBadge } from './common/StatusBadge';
import { Button } from './common/Button';
import { EditIcon, TrashIcon } from './common/icons';

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'owningTeam', label: 'Owning Team', sortable: false },
  {
    key: 'renewalDate',
    label: 'Renewal Date',
    sortable: false,
    render: (value) => formatDate(value),
  },
  {
    key: 'status',
    label: 'Status',
    sortable: false,
    render: (value) => <StatusBadge status={value || 'UNKNOWN'} />,
  },
];

export function AssetTable({ assets, loading, onEdit, onDelete }) {
  return (
    <DataTable
      columns={columns}
      data={assets}
      loading={loading}
      searchable
      searchPlaceholder="Search assets..."
      emptyMessage="No assets found"
      actions={(row) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(row)}
            aria-label={`Edit ${row.name}`}
          >
            <EditIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(row)}
            aria-label={`Delete ${row.name}`}
          >
            <TrashIcon className="h-4 w-4 text-error" />
          </Button>
        </div>
      )}
    />
  );
}

AssetTable.propTypes = {
  assets: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
