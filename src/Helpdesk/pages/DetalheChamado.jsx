import { useState } from 'react';
import {
  ArrowLeft,
  Paperclip,
  Send,
  Clock,
  User,
  Tag,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';

// Shared design tokens — same system as the operations and helpdesk
// overview dashboards, so this screen reads as the same product.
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

const thread = [
  {
    author: 'L. Ferreira',
    role: 'requester',
    time: '09:12',
    body: 'The payment gateway has been returning a 502 since this morning for about 1 in 5 checkout attempts. Started right after the last deploy.',
  },
  {
    author: 'T. Souza',
    role: 'agent',
    time: '09:18',
    body: 'Thanks for the report — pulling the deploy logs now to check the timing against the error spike.',
  },
  {
    author: 'T. Souza',
    role: 'agent',
    time: '09:31',
    body: 'Confirmed: the 502s line up with the new payment-service pod rollout. Rolling back to the previous version while we investigate.',
  },
  {
    author: 'L. Ferreira',
    role: 'requester',
    time: '09:36',
    body: 'Understood, standing by. Please flag if you need anything on our end to reproduce it.',
  },
];

const history = [
  { icon: AlertTriangle, label: 'Ticket opened by L. Ferreira', time: '09:12' },
  { icon: User, label: 'Assigned to T. Souza', time: '09:14' },
  { icon: Tag, label: 'Priority set to Urgent', time: '09:15' },
  { icon: CheckCircle2, label: 'Status changed to In progress', time: '09:18' },
];

const attachments = [
  { name: 'checkout-error-log.txt', size: '84 KB' },
  { name: 'screenshot-502.png', size: '212 KB' },
];

export const DetalheChamado = () => {
  const [reply, setReply] = useState('');

  return (
    <main
      className="flex min-h-screen w-full"
      style={{
        backgroundColor: T.bg,
        color: T.textPrimary,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* ====== SIDEBAR ====== */}
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 gap-4">
        {/* Topbar */}
        <header
          className="flex items-center justify-between px-4 md:px-6 py-2 border-b"
          style={{ borderColor: T.border, backgroundColor: T.surface }}
        >
          <div className="flex items-center gap-3">
            
            <div>
              <p className="text-xs" style={{ color: T.textMuted }}>
                Helpdesk / Tickets / HD-3291
              </p>
              <h1
                className="text-lg font-semibold mt-0.5"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Payment gateway returning 502
              </h1>
            </div>
          </div>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ color: T.danger, backgroundColor: T.bg }}
          >
            Urgent · 12m left on SLA
          </span>
        </header>
        <section className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Thread */}
          <div
            className="lg:col-span-2 rounded-lg border flex flex-col"
            style={{ backgroundColor: T.surface, borderColor: T.border }}
          >
            <div
              className="px-5 py-4 border-b"
              style={{ borderColor: T.border }}
            >
              <h2 className="text-sm font-semibold">Conversation</h2>
            </div>
            <div
              className="flex-1 flex flex-col gap-4 p-5 overflow-y-auto"
              style={{ maxHeight: 420 }}
            >
              {thread.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'agent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[85%]">
                    <div
                      className="flex items-center gap-2 mb-1 text-xs"
                      style={{
                        color: T.textMuted,
                        justifyContent:
                          m.role === 'agent' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <span
                        className="font-medium"
                        style={{ color: T.textPrimary }}
                      >
                        {m.author}
                      </span>
                      <span>{m.time}</span>
                    </div>
                    <div
                      className="px-4 py-2.5 rounded-lg text-sm leading-relaxed"
                      style={{
                        backgroundColor: m.role === 'agent' ? T.steel : T.bg,
                        color: m.role === 'agent' ? '#F7F8FA' : T.textPrimary,
                      }}
                    >
                      {m.body}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Reply box */}
            <div
              className="p-4 border-t flex items-end gap-3"
              style={{ borderColor: T.border }}
            >
              <button className="p-2 rounded-md" style={{ color: T.textMuted }}>
                <Paperclip size={18} />
              </button>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a reply to the requester"
                rows={1}
                className="flex-1 text-sm outline-none resize-none rounded-md px-3 py-2 border"
                style={{ borderColor: T.border, color: T.textPrimary }}
              />
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium"
                style={{ backgroundColor: T.ink, color: '#F7F8FA' }}
              >
                <Send size={14} />
                Reply
              </button>
            </div>
          </div>

          {/* Side panel */}
          <div className="flex flex-col gap-6">
            {/* Requester */}
            <div
              className="p-5 rounded-lg border"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <h2 className="text-sm font-semibold mb-3">Requester</h2>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold"
                  style={{ backgroundColor: T.steel, color: '#F7F8FA' }}
                >
                  LF
                </div>
                <div>
                  <p className="text-sm font-medium">L. Ferreira</p>
                  <p className="text-xs" style={{ color: T.textMuted }}>
                    Acme Corp · Enterprise plan
                  </p>
                </div>
              </div>
              <div
                className="h-px my-4"
                style={{ backgroundColor: T.brassSoft }}
              />
              <dl className="text-xs flex flex-col gap-2">
                <div className="flex justify-between">
                  <dt style={{ color: T.textMuted }}>Assigned to</dt>
                  <dd className="font-medium">T. Souza</dd>
                </div>
                <div className="flex justify-between">
                  <dt style={{ color: T.textMuted }}>Status</dt>
                  <dd className="font-medium">In progress</dd>
                </div>
                <div className="flex justify-between">
                  <dt style={{ color: T.textMuted }}>Opened</dt>
                  <dd className="font-medium">09:12, today</dd>
                </div>
              </dl>
            </div>

            {/* History */}
            <div
              className="p-5 rounded-lg border"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <h2 className="text-sm font-semibold mb-3">History</h2>
              <div className="flex flex-col gap-3">
                {history.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs">
                    <h.icon
                      size={14}
                      style={{ color: T.brass, marginTop: 1 }}
                    />
                    <div className="flex-1">
                      <p style={{ color: T.textPrimary }}>{h.label}</p>
                      <p
                        className="flex items-center gap-1 mt-0.5"
                        style={{
                          color: T.textMuted,
                          fontFamily: "'IBM Plex Mono', monospace",
                        }}
                      >
                        <Clock size={10} /> {h.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attachments */}
            <div
              className="p-5 rounded-lg border"
              style={{ backgroundColor: T.surface, borderColor: T.border }}
            >
              <h2 className="text-sm font-semibold mb-3">Attachments</h2>
              <div className="flex flex-col gap-2">
                {attachments.map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center justify-between px-3 py-2 rounded-md border text-xs"
                    style={{ borderColor: T.border }}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Paperclip size={12} style={{ color: T.textMuted }} />
                      {a.name}
                    </span>
                    <span style={{ color: T.textMuted }}>{a.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </main>
  );
};
