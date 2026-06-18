import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { CheckIcon, ExclamationIcon, XIcon } from './icons';

const variants = {
  success: {
    container: 'bg-success-light border-success/30',
    icon: 'text-success',
    text: 'text-success',
  },
  error: {
    container: 'bg-error-light border-error/30',
    icon: 'text-error',
    text: 'text-error',
  },
  warning: {
    container: 'bg-warning-light border-warning/30',
    icon: 'text-warning',
    text: 'text-warning',
  },
  info: {
    container: 'bg-primary-50 border-primary-200',
    icon: 'text-primary-600',
    text: 'text-primary-800',
  },
};

const variantIcons = {
  success: CheckIcon,
  error: ExclamationIcon,
  warning: ExclamationIcon,
  info: ExclamationIcon,
};

export function Toast({ message, variant = 'info', onDismiss }) {
  const styles = variants[variant] || variants.info;
  const Icon = variantIcons[variant] || ExclamationIcon;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onDismiss) {
        onDismiss();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 shadow-card-hover ${styles.container}`}
      role="alert"
    >
      <Icon className={`h-5 w-5 flex-shrink-0 ${styles.icon}`} />
      <p className={`flex-1 text-sm font-medium ${styles.text}`}>{message}</p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 rounded-lg p-0.5 text-neutral-400 transition-colors duration-150 hover:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
          aria-label="Dismiss notification"
        >
          <XIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

Toast.propTypes = {
  message: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  onDismiss: PropTypes.func,
};
