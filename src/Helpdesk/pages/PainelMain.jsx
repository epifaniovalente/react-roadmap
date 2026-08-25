import { useState } from 'react';
import {
  Search,
  Clock,
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// ---- Design tokens (shared system) -------------------------------------
// Same palette as the operations dashboard, so the two feel like one
// product family. Brass stays the signature accent — here it marks
// "approaching SLA", the helpdesk equivalent of "needs attention".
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


const kpis = [
  { label: 'Chamados abertos', value: '142', delta: '+9', up: true, invert: true },
  { label: 'Pendetes', value: '18m', delta: '-4m', up: false },
  { label: 'Resolvidos', value: '96.4%', delta: '+1.2%', up: true },
  { label: 'Resolvidos Hoje', value: '37', delta: '+11', up: true },
];

// const volumeTrend = [
//   { day: "Mon", opened: 52, resolved: 48 },
//   { day: "Tue", opened: 61, resolved: 55 },
//   { day: "Wed", opened: 47, resolved: 58 },
//   { day: "Thu", opened: 58, resolved: 50 },
//   { day: "Fri", opened: 64, resolved: 60 },
//   { day: "Sat", opened: 29, resolved: 34 },
//   { day: "Sun", opened: 22, resolved: 27 },
// ];

const priorityMeta = {
  Urgent: { color: T.danger },
  High: { color: T.brass },
  Normal: { color: T.steel },
  Low: { color: T.textMuted },
};

const queue = [
  { time: '2m', subject: 'Payment gateway returning 502', priority: 'Urgent' },
  { time: '6m', subject: 'Password reset link not arriving', priority: 'High' },
  {
    time: '11m',
    subject: 'Export to CSV missing last column',
    priority: 'Normal',
  },
  {
    time: '14m',
    subject: 'Request for seat upgrade, Acme Corp',
    priority: 'Low',
  },
  {
    time: '19m',
    subject: 'Mobile app crashes on login, Android',
    priority: 'Urgent',
  },
  {
    time: '23m',
    subject: 'Invoice PDF shows wrong tax rate',
    priority: 'High',
  },
];

const tickets = [
  {
    id: 'HD-3291',
    requester: 'L. Ferreira, Acme Corp',
    priority: 'Urgent',
    status: 'In progress',
    agent: 'T. Souza',
    sla: '12m left',
  },
  {
    id: 'HD-3288',
    requester: 'M. Duarte, Vega Ltd',
    priority: 'High',
    status: 'Waiting on customer',
    agent: 'P. Nunes',
    sla: '1h 40m',
  },
  {
    id: 'HD-3286',
    requester: 'R. Costa, Nimbus SA',
    priority: 'Normal',
    status: 'In progress',
    agent: 'T. Souza',
    sla: '4h 10m',
  },
  {
    id: 'HD-3281',
    requester: 'A. Silva, Orbit Inc',
    priority: 'Low',
    status: 'Open',
    agent: 'Unassigned',
    sla: '1d 2h',
  },
  {
    id: 'HD-3279',
    requester: 'J. Rocha, Acme Corp',
    priority: 'High',
    status: 'In progress',
    agent: 'P. Nunes',
    sla: '38m left',
  },
];

function statusColor(status) {
  if (status === 'Waiting on customer') return T.brass;
  if (status === 'Open') return T.textMuted;
  return T.success;
}

export const PainelMain = () => {
  const [query, setQuery] = useState('');

  return (
    <main
      className="flex min-h-screen w-full"
      style={{
        backgroundColor: T.bg,
        color: T.textPrimary,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Sidebar */}
      
      <Sidebar/>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header
          className="flex items-center justify-between px-4 md:px-6 py-2 border-b"
          style={{ borderColor: T.border, backgroundColor: T.surface }}
        >
          <div>
            <p className="text-xs" style={{ color: T.textMuted }}>
              Helpdesk / Painel principal
            </p>
            <h1
              className="text-xl font-semibold mt-0.5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Painel
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md border"
              style={{ borderColor: T.border }}
            >
              <Search size={14} color={T.textMuted} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chamado, requesters"
                className="text-sm outline-none bg-transparent w-44 placeholder:text-xs"
                style={{ color: T.textPrimary }}
              />
            </div>
            <div
              className="text-xs px-2 py-1 rounded"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                backgroundColor: T.bg,
                color: T.textMuted,
              }}
            >
              as of 14:32 GMT
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
              style={{ backgroundColor: T.steel, color: '#F7F8FA' }}
            >
              TS
            </div>
          </div>
        </header>

        <main className="p-4 md:p-6 flex flex-col gap-6">
          {/* KPI row */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => {
              return (
                <article
                  key={k.label}
                  className="p-4 rounded-lg border"
                  style={{ backgroundColor: T.surface, borderColor: T.border }}
                >
                  <p className="text-xs" style={{ color: T.textMuted }}>
                    {k.label}
                  </p>
                  {/* ============ VALOR CARD ============  */}
                  <div className="flex items-end justify-between mt-2">
                    <span
                      className="text-2xl font-semibold"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {k.value}
                    </span>
                  </div>
                  <div
                    className="h-px mt-3"
                    style={{ backgroundColor: T.brassSoft }}
                  />
                </article>
              );
            })}
          </section>

          {/* =========== GRAFICO DE CHAMADOS + ESTATISTICAS =========== */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article
              className="lg:col-span-2 p-5 rounded-lg border"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <article className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold">
                  Volume de chamados, Ultimos 7 dias
                </h2>
                <div
                  className="flex items-center gap-3 text-xs"
                  style={{ color: T.textMuted }}
                >
                  <span className="flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ backgroundColor: T.steel }}
                    />
                    Abertos
                  </span>
                  <span className="flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ backgroundColor: T.brass }}
                    />
                    Resolvidos
                  </span>
                </div>
              </article>
              {/* <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={volumeTrend} margin={{ left: -20, right: 10 }}>
                  <defs>
                    <linearGradient id="openedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={T.steel} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={T.steel} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="resolvedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={T.brass} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={T.brass} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={T.border} vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: T.textMuted }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: T.textMuted }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderColor: T.border, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }}
                  />
                  <Area type="monotone" dataKey="opened" stroke={T.steel} strokeWidth={2} fill="url(#openedFill)" />
                  <Area type="monotone" dataKey="resolved" stroke={T.brass} strokeWidth={2} fill="url(#resolvedFill)" />
                </AreaChart>
              </ResponsiveContainer> */}
            </article>

            <article className="p-5 rounded-lg border flex flex-col"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <h2 className="text-sm font-semibold mb-1">Fila de entrada</h2>
              <p className="text-xs mb-3" style={{ color: T.textMuted }}>
                Mais novos primeiro.
              </p>

              <section
                className="flex flex-col divide-y"
                style={{ borderColor: T.border }}
              >
                {queue.map((q, i) => (
                  <article
                    key={i}
                    className="flex items-center justify-between py-2.5"
                    style={{ borderColor: T.border }}
                  >
                    <div className="min-w-0">
                      <p
                        className="text-xs truncate"
                        style={{ color: T.textPrimary }}
                      >
                        {q.subject}
                      </p>
                      <p
                        className="text-[11px] flex items-center gap-1"
                        style={{
                          color: T.textMuted,
                          fontFamily: "'IBM Plex Mono', monospace",
                        }}
                      >
                        <Clock size={10} /> {q.time} ago
                      </p>
                    </div>
                    <span
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full pl-2 shrink-0"
                      style={{
                        color: priorityMeta[q.priority].color,
                        backgroundColor: T.bg,
                      }}
                    >
                      {q.priority}
                    </span>
                  </article>
                ))}
              </section>
            </article>
          </section>

          {/* Tickets table */}
          <section className="rounded-lg border overflow-hidden"
            style={{ backgroundColor: T.surface, borderColor: T.border }}
          >
            <article className="flex items-center justify-between px-5 py-4">
              <h2 className="text-sm font-semibold">Chamados Abertos</h2>
              <span className="text-xs" style={{ color: T.textMuted }}>
                {tickets.length} Listados
              </span>
            </article>
            {/* ============= TABELA DE CHAMADOS ============= */}
            <table className="w-full text-sm">
              <thead>
                <tr
                  className="text-left"
                  style={{
                    color: T.textMuted,
                    borderTop: `1px solid ${T.border}`,
                  }} >
                  <th className="font-medium px-5 py-2 text-xs">Chamado</th>
                  <th className="font-medium px-5 py-2 text-xs">Requester</th>
                  <th className="font-medium px-5 py-2 text-xs">Prioridade</th>
                  <th className="font-medium px-5 py-2 text-xs">Status</th>
                  <th className="font-medium px-5 py-2 text-xs">Resolvido por</th>
                  <th className="font-medium px-5 py-2 text-xs">Data</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} style={{ borderTop: `1px solid ${T.border}` }}>
                    <td
                      className="px-5 py-3 font-medium"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {t.id}
                    </td>
                    <td className="px-5 py-3" style={{ color: T.textMuted }}>
                      {t.requester}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs font-medium"
                        style={{ color: priorityMeta[t.priority].color }}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="text-xs px-2 py-1 rounded-full"
                        style={{
                          color: statusColor(t.status),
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
                        fontFamily: "'IBM Plex Mono', monospace",
                        color: T.textMuted,
                      }}
                    >
                      {t.sla}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </main>
    </main>
  );
};
