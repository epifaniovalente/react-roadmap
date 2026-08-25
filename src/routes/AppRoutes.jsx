import { Route, Routes } from 'react-router-dom';
import { PrivateRoute, PublicRoute } from './Routes';
import { Contacto } from '../pages/Contacto';
import CrudFull from '../components/CrudFull';
import { Produto } from '../components/Produtos';

export function AppRoutes() {
  return (
    <Routes>
      {/* ROTAS PUBLICAS (Usuario logado não deve acessar) */}
      <Route element={<PublicRoute />}>
        <Route path="/Contacto" element={<Contacto />} />
        <Route path="/login" element={<Produto />} />
      </Route>

      {/* ROTAS PRIVADAS/PROTEGIDAS */}
      <Route element={<PrivateRoute />}>
        <Route path="/crud" element={<CrudFull />} />
      </Route>
    </Routes>
  );
}
