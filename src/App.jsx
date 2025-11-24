import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/features/auth/useAuth';
import { ToastProvider } from '@/components/ui/ToastProvider'; // Import the new provider
import { AppLayout } from '@/components/layout/AppLayout';
import { MobileLayout } from '@/components/layout/MobileLayout';

// Pages
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import MobileHome from '@/pages/MobileHome';
import NewExpense from '@/pages/mobile/NewExpense';
import NewMileage from '@/pages/mobile/NewMileage';

// Route Guards
function ProtectedRoute({ children, requiredRole }) {
  const { user, loading, role } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center">Indlæser Piblo...</div>;
  if (!user) return <Navigate to="/login" />;
  if (requiredRole === 'admin' && role === 'worker') return <Navigate to="/app" />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* ADMIN ROUTES */}
      <Route path="/" element={
        <ProtectedRoute requiredRole="admin">
          <AppLayout>
            <Dashboard />
          </AppLayout>
        </ProtectedRoute>
      } />
      
      {/* WORKER ROUTES */}
      <Route path="/app" element={
        <ProtectedRoute requiredRole="worker">
          <MobileLayout>
            <MobileHome />
          </MobileLayout>
        </ProtectedRoute>
      } />
      
      {/* Worker Sub-routes */}
      <Route path="/app/new-expense" element={
        <ProtectedRoute requiredRole="worker">
          <NewExpense />
        </ProtectedRoute>
      } />
      
      <Route path="/app/new-mileage" element={
        <ProtectedRoute requiredRole="worker">
          <NewMileage />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      {/* Wrap everything in ToastProvider so we can use it anywhere */}
      <ToastProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppRoutes />
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;