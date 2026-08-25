import { useState } from 'react';
import {
  Search,
  ChevronDown,
  Plus,
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Link, NavLink } from 'react-router-dom';

// Shared design tokens — same system as the other helpdesk screens.
const T = {
  ink: '#101828',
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

const priorityColor = {
  Urgent: T.danger,
  High: T.brass,
  Normal: T.steel,
  Low: T.textMuted,
};

const statusColor = {
  'Waiting on customer': T.brass,
  Open: T.textMuted,
  'In progress': T.success,
  Resolved: T.success,
};

const allTickets = [
  {
    id: 'HD-3291',
    subject: 'Payment gateway returning 502',
    requester: 'L. Ferreira, Acme Corp',
    priority: 'Urgent',
    status: 'In progress',
    agent: 'T. Souza',
    updated: '2m ago',
  },
  {
    id: 'HD-3288',
    subject: 'Password reset link not arriving',
    requester: 'M. Duarte, Vega Ltd',
    priority: 'High',
    status: 'Waiting on customer',
    agent: 'P. Nunes',
    updated: '6m ago',
  },
  {
    id: 'HD-3286',
    subject: 'Export to CSV missing last column',
    requester: 'R. Costa, Nimbus SA',
    priority: 'Normal',
    status: 'In progress',
    agent: 'T. Souza',
    updated: '11m ago',
  },
  {
    id: 'HD-3281',
    subject: 'Request for seat upgrade',
    requester: 'A. Silva, Orbit Inc',
    priority: 'Low',
    status: 'Open',
    agent: 'Unassigned',
    updated: '14m ago',
  },
  {
    id: 'HD-3279',
    subject: 'Mobile app crashes on login, Android',
    requester: 'J. Rocha, Acme Corp',
    priority: 'Urgent',
    status: 'In progress',
    agent: 'P. Nunes',
    updated: '19m ago',
  },
  {
    id: 'HD-3275',
    subject: 'Invoice PDF shows wrong tax rate',
    requester: 'C. Matos, Vega Ltd',
    priority: 'High',
    status: 'Open',
    agent: 'Unassigned',
    updated: '23m ago',
  },
  {
    id: 'HD-3270',
    subject: 'Feature request: bulk export',
    requester: 'S. Prado, Nimbus SA',
    priority: 'Low',
    status: 'Resolved',
    agent: 'T. Souza',
    updated: '1h ago',
  },
  {
    id: 'HD-3266',
    subject: 'Two-factor login loop',
    requester: 'D. Alencar, Orbit Inc',
    priority: 'High',
    status: 'Waiting on customer',
    agent: 'P. Nunes',
    updated: '2h ago',
  },
];

const statuses = [
  'All statuses',
  'Open',
  'In progress',
  'Waiting on customer',
  'Resolved',
];
const priorities = ['All priorities', 'Urgent', 'High', 'Normal', 'Low'];

function Dropdown({ value, options, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm rounded-md pl-3 pr-8 py-2 border outline-none appearance-none"
        style={{
          borderColor: T.border,
          color: T.textPrimary,
          backgroundColor: T.surface,
        }}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        size={13}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: T.textMuted }}
      />
    </div>
  );
}

