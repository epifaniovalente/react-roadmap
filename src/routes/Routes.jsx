import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export function PrivateRoute() {
  const { id } = useAuthStore();
  const location = useLocation();

  // Se não estiver logado, redireciona o login, gurdando a rota onde tentou acessar
  return id ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
}

export function PublicRoute() {
  const { id } = useAuthStore();

  // Se ja estiver logado, redireciona direto para o dashboard
  return !id ? <Outlet /> : <Navigate to="/sobre" replace />;
}
