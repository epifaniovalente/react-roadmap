import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../auth/useAuthStore';

export function PrivateRoute() {
  const { usuario } = useAuthStore();
  const location = useLocation();

  return usuario ? (
    <Outlet />
  ) : (
    <Navigate to="/auth/login" state={{ from: location }} replace />
  );
}

export function PublicRoute() {
  const { usuario } = useAuthStore();
  return !usuario ? <Outlet /> : <Navigate to="/" replace />;
}
