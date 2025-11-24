import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'CLIENTE' | 'KIOSKERO' | 'ADMIN';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Note: Role checking would require an API call to get user details
  // For now, we just check authentication
  if (requiredRole) {
    // TODO: Implement role checking via API call
  }

  return <>{children}</>;
}

