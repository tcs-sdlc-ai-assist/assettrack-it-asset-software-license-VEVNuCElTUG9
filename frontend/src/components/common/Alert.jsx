import React from 'react';
import PropTypes from 'prop-types';
import { CheckIcon, ExclamationIcon, XIcon } from './icons';

const variants = {
  info: {
    container: 'bg-primary-50 text-primary-800 border-primary-200',
    icon: 'text-primary-600',
  },
  success: {
    container: 'bg-success-light text-success border-success/20',
    icon: 'text-success',
  },
  warning: {
    container: 'bg-warning-light text-warning border-warning/20',
    icon: 'text-warning',
  },
  error: {
    container: 'bg-error-light text-error border-error/20',
    icon: 'text-error',
  },
};

const variantIcons = {
  info: ExclamationIcon,
  success: CheckIcon,
  warning: ExclamationIcon,
  error: ExclamationIcon,
};

export function Alert({
  variant = 'info',
  title,
  children,
  onDismiss,
  dismissible = false,
}) {
  const styles = variants[variant] || variants.info;
  const Icon = variantIcons[variant] || ExclamationIcon;

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border p-4 ${styles.container}`}
      role="alert"
    >
      <Icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${styles.icon}`} />
      <div className="flex-1">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="mt-0.5 text-sm">{children}</div>}
      </div>
      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 rounded-lg p-0.5 transition-colors duration-150 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-current"
          aria-label="Dismiss alert"
        >
          <XIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

Alert.propTypes = {
  variant: PropTypes.oneOf(['info', 'success', 'warning', 'error']),
  title: PropTypes.string,
  children: PropTypes.node,
  onDismiss: PropTypes.func,
  dismissible: PropTypes.bool,
};
