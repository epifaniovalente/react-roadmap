import { useEffect, useRef, useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Newspaper,
  ArrowRight,
  ArrowUpRight,
  // Github,
  // Linkedin,
  // Instagram,
  Send,
  CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

/* ------------------------------------------------------------------ */
/*  MOCK DATA                                                          */
/* ------------------------------------------------------------------ */

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "sobre", label: "Sobre", icon: User },
  { id: "servicos", label: "Serviço", icon: Briefcase },
  { id: "blog", label: "Blog", icon: Newspaper },
];

const WHAT_I_DO = [
  { n: "01", title: "Design de interface", desc: "Hierarquia clara, atrito zero." },
  { n: "02", title: "Front-end", desc: "React, TypeScript, Tailwind." },
  { n: "03", title: "Design systems", desc: "Componentes que crescem com o produto." },
  { n: "04", title: "Prototipagem", desc: "Do rascunho ao clicável em dias." },
];

const PROJECTS = [
  {
    n: "01",
    title: "Aurora",
    tag: "Painel financeiro",
    year: "2025",
    desc: "Dashboard para fintech B2B — redesenho reduziu o tempo de leitura de relatórios em 40%.",
    big: true,
  },
  {
    n: "02",
    title: "Rosa dos Ventos",
    tag: "E-commerce",
    year: "2024",
    desc: "Loja para um coletivo de ceramistas, checkout enxuto.",
  },
  {
    n: "03",
    title: "Estúdio Verbo",
    tag: "Institucional",
    year: "2024",
    desc: "Tipografia como elemento principal de navegação.",
  },
  {
    n: "04",
    title: "Trilha",
    tag: "App mobile",
    year: "2023",
    desc: "App offline-first para trilhas e caminhadas.",
  },
];

const TOOLS = ["Figma", "React", "TypeScript", "Tailwind CSS", "Git", "Framer", "Notion", "VS Code"];

const STATS = [
  { value: "7", label: "anos de experiência" },
  { value: "38", label: "projetos entregues" },
  { value: "12", label: "clientes recorrentes" },
];

const SERVICES = [
  {
    n: "01",
    title: "Site institucional",
    price: "1.800€",
    items: ["Design sob medida", "CMS simples", "SEO técnico básico"],
  },
  {
    n: "02",
    title: "Produto digital",
    price: "sob consulta",
    items: ["Pesquisa e wireframes", "UI + design system", "Front-end em React"],
    featured: true,
  },
  {
    n: "03",
    title: "Consultoria de UI",
    price: "180€/sessão",
    items: ["Auditoria de UI/UX", "Relatório priorizado", "Sessão de follow-up"],
  },
];

const BLOG_POSTS = [
  { n: "01", date: "12 Ago 2026", title: "O que aprendi refazendo o mesmo componente três vezes" },
  { n: "02", date: "03 Jun 2026", title: "Design systems pequenos também merecem documentação" },
  { n: "03", date: "21 Abr 2026", title: "Tailwind não é o inimigo da criatividade" },
];

/* ------------------------------------------------------------------ */
/*  SMALL UI PRIMITIVES                                                */
/* ------------------------------------------------------------------ */