export const ChamadosLista = () => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [priority, setPriority] = useState('All priorities');

  const filtered = allTickets.filter((t) => {
    const matchesQuery =
      t.subject.toLowerCase().includes(query.toLowerCase()) ||
      t.requester.toLowerCase().includes(query.toLowerCase()) ||
      t.id.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === 'All statuses' || t.status === status;
    const matchesPriority =
      priority === 'All priorities' || t.priority === priority;
    return matchesQuery && matchesStatus && matchesPriority;
  });



  return (
    <main
      className="flex min-h-screen w-full"
      style={{
        backgroundColor: T.bg,
        color: T.textPrimary,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* ======= SIDEBAR ======== */}
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 gap-2">
        {/* Topbar */}
        <header
          className="flex items-center justify-between px-4 md:px-6 py-2 border-b"
          style={{ borderColor: T.border, backgroundColor: T.surface }}
        >
          <div>
            <p className="text-xs" style={{ color: T.textMuted }}>
              Helpdesk / Chamados
            </p>
            <h1
              className="text-xl font-semibold mt-0.5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Todos Chamados
            </h1>
          </div>
          <NavLink>
            <Link to="/novoChamado">
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium cursor-pointer"
                style={{ backgroundColor: T.ink, color: '#F7F8FA' }}
              >
                <Plus size={15} />
                Novo Chamado
              </button>
            </Link>
          </NavLink>
        </header>
        <main className="p-4 md:p-6 space-y-4">
          
          {/* Filters */}
          <section
            className="flex flex-wrap items-center gap-3 p-4 rounded-lg border"
            style={{ backgroundColor: T.surface, borderColor: T.border }}
          >
            <article
              className="flex items-center gap-2 px-3 py-2 rounded-md border flex-1 min-w-[220px]"
              style={{ borderColor: T.border }}
            >
              <Search size={14} color={T.textMuted} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by ticket, subject, or requester"
                className="text-sm outline-none bg-transparent w-full"
                style={{ color: T.textPrimary }}
              />
            </article>
            <Dropdown value={status} options={statuses} onChange={setStatus} />
            <Dropdown
              value={priority}
              options={priorities}
              onChange={setPriority}
            />
            <span
              className="flex items-center gap-1.5 text-xs ml-auto"
              style={{ color: T.textMuted }}
            >
              {/* <Filter size={143} />
              {filtered.length} of {allTickets.length} tickets */}
            </span>
          </section>
          {/* Table */}
          <section
            className="rounded-lg border overflow-x-auto h-96"
            style={{ backgroundColor: T.surface, borderColor: T.border }}
          >
            <table className="w-full text-sm overflow-x-scroll">
              <thead>
                <tr className="text-left" style={{ color: T.textMuted }}>
          
                  <th className="font-medium px-5 py-3 text-xs">Chamado</th>
                  <th className="font-medium px-5 py-3 text-xs">Titulo</th>
                  <th className="font-medium px-5 py-3 text-xs">Cliente</th>
                  <th className="font-medium px-5 py-3 text-xs">Prioridade</th>
                  <th className="font-medium px-5 py-3 text-xs">Status</th>
                  <th className="font-medium px-5 py-3 text-xs">Resolvido por</th>
                  <th className="font-medium px-5 py-3 text-xs">Actualizado</th>
                  <th className="font-medium px-5 py-3 text-xs">Acções</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr
                    key={t.id}
                    className="cursor-pointer"
                    style={{ borderTop: `1px solid ${T.border}` }}
                  >
          
                    <td
                      className="px-5 py-3 font-medium text-xs"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {t.id}
                    </td>
                    <td className="px-5 py-3 max-w-[220px] truncate">
                      {t.subject}
                    </td>
                    <td className="px-5 py-3 text-nowrap" style={{ color: T.textMuted }}>
                      {t.requester}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs font-medium"
                        style={{ color: priorityColor[t.priority] }}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs text-nowrap px-2 py-1 rounded-full"
                        style={{
                          color: statusColor[t.status],
                          backgroundColor: T.bg,
                        }}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td
                      className="px-5 py-3"
                      style={{
                        color:
                          t.agent === 'Unassigned' ? T.danger : T.textPrimary,
                      }}
                    >
                      {t.agent}
                    </td>
                    <td
                      className="px-5 py-3"
                      style={{
                        color: T.textMuted,
                        fontFamily: "'IBM Plex Mono', monospace",
                      }}
                    >
                      {t.updated}
                    </td>
                    <td className="flex items-center justify-center gap-1 px-5 py-3 text-xs text-nowrap">
                      <button type="button" className="w-full bg-red-600 text-white text-xs font-medium p-1 rounded-md cursor-pointer">
                      Apagar
                    </button>
                    <button type="button" className="w-full bg-blue-600 text-xs font-medium p-1 rounded-md text-white cursor-pointer">
                      Alterar Status
                    </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-8 text-center text-sm"
                      style={{ color: T.textMuted }}
                    >
                      No tickets match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {/* Pagination */}
            {/* <section
              className="flex items-center justify-between px-5 py-3 border-t text-xs"
              style={{ borderColor: T.border, color: T.textMuted }}
            >
              <span>
                Showing {filtered.length} of {allTickets.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  className="p-1.5 rounded-md border"
                  style={{ borderColor: T.border }}
                >
                  <ChevronLeft size={13} />
                </button>
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-medium"
                  style={{ backgroundColor: T.ink, color: '#F7F8FA' }}
                >
                  1
                </span>
                <button
                  className="px-2.5 py-1 rounded-md border"
                  style={{ borderColor: T.border }}
                >
                  2
                </button>
                <button
                  className="p-1.5 rounded-md border"
                  style={{ borderColor: T.border }}
                >
                  <ChevronRight size={13} />
                </button>
              </div>
            </section> */}
          </section>
        </main>
      </main>
    </main>
  );
};
