import React, { useState, useCallback, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

const LG_BREAKPOINT = 1024;

export default function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track viewport width
  useEffect(() => {
    function handleResize() {
      const mobile = window.innerWidth < LG_BREAKPOINT;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileOpen(false);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  }, [isMobile]);

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // For the Sidebar: on mobile, "collapsed" means the drawer is closed
  const sidebarIsCollapsed = isMobile ? !mobileOpen : sidebarCollapsed;

  return (
    <div className="flex flex-col h-screen bg-neutral-50">
      {/* Fixed header */}
      <Header onToggleSidebar={handleToggleSidebar} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          collapsed={sidebarIsCollapsed}
          onToggle={handleToggleSidebar}
          onClose={handleCloseMobile}
          isMobile={isMobile}
        />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6 bg-neutral-50">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node,
};
