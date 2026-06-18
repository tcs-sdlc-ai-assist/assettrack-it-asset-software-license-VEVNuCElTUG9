import React from 'react';
import PropTypes from 'prop-types';

const statusVariants = {
  ACTIVE: 'bg-success-light text-success',
  APPROVED: 'bg-success-light text-success',
  HIGH: 'bg-success-light text-success',
  PENDING: 'bg-warning-light text-warning',
  MEDIUM: 'bg-warning-light text-warning',
  REJECTED: 'bg-error-light text-error',
  INACTIVE: 'bg-error-light text-error',
  LOW: 'bg-error-light text-error',
  OVERRIDDEN: 'bg-primary-100 text-primary-800',
  RETIRED: 'bg-neutral-100 text-neutral-800',
};

const defaultVariant = 'bg-neutral-100 text-neutral-800';

export function StatusBadge({ status, className = '' }) {
  const variant = statusVariants[status] || defaultVariant;

  return (
    <span
      role="status"
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variant} ${className}`}
    >
      {status}
    </span>
  );
}

StatusBadge.propTypes = {
  status: PropTypes.string.isRequired,
  className: PropTypes.string,
};
