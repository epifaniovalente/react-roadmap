import { Navigate, Route, Routes } from 'react-router-dom';
import { PainelMain } from '../pages/PainelMain';
import { ChamadosLista } from '../pages/ChamadosLista';
import { NovoChamado } from '../pages/NovoChamado';
import { LoginPainel } from '../pages/LoginPainel';
import { PrivateRoute, PublicRoute } from './Routes';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* ========== ROTA PUBLICA ========== */}
      <Route element={<PublicRoute />}>
        <Route path="/auth/login" element={<LoginPainel />} />
      </Route>

      {/* ========== ROTA PRIVADA ========== */}
      <Route element={<PrivateRoute/>}>
        {/* <Route element={<LayoutPrincipal />}> */}
          <Route path="/" element={<PainelMain />} />
          <Route path="/chamados" element={<ChamadosLista />} />
          <Route path="/novoChamado" element={<NovoChamado />} />
          {/* <Route path="/detalheChamado" element={<DetalheChamado />} /> */}
        {/* </Route> */}
      </Route>
      {/* PAGINA 404 - NOT FOUNDED */}
      <Route path="*" element={<Navigate to={<PainelMain/>} replace />} />
    </Routes>
  );
};
