import React from 'react';
import PropTypes from 'prop-types';
import { Modal } from './Modal';
import { Button } from './Button';
import { ExclamationIcon } from './icons';

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
}) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col items-center gap-4 py-2">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            variant === 'danger' ? 'bg-error-light' : 'bg-primary-100'
          }`}
        >
          <ExclamationIcon
            className={`h-6 w-6 ${
              variant === 'danger' ? 'text-error' : 'text-primary-600'
            }`}
          />
        </div>
        <p className="text-center text-sm text-neutral-600">{message}</p>
      </div>
      <div className="mt-4 flex justify-end gap-3 border-t border-neutral-200 pt-4">
        <Button variant="ghost" size="md" onClick={onClose}>
          {cancelText}
        </Button>
        <Button
          variant={variant === 'danger' ? 'danger' : 'primary'}
          size="md"
          onClick={handleConfirm}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
}

ConfirmDialog.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.string,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  variant: PropTypes.oneOf(['danger', 'primary']),
};
