import React, { useState, useRef, useEffect, useCallback } from 'react';
import { BellIcon, CheckIcon } from './common/icons';
import { usePolling } from '../hooks/usePolling';
import { getUnreadAlerts, markAsRead } from '../services/alertService';

/**
 * Format a timestamp into a relative "time ago" string.
 * @param {string} iso - ISO 8601 timestamp
 * @returns {string}
 */
function timeAgo(iso) {
  if (!iso) return '';
  try {
    const now = Date.now();
    const then = new Date(iso).getTime();
    const diffMs = now - then;
    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    const months = Math.floor(days / 30);
    return `${months}mo ago`;
  } catch {
    return '';
  }
}

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const fetchAlerts = useCallback(() => getUnreadAlerts(), []);
  const { data: alerts, loading, refetch } = usePolling(fetchAlerts, 30000, true);

  const unreadAlerts = Array.isArray(alerts) ? alerts : [];
  const unreadCount = unreadAlerts.filter((a) => !a.read).length;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleMarkAllRead = async () => {
    if (unreadAlerts.length === 0) return;
    try {
      setMarkingAll(true);
      const ids = unreadAlerts.map((a) => a.id);
      await markAsRead(ids);
      await refetch();
    } catch {
      // Error is non-critical; alerts will refresh on next poll
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        className="relative rounded-lg p-2 text-neutral-600 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      >
        <BellIcon className="h-5 w-5" />
        {unreadCount > 0 && (
          <span
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-error px-1 text-[10px] font-bold text-white"
            aria-hidden="true"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          ref={dropdownRef}
          role="dialog"
          aria-modal="false"
          aria-label="Notifications"
          className="absolute right-0 z-50 mt-2 w-80 max-h-96 overflow-y-auto rounded-lg bg-white shadow-xl ring-1 ring-neutral-200"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3">
            <h3 className="text-sm font-semibold text-neutral-900">Notifications</h3>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                disabled={markingAll}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors duration-150 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckIcon className="h-3.5 w-3.5" />
                {markingAll ? 'Marking…' : 'Mark all as read'}
              </button>
            )}
          </div>

          {loading && unreadAlerts.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-neutral-500">
              Loading notifications…
            </div>
          ) : unreadAlerts.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-neutral-500">
              No new notifications
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100" aria-live="polite">
              {unreadAlerts.map((alert) => (
                <li
                  key={alert.id}
                  className="flex items-start gap-3 px-4 py-3 transition-colors duration-100 hover:bg-neutral-50"
                >
                  {!alert.read && (
                    <span
                      className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary-500"
                      aria-label="Unread"
                    />
                  )}
                  {alert.read && <span className="mt-1.5 h-2 w-2 flex-shrink-0" />}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-neutral-800">{alert.message}</p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      {timeAgo(alert.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
