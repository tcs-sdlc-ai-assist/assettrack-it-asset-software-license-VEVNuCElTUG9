import React, { useState, useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Button } from './common/Button';
import { StatusBadge } from './common/StatusBadge';
import { XIcon } from './common/icons';
import { SlaCountdown } from './SlaCountdown';
import { useToast } from './common/ToastProvider';
import { reviewException } from '../services/exceptionService';

/**
 * Right-side drawer panel for reviewing a single exception.
 * Implements focus trap, ESC-to-close, overlay-click close, and body scroll-lock.
 */
export function ExceptionReviewDrawer({ exception, isOpen, onClose, onComplete }) {
  const { addToast } = useToast();
  const [action, setAction] = useState(null);
  const [justification, setJustification] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);

  // Reset state when exception changes or drawer opens
  useEffect(() => {
    if (isOpen) {
      setAction(null);
      setJustification('');
      setError('');
      setSubmitting(false);
      triggerRef.current = document.activeElement;
    }
  }, [isOpen, exception]);

  // Body scroll-lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus the close button when drawer opens
  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  // Restore focus on close
  const handleClose = useCallback(() => {
    onClose();
    if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
      triggerRef.current.focus();
    }
  }, [onClose]);

  // ESC-to-close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;

    const handleTab = (e) => {
      if (e.key !== 'Tab') return;

      const focusable = drawerRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleTab);
    return () => document.removeEventListener('keydown', handleTab);
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!action) return;

    if (action === 'override' && !justification.trim()) {
      setError('Justification is required for overrides.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await reviewException(exception.id, {
        decision: action,
        comment: action === 'override' ? justification.trim() : undefined,
      });
      addToast(
        `Exception ${exception.id} ${action === 'approve' ? 'approved' : action === 'override' ? 'overridden' : 'rejected'} successfully.`,
        'success'
      );
      onComplete();
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || 'Failed to submit review.';
      setError(message);
      addToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen || !exception) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-200"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-white shadow-xl sm:w-96"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2
            id="drawer-title"
            className="text-lg font-semibold text-neutral-900"
          >
            Review Exception
          </h2>
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            className="rounded-lg p-1.5 text-neutral-500 transition-colors duration-150 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            aria-label="Close drawer"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* Exception details */}
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Exception ID
              </dt>
              <dd className="mt-1 text-sm font-medium text-neutral-900">
                {exception.id}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Asset Name
              </dt>
              <dd className="mt-1 text-sm text-neutral-700">
                {exception.assetName || '—'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Exception Type
              </dt>
              <dd className="mt-1 text-sm text-neutral-700">
                {exception.exceptionType || '—'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Current Status
              </dt>
              <dd className="mt-1">
                <StatusBadge status={exception.status} />
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                SLA Deadline
              </dt>
              <dd className="mt-1">
                {exception.slaDeadline ? (
                  <SlaCountdown deadline={exception.slaDeadline} />
                ) : (
                  <span className="text-sm text-neutral-400">—</span>
                )}
              </dd>
            </div>
          </dl>

          {/* Divider */}
          <hr className="my-6 border-neutral-200" />

          {/* Action selection */}
          <div>
            <p className="mb-3 text-sm font-medium text-neutral-700">
              Select an action:
            </p>
            <div className="flex flex-col gap-2">
              <Button
                variant={action === 'approve' ? 'primary' : 'ghost'}
                size="md"
                onClick={() => {
                  setAction('approve');
                  setError('');
                }}
                disabled={submitting}
                className={
                  action === 'approve'
                    ? 'bg-success text-white hover:bg-success/90 focus:ring-success'
                    : 'border border-success text-success hover:bg-success-light'
                }
              >
                Approve
              </Button>
              <Button
                variant={action === 'override' ? 'primary' : 'ghost'}
                size="md"
                onClick={() => {
                  setAction('override');
                  setError('');
                }}
                disabled={submitting}
                className={
                  action === 'override'
                    ? ''
                    : 'border border-primary-600 text-primary-600 hover:bg-primary-50'
                }
              >
                Override
              </Button>
              <Button
                variant={action === 'reject' ? 'danger' : 'ghost'}
                size="md"
                onClick={() => {
                  setAction('reject');
                  setError('');
                }}
                disabled={submitting}
                className={
                  action === 'reject'
                    ? ''
                    : 'border border-error text-error hover:bg-error-light'
                }
              >
                Reject
              </Button>
            </div>
          </div>

          {/* Override justification */}
          {action === 'override' && (
            <div className="mt-4">
              <label
                htmlFor="justification"
                className="mb-1.5 block text-sm font-medium text-neutral-700"
              >
                Justification
                <span className="ml-0.5 text-error" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id="justification"
                name="justification"
                rows={4}
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                placeholder="Provide a reason for overriding this exception..."
                disabled={submitting}
                aria-required="true"
                aria-invalid={error && !justification.trim() ? true : undefined}
                aria-describedby={
                  error && !justification.trim() ? 'justification-error' : undefined
                }
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 transition-colors duration-150 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 disabled:cursor-not-allowed disabled:bg-neutral-100"
              />
              {error && !justification.trim() && (
                <p
                  id="justification-error"
                  className="mt-1 text-sm text-error"
                  role="alert"
                >
                  {error}
                </p>
              )}
            </div>
          )}

          {/* General error */}
          {error && (action !== 'override' || justification.trim()) && (
            <p className="mt-4 text-sm text-error" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="md"
              onClick={handleClose}
              disabled={submitting}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleSubmit}
              disabled={!action || submitting}
              loading={submitting}
              className="flex-1"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

ExceptionReviewDrawer.propTypes = {
  exception: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    assetName: PropTypes.string,
    exceptionType: PropTypes.string,
    status: PropTypes.string,
    slaDeadline: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};
