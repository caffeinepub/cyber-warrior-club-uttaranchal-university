import { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import UnauthorizedScreen from './UnauthorizedScreen';
import LoadingState from '../feedback/LoadingState';

interface AdminRouteGuardProps {
  children: ReactNode;
}

export default function AdminRouteGuard({ children }: AdminRouteGuardProps) {
  const { isAuthenticated, isAdmin, isAdminLoading } = useAuth();

  if (isAdminLoading) {
    return <LoadingState message="Verifying permissions..." />;
  }

  if (!isAuthenticated || !isAdmin) {
    return <UnauthorizedScreen />;
  }

  return <>{children}</>;
}
