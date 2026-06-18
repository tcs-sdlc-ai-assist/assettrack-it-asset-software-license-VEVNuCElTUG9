import React from 'react';
import PropTypes from 'prop-types';
import { DataTable } from './common/DataTable';
import { Button } from './common/Button';
import { EditIcon, TrashIcon, EyeIcon } from './common/icons';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'seatLimit', label: 'Seat Limit', sortable: true },
  { key: 'renewalWindowDays', label: 'Renewal Window (days)', sortable: false },
];

export function PolicyTable({ policies, loading, onEdit, onDelete, onViewHistory }) {
  return (
    <DataTable
      columns={columns}
      data={policies}
      loading={loading}
      searchable
      searchPlaceholder="Search policies..."
      emptyMessage="No policies found"
      actions={(row) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewHistory(row)}
            aria-label={`View history for ${row.name}`}
          >
            <EyeIcon className="h-4 w-4" />
          </Button>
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

PolicyTable.propTypes = {
  policies: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onViewHistory: PropTypes.func.isRequired,
};