function SectionHead({ n, label, dark = false }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span
        className={`flex h-8 w-8 items-center justify-center font-mono text-xs font-bold ${
          dark ? "bg-white text-[#0D0D0D]" : "bg-[#FF3D00] text-white"
        }`}
      >
        {n}
      </span>
      <span
        className={`text-xs font-bold uppercase tracking-[0.3em] ${
          dark ? "text-white/70" : "text-[#0D0D0D]/60"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function BigNumeral({ children, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-black leading-none text-[#F0F0F0] ${className}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function PortfolioSwiss() {
  const [active, setActive] = useState("home");
  const sectionRefs = useRef({});

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const setRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#0D0D0D] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;900&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        html { scroll-behavior: smooth; }
      `}</style>

      <div className="font-body">
        {/* ============================================================ */}
        {/* HERO                                                          */}
        {/* ============================================================ */}
        <section id="home" ref={setRef("home")} className="relative overflow-hidden border-b-4 border-[#0D0D0D] px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <BigNumeral className="absolute -top-4 left-2 text-[7rem] sm:text-[10rem] md:-top-10 md:text-[16rem]">
            01
          </BigNumeral>

          <div className="relative mx-auto max-w-5xl">
            <div className="mb-8 inline-flex items-center gap-2 bg-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-white">
              <span className="h-2 w-2 bg-[#FF3D00]" />
              dispon&iacute;vel para novos projetos
            </div>

            <h1 className="font-display font-black uppercase leading-[0.92] text-[15vw] sm:text-6xl md:text-7xl lg:text-8xl tracking-tight">
              Bruno
              <br />
              <span className="text-[#FF3D00]">Ara&#231;&#227;o</span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
              <p className="max-w-lg text-lg text-[#0D0D0D]/70 md:text-xl">
                Design e desenvolvimento de interfaces &mdash; do rascunho no papel
                ao componente em produ&ccedil;&atilde;o.
              </p>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {["UI Design", "Front-end", "Design systems"].map((t) => (
                  <span
                    key={t}
                    className="bg-[#FF3D00] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo("servicos")}
                className="group inline-flex items-center gap-2 bg-[#0D0D0D] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#FF3D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D00]"
              >
                Ver servi&ccedil;os
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollTo("sobre")}
                className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide transition-colors hover:border-[#FF3D00] hover:text-[#FF3D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D00]"
              >
                Sobre mim
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* O QUE FA&Ccedil;O                                             */}
        {/* ============================================================ */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHead n="02" label="O que fa&ccedil;o" />
            <div className="grid divide-y-2 divide-[#0D0D0D] border-y-2 border-[#0D0D0D] sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 lg:grid-cols-4">
              {WHAT_I_DO.map((item) => (
                <div key={item.n} className="p-6">
                  <span className="font-mono text-xs font-bold text-[#FF3D00]">{item.n}</span>
                  <h3 className="font-display mt-2 text-xl font-bold uppercase">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#0D0D0D]/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PROJETOS &mdash; bento                                        */}
        {/* ============================================================ */}
        <section className="px-6 py-20 bg-[#F5F5F5] border-y-4 border-[#0D0D0D]">
          <div className="mx-auto max-w-5xl">
            <SectionHead n="03" label="Projetos selecionados" />
            <div className="grid gap-4 sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <div
                  key={p.n}
                  className={`group relative bg-white border-2 border-[#0D0D0D] p-7 transition-colors hover:bg-[#0D0D0D] hover:text-white ${
                    p.big ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-[#FF3D00]">
                      {p.n} &middot; {p.year}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-40 group-hover:opacity-100" />
                  </div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF3D00] mb-2">
                    {p.tag}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold uppercase mb-3">
                    {p.title}
                  </h3>
                  <p className="max-w-md text-sm text-current/70 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SOBRE MIM                                                     */}
        {/* ============================================================ */}
        <section id="sobre" ref={setRef("sobre")} className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHead n="04" label="Sobre mim" />
            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] items-start">
              <div className="relative aspect-[4/5] border-2 border-[#0D0D0D] bg-[#F5F5F5] flex items-center justify-center">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/40">
                  foto &middot; 4:5
                </span>
              </div>
              <div>
                <p className="text-lg leading-relaxed text-[#0D0D0D]/80 mb-6">
                  Sou designer e front-end developer h&aacute; 7 anos. Comecei
                  desenhando cart&otilde;es de visita para vizinhos e hoje construo
                  produtos digitais inteiros &mdash; da pesquisa ao c&oacute;digo
                  que vai pra produ&ccedil;&atilde;o.
                </p>
                <p className="text-lg leading-relaxed text-[#0D0D0D]/80 mb-10">
                  Gosto de projetos onde o design precisa justificar cada decis&atilde;o.
                </p>
                <div className="grid grid-cols-3 divide-x-2 divide-[#0D0D0D] border-y-2 border-[#0D0D0D]">
                  {STATS.map((s) => (
                    <div key={s.label} className="bg-[#FF3D00] p-5 text-center first:bg-[#0D0D0D]">
                      <p className="font-display text-3xl font-black text-white">{s.value}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-white/80">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FERRAMENTAS                                                   */}
        {/* ============================================================ */}
        <section className="px-6 py-16 border-y-4 border-[#0D0D0D]">
          <div className="mx-auto max-w-5xl flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] mr-2">
              Ferramentas
            </span>
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="border-2 border-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SERVI&Ccedil;OS                                               */}
        {/* ============================================================ */}
        <section id="servicos" ref={setRef("servicos")} className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHead n="05" label="Servi&ccedil;os" />
            <div className="grid divide-y-2 divide-[#0D0D0D] border-2 border-[#0D0D0D] md:grid-cols-3 md:divide-x-2 md:divide-y-0">
              {SERVICES.map((s) => (
                <div
                  key={s.n}
                  className={`relative flex flex-col p-7 ${s.featured ? "bg-[#0D0D0D] text-white" : ""}`}
                >
                  {s.featured && (
                    <span className="absolute right-0 top-0 bg-[#FF3D00] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                      mais pedido
                    </span>
                  )}
                  <span
                    className={`font-mono text-xs font-bold mb-4 ${
                      s.featured ? "text-[#FF3D00]" : "text-[#FF3D00]"
                    }`}
                  >
                    {s.n}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase mb-2">{s.title}</h3>
                  <p className="font-mono text-sm font-bold mb-5">{s.price}</p>
                  <ul
                    className={`mt-auto space-y-2 border-t-2 pt-5 ${
                      s.featured ? "border-white/20" : "border-[#0D0D0D]/10"
                    }`}
                  >
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-2 text-sm">
                        <span className="h-1.5 w-1.5 bg-[#FF3D00]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* BLOG                                                          */}
        {/* ============================================================ */}
        <section id="blog" ref={setRef("blog")} className="px-6 py-20 bg-[#F5F5F5] border-y-4 border-[#0D0D0D]">
          <div className="mx-auto max-w-5xl">
            <SectionHead n="06" label="Blog" />
            <div className="divide-y-2 divide-[#0D0D0D] border-y-2 border-[#0D0D0D]">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.n}
                  href="#"
                  className="group flex flex-col gap-2 bg-white py-6 px-2 transition-colors hover:bg-[#0D0D0D] hover:text-white sm:flex-row sm:items-center sm:gap-6 sm:px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF3D00]"
                >
                  <span className="font-mono text-xs font-bold text-[#FF3D00] sm:w-10">
                    {post.n}
                  </span>
                  <h3 className="font-display flex-1 text-lg font-bold uppercase">
                    {post.title}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-wide opacity-60">
                    {post.date}
                  </span>
                  <ArrowRight className="hidden h-4 w-4 transition-transform group-hover:translate-x-1 sm:block" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CTA + FORMUL&Aacute;RIO DE CONTATO                            */}
        {/* ============================================================ */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="grid overflow-hidden border-2 border-[#0D0D0D] md:grid-cols-2">
              {/* Lado CTA */}
              <div className="relative flex flex-col justify-center bg-[#FF3D00] p-8 md:p-12">
                <BigNumeral className="absolute -bottom-6 -right-2 text-[7rem] text-white/10">
                  07
                </BigNumeral>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-white/80 mb-5">
                  Vamos conversar
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-black uppercase leading-tight text-white mb-4">
                  Tem um projeto em mente?
                </h2>
                <p className="text-white/90 max-w-sm leading-relaxed">
                  Conte um pouco sobre a ideia e eu respondo em at&eacute; 2 dias
                  &uacute;teis com pr&oacute;ximos passos e prazo estimado.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  <span className="border-2 border-white/40 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-white">
                    Resposta em 48h
                  </span>
                  <span className="border-2 border-white/40 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-white">
                    Sem compromisso
                  </span>
                </div>
              </div>

              {/* Lado Formul&aacute;rio */}
              <div className="border-t-2 border-[#0D0D0D] bg-white p-8 md:border-l-2 md:border-t-0 md:p-12">
                {sent ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <CheckCircle2 className="h-10 w-10 text-[#FF3D00] mb-4" />
                    <h3 className="font-display text-xl font-bold uppercase mb-2">
                      Mensagem enviada
                    </h3>
                    <p className="text-sm text-[#0D0D0D]/60 max-w-xs">
                      Obrigado, {form.name.split(" ")[0]}. Vou responder em breve pelo
                      e-mail {form.email}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex h-full flex-col gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D]/60"
                      >
                        Nome
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="O seu nome"
                        className="w-full border-2 border-[#0D0D0D] bg-white px-4 py-3 text-sm outline-none placeholder:text-[#0D0D0D]/30 focus-visible:border-[#FF3D00]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D]/60"
                      >
                        E-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="voce@email.com"
                        className="w-full border-2 border-[#0D0D0D] bg-white px-4 py-3 text-sm outline-none placeholder:text-[#0D0D0D]/30 focus-visible:border-[#FF3D00]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <label
                        htmlFor="message"
                        className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D]/60"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Conte um pouco sobre o projeto"
                        className="w-full flex-1 resize-none border-2 border-[#0D0D0D] bg-white px-4 py-3 text-sm outline-none placeholder:text-[#0D0D0D]/30 focus-visible:border-[#FF3D00]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#0D0D0D] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#FF3D00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D00]"
                    >
                      Enviar mensagem
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER                                                        */}
        {/* ============================================================ */}
        <footer className="border-t-4 border-[#0D0D0D] px-6 pt-12 pb-32">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
              <div>
                <p className="font-display text-2xl font-black uppercase">
                  Bruno <span className="text-[#FF3D00]">Ara&#231;&#227;o</span>
                </p>
                <p className="mt-2 max-w-xs text-sm text-[#0D0D0D]/60">
                  Design de interface e front-end, feito sob medida.
                </p>
              </div>

              <div className="flex gap-10">
                <div>
                  <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0D0D0D]/50">
                    Navega&ccedil;&atilde;o
                  </p>
                  <ul className="space-y-2 text-sm font-medium">
                    {NAV_ITEMS.map((i) => (
                      <li key={i.id}>
                        <button
                          onClick={() => scrollTo(i.id)}
                          className="hover:text-[#FF3D00] transition-colors"
                        >
                          {i.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0D0D0D]/50">
                    Redes
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-[#FF3D00] transition-colors">
                        <FaGithub className="h-4 w-4" /> Github
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-[#FF3D00] transition-colors">
                        <FaLinkedin className="h-4 w-4" /> LinkedIn
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-[#FF3D00] transition-colors">
                        <FaInstagram className="h-4 w-4" /> Instagram
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t-2 border-[#0D0D0D] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] text-[#0D0D0D]/50">
                &copy; 2026 Bruno Ara&#231;&#227;o. Todos os direitos reservados.
              </p>
              <p className="font-mono text-[11px] text-[#0D0D0D]/50">
                Feito &agrave; m&atilde;o em Lisboa.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* ============================================================ */}
      {/* FLOATING BOTTOM NAV                                            */}
      {/* ============================================================ */}
      <nav className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <div className="flex items-center gap-1 rounded-full border-2 border-[#0D0D0D] bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(13,13,13,0.2)] backdrop-blur">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D00] ${
                  isActive ? "bg-[#FF3D00] text-white" : "text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
