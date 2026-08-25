
import { Outlet } from 'react-router-dom';
const T = {
  ink: '#101828',
  inkSoft: '#1D2939',
  steel: '#1E3A5F',
  brass: '#B08D57',
  brassSoft: '#DCC9A3',
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  border: '#E4E7EC',
  textPrimary: '#101828',
  textMuted: '#667085',
  success: '#2F7D5D',
  danger: '#B4423D',
};
// const nav = [
//   { label: 'Overview', icon: LayoutGrid, active: true },
//   { label: 'Tickets', icon: Inbox },
//   { label: 'Queues', icon: Layers },
//   { label: 'Knowledge base', icon: BookOpen },
//   { label: 'Settings', icon: Settings },
// ];

export const LayoutPrincipal = () => {
  return (
    <main>
      {/* ========= CABEÇALHO ========== */}
      <header></header>

      {/* ========= CONTEDUTO PRINCIPAL ========== */}
      <main
        className="flex min-h-screen w-full"
        style={{
          backgroundColor: T.bg,
          color: T.textPrimary,
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* ========= MENU ASIDE ========== */}

        
        {/* ========= CONTEUDO A RENDERIZAR ========== */}
        <Outlet />
      </main>
    </main>
  );
};
