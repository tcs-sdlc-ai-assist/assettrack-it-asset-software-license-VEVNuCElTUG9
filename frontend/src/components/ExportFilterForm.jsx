import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FormField } from './common/FormField';
import { Button } from './common/Button';
import { Card } from './common/Card';
import { DownloadIcon } from './common/icons';

const RECORD_TYPES = [
  { value: 'assets', label: 'Assets' },
  { value: 'inventory', label: 'Inventory Records' },
  { value: 'exceptions', label: 'Exception Records' },
];

const FORMATS = [
  { value: 'csv', label: 'CSV' },
  { value: 'json', label: 'JSON' },
];

const STATUS_OPTIONS_BY_TYPE = {
  assets: ['All', 'ACTIVE', 'INACTIVE', 'RETIRED'],
  inventory: ['All', 'IN_STOCK', 'OUT_OF_STOCK', 'RESERVED'],
  exceptions: ['All', 'PENDING', 'APPROVED', 'REJECTED'],
};

export function ExportFilterForm({ onSubmit, loading }) {
  const [recordType, setRecordType] = useState('assets');
  const [format, setFormat] = useState('csv');
  const [statusFilter, setStatusFilter] = useState('All');

  const statusOptions = STATUS_OPTIONS_BY_TYPE[recordType] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      recordType,
      format,
    };
    if (statusFilter && statusFilter !== 'All') {
      payload.status = statusFilter;
    }
    onSubmit(payload);
  };

  const handleRecordTypeChange = (e) => {
    setRecordType(e.target.value);
    setStatusFilter('All');
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FormField label="Record Type" name="recordType" required>
            <select
              id="recordType"
              name="recordType"
              value={recordType}
              onChange={handleRecordTypeChange}
              aria-required="true"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition-colors duration-150 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            >
              {RECORD_TYPES.map((rt) => (
                <option key={rt.value} value={rt.value}>
                  {rt.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Format" name="format" required>
            <fieldset className="flex items-center gap-4 pt-1">
              <legend className="sr-only">Export format</legend>
              {FORMATS.map((f) => (
                <label
                  key={f.value}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-neutral-700"
                >
                  <input
                    type="radio"
                    name="format"
                    value={f.value}
                    checked={format === f.value}
                    onChange={(e) => setFormat(e.target.value)}
                    className="h-4 w-4 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                  />
                  {f.label}
                </label>
              ))}
            </fieldset>
          </FormField>

          {statusOptions.length > 0 && (
            <FormField label="Status Filter" name="statusFilter">
              <select
                id="statusFilter"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition-colors duration-150 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              >
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Statuses' : opt.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </FormField>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" loading={loading} disabled={loading}>
            <DownloadIcon className="h-4 w-4" />
            Generate Export
          </Button>
        </div>
      </form>
    </Card>
  );
}

ExportFilterForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
