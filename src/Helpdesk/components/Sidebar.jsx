import { BookOpen, Inbox, Layers, LayoutGrid, Settings } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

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
const nav = [
  { href: '/', label: 'Painel principal', icon: LayoutGrid, active: true },
  { href: '/chamados', label: 'Chamados', icon: Inbox },
  // { href: '/detalheChamado', label: 'Detalhe Chamados', icon: Layers },
  { href: '/novoChamado', label: 'Novo Chamado', icon: BookOpen },
  { href: '', label: 'Configurações', icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside
      className="hidden md:flex md:w-60 flex-col justify-between py-6 px-5 "
      style={{ backgroundColor: T.ink }}
    >
      <div>
        <div className="flex items-center gap-2 mb-10 px-1">
          <div
            className="w-7 h-7 flex items-center justify-center rounded-sm text-sm font-semibold"
            style={{ backgroundColor: T.brass, color: T.ink }}
          >
            H
          </div>
          <span
            className="text-sm tracking-widest uppercase font-semibold"
            style={{
              color: '#F7F8FA',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Helpdesk
          </span>
        </div>

        <NavLink className="flex flex-col gap-1">
          {nav.map(({ href, label, icon: Icon, active }) => (
            <Link key={href} to={href}>
              <button
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors w-full cursor-pointer"
                style={{
                  color: active ? '#F7F8FA' : '#8896A6',
                  backgroundColor: active ? T.inkSoft : 'transparent',
                  borderLeft: active
                    ? `2px solid ${T.brass}`
                    : '2px solid transparent',
                }}
              >
                <Icon size={16} strokeWidth={1.75} />
                {label}
              </button>
            </Link>
          ))}
        </NavLink>
      </div>
      <div
        className="px-3 py-3 rounded-md"
        style={{ backgroundColor: T.inkSoft }}
      >
        <p className="text-xs" style={{ color: '#8896A6' }}>
          Autenticado como
        </p>
        <p className="text-sm font-medium" style={{ color: '#F7F8FA' }}>
          T. Souza, Support Lead
        </p>
      </div>
    </aside>
  );
};
