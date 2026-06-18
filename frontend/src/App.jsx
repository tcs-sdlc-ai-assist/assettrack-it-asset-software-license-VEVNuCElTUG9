import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/common/ToastProvider';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import ExceptionQueuePage from './pages/ExceptionQueuePage';
import AssetsPage from './pages/AssetsPage';
import PoliciesPage from './pages/PoliciesPage';
import InventoryUploadPage from './pages/InventoryUploadPage';
import ValidationPage from './pages/ValidationPage';
import AuditLogPage from './pages/AuditLogPage';
import ExportCenterPage from './pages/ExportCenterPage';
import DashboardPage from './pages/DashboardPage';


/* ------------------------------------------------------------------ */
/* ProtectedRoute — redirects unauthenticated users to /login         */
/* ------------------------------------------------------------------ */

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ------------------------------------------------------------------ */
/* Router                                                              */
/* ------------------------------------------------------------------ */

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'assets', element: <AssetsPage /> },
      { path: 'policies', element: <PoliciesPage /> },
      { path: 'inventory', element: <InventoryUploadPage /> },
      { path: 'validation', element: <ValidationPage /> },
      { path: 'exceptions', element: <ExceptionQueuePage /> },
      { path: 'audit', element: <AuditLogPage /> },
      { path: 'export', element: <ExportCenterPage /> },
    ],
  },
]);

/* ------------------------------------------------------------------ */
/* App root                                                            */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </AuthProvider>
  );
}
