import React from 'react';
import PropTypes from 'prop-types';
import { MenuIcon, BellIcon, LogoutIcon } from '../common/icons';
import { StatusBadge } from '../common/StatusBadge';
import { useAuth } from '../../context/AuthContext';

export function Header({ onToggleSidebar }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 bg-white border-b border-neutral-200 shadow-sm px-4">
      {/* Hamburger — visible on mobile (< lg) */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-2 mr-2 rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-colors"
        aria-label="Toggle sidebar"
      >
        <MenuIcon className="w-5 h-5" />
      </button>

      {/* Logo / Title */}
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-primary-700 tracking-tight select-none">
          AssetTrack
        </span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Notification bell placeholder */}
        <button
          className="relative p-2 rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-colors"
          aria-label="Notifications"
        >
          <BellIcon className="w-5 h-5" />
        </button>

        {/* User info */}
        {user && (
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm font-medium text-neutral-700">
              {user.username}
            </span>
            <StatusBadge status={user.role || 'USER'} />
          </div>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className="p-2 rounded-md text-neutral-500 hover:bg-error-light hover:text-error focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-1 transition-colors"
          aria-label="Log out"
        >
          <LogoutIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}

Header.propTypes = {
  onToggleSidebar: PropTypes.func.isRequired,
};
