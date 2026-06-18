import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  ClipboardIcon,
  ShieldCheckIcon,
  UploadIcon,
  DocumentIcon,
  ExclamationIcon,
  EyeIcon,
  DownloadIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from '../common/icons';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', Icon: HomeIcon },
  { to: '/assets', label: 'Assets', Icon: ClipboardIcon },
  { to: '/policies', label: 'Policies', Icon: ShieldCheckIcon },
  { to: '/inventory', label: 'Inventory Upload', Icon: UploadIcon },
  { to: '/validation', label: 'Validation', Icon: DocumentIcon },
  { to: '/exceptions', label: 'Exception Queue', Icon: ExclamationIcon },
  { to: '/audit', label: 'Audit Log', Icon: EyeIcon },
  { to: '/export', label: 'Export Center', Icon: DownloadIcon },
];

export function Sidebar({ collapsed, onToggle, onClose, isMobile }) {
  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobile && !collapsed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobile, collapsed]);

  // Close on ESC when mobile drawer is open
  useEffect(() => {
    if (!isMobile || collapsed) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobile, collapsed, onClose]);

  const navContent = (
    <nav
      aria-label="Main navigation"
      className={`flex flex-col h-full bg-white border-r border-neutral-200 transition-all duration-300 ${
        collapsed && !isMobile ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse / Close toggle */}
      <div className="flex items-center justify-end p-2 border-b border-neutral-100">
        {isMobile ? (
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-colors"
            aria-label="Close sidebar"
          >
            <XIcon className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={onToggle}
            className="p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRightIcon className="w-5 h-5" />
            ) : (
              <ChevronLeftIcon className="w-5 h-5" />
            )}
          </button>
        )}
      </div>

      {/* Nav links */}
      <ul className="flex-1 overflow-y-auto py-2 space-y-1">
        {NAV_ITEMS.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              onClick={isMobile ? onClose : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 border-l-4 border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive ? 'text-primary-600' : 'text-neutral-400'
                    }`}
                  />
                  {(!collapsed || isMobile) && <span>{label}</span>}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );

  // Mobile: off-canvas drawer with overlay
  if (isMobile) {
    return (
      <>
        {/* Dark overlay */}
        {!collapsed && (
          <div
            className="fixed inset-0 z-40 bg-black/50 transition-opacity"
            onClick={onClose}
            aria-hidden="true"
          />
        )}
        {/* Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out ${
            collapsed ? '-translate-x-full' : 'translate-x-0'
          }`}
        >
          {navContent}
        </aside>
      </>
    );
  }

  // Desktop: static sidebar
  return <aside className="flex-shrink-0">{navContent}</aside>;
}

Sidebar.propTypes = {
  collapsed: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
};
