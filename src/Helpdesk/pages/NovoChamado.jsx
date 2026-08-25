import { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';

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
  danger: '#B4423D',
};

const prioridades = ['Baixa', 'Media', 'Alta'];
// const categorias = [
//   'Billing',
//   'Technical issue',
//   'Account access',
//   'Feature request',
//   'Other',
// ];

function Field({ label, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium" style={{ color: T.textPrimary }}>
        {label}
      </label>
      {children}
      {hint && (
        <p className="text-xs" style={{ color: T.textMuted }}>
          {hint}
        </p>
      )}
    </div>
  );
}

const inputStyle = {
  borderColor: T.border,
  color: T.textPrimary,
  backgroundColor: T.surface,
};

export const NovoChamado = () => {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [requester, setRequester] = useState('');
  const [priority, setPriority] = useState('Media');

  return (
    <main
      className="flex min-h-screen w-full"
      style={{
        backgroundColor: T.bg,
        color: T.textPrimary,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* ========= SIDEBAR ========= */}
      <Sidebar />

      <section className="flex-1 flex flex-col min-w-0 gap-4">
        {/* Topbar */}
        <header
          className="flex items-center gap-3 px-4 md:px-6 py-2 border-b"
          style={{ borderColor: T.border, backgroundColor: T.surface }}
        >
          <button className="p-1.5 rounded-md" style={{ color: T.textMuted }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <p className="text-xs" style={{ color: T.textMuted }}>
              Helpdesk / Chamados / Novo
            </p>
            <h1
              className="text-lg font-semibold mt-0.5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Abrir Chamado
            </h1>
          </div>
        </header>

        {/* ======== CONTEUDO PRINCIPAL ========= */}
        <main className="p-4 md:p-6">
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div
              className="lg:col-span-2 rounded-lg border p-6 flex flex-col gap-5"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <Field label="Requerente" hint="Name ou email do requerente">
                <input
                  value={requester}
                  onChange={(e) => setRequester(e.target.value)}
                  placeholder="ex.: l.ferreira@helpdesk.com"
                  className="text-sm rounded-md px-3 py-2 border outline-none"
                  style={inputStyle}
                />
              </Field>
              <Field label="Titulo" hint="Um titulo sobre o chamado">
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="ex.: Serviço de impressão inacessível"
                  className="text-sm rounded-md px-3 py-2 border outline-none"
                  style={inputStyle}
                />
              </Field>
              <Field
                label="Descrição"
                hint="descricao breve, o que foi esperado, o que aconteceu inves disso."
              >
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descrição detalhada"
                  rows={6}
                  className="text-sm rounded-md px-3 py-2 border outline-none resize-none"
                  style={inputStyle}
                />
              </Field>
              <article className="grid grid-cols-1 gap-4">
                <Field label="Prioridade">
                  <div className="relative">
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full text-sm rounded-md px-3 py-2 border outline-none appearance-none"
                      style={inputStyle}
                    >
                      {prioridades.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={14}
                      className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: T.textMuted }}
                    />
                  </div>
                </Field>
              </article>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  className="px-4 py-2 rounded-md text-sm font-medium border"
                  style={{ borderColor: T.border, color: T.textPrimary }}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 rounded-md text-sm font-medium"
                  style={{ backgroundColor: T.ink, color: '#F7F8FA' }}
                >
                  Abrir Chamado
                </button>
              </div>
            </div>
            {/* Side panel: preview + guidance */}
            <div className="flex flex-col gap-6">
              <div
                className="p-5 rounded-lg border"
                style={{ backgroundColor: T.surface, borderColor: T.border }}
              >
                <h2 className="text-sm font-semibold mb-3">Resumo</h2>
                <p className="text-xs mb-1" style={{ color: T.textMuted }}>
                  Titulo
                </p>
                <p className="text-sm mb-3">{subject || '—'}</p>
                <div className="flex gap-2">
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{
                      color: priority === 'Alta' ? T.danger : T.brass,
                      backgroundColor: T.bg,
                    }}
                  >
                    {priority}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{ color: T.textMuted, backgroundColor: T.bg }}
                  >
                    cate
                  </span>
                </div>
                <div
                  className="h-px my-4"
                  style={{ backgroundColor: T.brassSoft }}
                />
                <p className="text-xs" style={{ color: T.textMuted }}>
                  Este é como o chamado vai aparecer na lista de chamados.
                </p>
              </div>
            </div>
          </section>
        </main>
      </section>
    </main>
  );
};
