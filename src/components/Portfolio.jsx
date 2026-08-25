import  { useEffect, useRef, useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Newspaper,
  ArrowUpRight,
  ArrowRight,
  // Github,
  // Linkedin,
  // Instagram,
  // Mail,
  PenTool,
  Code2,
  Layers,
  Boxes,
  // Figma,
  GitBranch,
  Terminal,
  Palette,
  Component,
  FileCode2,
  Sparkles,
  Mail,
} from "lucide-react";
import { FaGithubSquare, FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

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
  {
    n: "01",
    title: "Design de interface",
    desc: "Telas que resolvem antes de decorar — hierarquia clara, atrito zero.",
    icon: Palette,
  },
  {
    n: "02",
    title: "Desenvolvimento front-end",
    desc: "React, TypeScript e Tailwind, com atenção a performance e acessibilidade.",
    icon: Code2,
  },
  {
    n: "03",
    title: "Design systems",
    desc: "Componentes documentados que crescem junto com o produto.",
    icon: Component,
  },
  {
    n: "04",
    title: "Prototipagem",
    desc: "Da ideia no guardanapo ao protótipo clicável em poucos dias.",
    icon: FileCode2,
  },
];

const PROJECTS = [
  {
    n: "01",
    title: "Aurora",
    tag: "Painel financeiro",
    year: "2025",
    stack: ["React", "TypeScript", "Recharts"],
    desc: "Dashboard de indicadores para uma fintech B2B — redesenho reduziu o tempo de leitura de relatórios em 40%.",
    accent: "orange",
  },
  {
    n: "02",
    title: "Rosa dos Ventos",
    tag: "E-commerce artesanal",
    year: "2024",
    stack: ["Shopify", "Liquid", "Alpine.js"],
    desc: "Loja para um coletivo de ceramistas, com catálogo fotográfico pesado e checkout enxuto.",
    accent: "navy",
  },
  {
    n: "03",
    title: "Estúdio Verbo",
    tag: "Site institucional",
    year: "2024",
    stack: ["Webflow", "GSAP"],
    desc: "Identidade digital para um estúdio de branding — tipografia como elemento principal de navegação.",
    accent: "orange",
  },
  {
    n: "04",
    title: "Trilha",
    tag: "App de caminhadas",
    year: "2023",
    stack: ["React Native", "MapLibre"],
    desc: "App offline-first para trilhas — mapas cacheados e registro de percurso em tempo real.",
    accent: "navy",
  },
];

const TOOLS = [
  { name: "Figma", icon: Component },
  { name: "React", icon: Component },
  { name: "TypeScript", icon: FileCode2 },
  { name: "Tailwind CSS", icon: Layers },
  { name: "Git", icon: GitBranch },
  { name: "Terminal", icon: Terminal },
  { name: "Framer", icon: Boxes },
  { name: "VS Code", icon: PenTool },
];

const SERVICES = [
  {
    n: "01",
    title: "Site institucional",
    price: "a partir de 1.800€",
    desc: "Site rápido, responsivo e fácil de manter — do briefing ao ar em 3 a 4 semanas.",
    items: ["Design sob medida", "CMS simples", "SEO técnico básico"],
  },
  {
    n: "02",
    title: "Produto digital",
    price: "sob consulta",
    desc: "Design e front-end de SaaS, do fluxo inicial ao design system completo.",
    items: ["Pesquisa e wireframes", "UI + design system", "Front-end em React"],
    featured: true,
  },
  {
    n: "03",
    title: "Consultoria de UI",
    price: "180€ / sessão",
    desc: "Revisão de interfaces existentes, com relatório objetivo de prioridades.",
    items: ["Auditoria de UI/UX", "Relatório priorizado", "Sessão de follow-up"],
  },
];

const BLOG_POSTS = [
  {
    n: "01",
    date: "12 Ago 2026",
    read: "6 min",
    title: "O que aprendi refazendo o mesmo componente três vezes",
    excerpt:
      "Sobre quando vale a pena reescrever e quando é só perfeccionismo disfarçado de engenharia.",
  },
  {
    n: "02",
    date: "03 Jun 2026",
    read: "4 min",
    title: "Design systems pequenos também merecem documentação",
    excerpt: "Um guia curto de como documentar sem transformar isso num segundo produto.",
  },
  {
    n: "03",
    date: "21 Abr 2026",
    read: "8 min",
    title: "Tailwind não é o inimigo da criatividade",
    excerpt: "Como sair do 'card com sombra e cantos arredondados' usando as mesmas classes.",
  },
];

/* ------------------------------------------------------------------ */
/*  SMALL UI PRIMITIVES                                                */
/* ------------------------------------------------------------------ */

function Corners({ className = "" }) {
  return (
    <>
      <span
        className={`pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#15130F] ${className}`}
      />
      <span
        className={`pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#15130F] ${className}`}
      />
      <span
        className={`pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#15130F] ${className}`}
      />
      <span
        className={`pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#15130F] ${className}`}
      />
    </>
  );
}

function Eyebrow({ n, label }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="font-mono text-xs tracking-[0.2em] text-white bg-[#FF4D1C] px-2 py-1">
        N&deg; {n}
      </span>
      <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#6B6A63]">
        {label}
      </span>
      <span className="flex-1 border-t border-dashed border-[#D8D5CC]" />
    </div>
  );
}

function Ticket({ children, className = "", accent = "orange" }) {
  const border = accent === "orange" ? "border-[#FF4D1C]" : "border-[#1E2A4A]";
  return (
    <div
      className={`relative bg-white border ${border} p-6 ${className}`}
      style={{
        clipPath:
          "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)",
      }}
    >
      {children}
      <div
        className={`absolute right-0 bottom-0 h-5 w-5 ${
          accent === "orange" ? "bg-[#FF4D1C]" : "bg-[#1E2A4A]"
        }`}
        style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const sectionRefs = useRef({});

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

  return (
    <div className="min-h-screen w-full bg-[#F5F5F1] text-[#15130F] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        html { scroll-behavior: smooth; }
        .bg-grid {
          background-image:
            linear-gradient(#DEDCD3 1px, transparent 1px),
            linear-gradient(90deg, #DEDCD3 1px, transparent 1px);
          background-size: 42px 42px;
        }
        .marquee-track {
          animation: marquee 22s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <div className="font-body">
        {/* ============================================================ */}
        {/* HERO                                                          */}
        {/* ============================================================ */}
        <section
          id="home"
          ref={setRef("home")}
          className="relative overflow-hidden bg-grid border-b border-[#DEDCD3] px-6 pt-28 pb-24 md:pt-36 md:pb-32"
        >

          <div className="relative mx-auto max-w-5xl">
            <div className="mb-8 inline-flex items-center gap-2 border border-[#15130F] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em]">
              {/* <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" /> */}
              Desenvolvedor Web
            </div>

            <h1 className="font-display font-semibold leading-[0.95] text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight">
              Epifânio
              <br />
              Valente
              <span className="text-[#FF4D1C]">.</span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
              <p className="max-w-lg font-body text-lg text-[#4A4940] md:text-xl">
                Desenho e desenvolvo interfaces para produtos digitais &mdash;
                do rascunho no papel ao componente em produção.
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#6B6A63] md:justify-end">
                <span className="border border-[#D8D5CC] bg-white px-3 py-1.5">
                  Database
                </span>
                <span className="border border-[#D8D5CC] bg-white px-3 py-1.5">
                  Back-end
                </span>
                <span className="border border-[#D8D5CC] bg-white px-3 py-1.5">
                  Front-end
                </span>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo("servicos")}
                className="group inline-flex items-center gap-2 bg-[#15130F] px-6 py-3.5 font-mono text-sm text-white transition-colors hover:bg-[#FF4D1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
              >
                Ver serviços
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollTo("sobre")}
                className="inline-flex items-center gap-2 border border-[#15130F] px-6 py-3.5 font-mono text-sm transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
              >
                Sobre mim
              </button>
            </div>
          </div>

          {/* running tool marquee */}
          <div className="relative mt-20 border-y border-[#DEDCD3] bg-[#15130F] py-3">
            <div className="flex w-max marquee-track">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex items-center">
                  {TOOLS.map((t) => (
                    <span
                      key={t.name + i}
                      className="mx-4 font-mono text-xs uppercase tracking-[0.2em] text-[#B8B6AB]"
                    >
                      {t.name} &middot;
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* O QUE FA&Ccedil;O                                             */}
        {/* ============================================================ */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <Eyebrow n="01" label="O que fa&ccedil;o" />
            <h2 className="font-display text-3xl font-semibold mb-12 max-w-md">
              Quatro frentes, um único critério: funciona antes de bonito.
            </h2>
            <div className="grid gap-px bg-[#DEDCD3] sm:grid-cols-2 border border-[#DEDCD3]">
              {WHAT_I_DO.map((item) => (
                <div key={item.n} className="group relative bg-[#F5F5F1] p-8 hover:bg-white transition-colors">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs text-[#9A988E]">{item.n}</span>
                    <item.icon className="h-5 w-5 text-[#9A988E] group-hover:text-[#FF4D1C] transition-colors" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-[#6B6A63] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PROJETOS                                                      */}
        {/* ============================================================ */}
        <section className="px-6 py-24 bg-white border-y border-[#DEDCD3]">
          <div className="mx-auto max-w-5xl">
            <Eyebrow n="02" label="Projetos selecionados" />
            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((p) => (
                <Ticket key={p.n} accent={p.accent}>
                  <div className="flex items-start justify-between mb-6">
                    <span className="font-mono text-xs text-[#9A988E]">
                      N&deg; {p.n} &mdash; {p.year}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9A988E]" />
                  </div>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-widest mb-2 ${
                      p.accent === "orange" ? "text-[#FF4D1C]" : "text-[#1E2A4A]"
                    }`}
                  >
                    {p.tag}
                  </p>
                  <h3 className="font-display text-2xl font-semibold mb-3">{p.title}</h3>
                  <p className="text-sm text-[#4A4940] leading-relaxed mb-6">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] uppercase tracking-wide border border-[#D8D5CC] px-2 py-1 text-[#6B6A63]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Ticket>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SOBRE MIM                                                     */}
        {/* ============================================================ */}
        <section id="sobre" ref={setRef("sobre")} className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <Eyebrow n="03" label="Sobre mim" />
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] items-start">
              <div className="relative aspect-[4/5] border border-[#15130F] bg-[#EAE8E0]">
                <Corners />
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#9A988E]">
                    foto &middot; 4:5
                  </span>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#FF4D1C] px-3 py-2 font-mono text-xs text-white">
                  Lisboa, PT
                </div>
              </div>

              <div>
                <p className="text-lg leading-relaxed text-[#3A3930] mb-6">
                  Sou designer e front-end developer há 7 anos. Comecei desenhando
                  cart&otilde;es de visita para vizinhos e hoje construo produtos
                  digitais inteiros &mdash; da pesquisa ao código que vai pra produção.
                  Gosto de projetos onde o design precisa justificar cada decisão.
                </p>
                <p className="text-lg leading-relaxed text-[#3A3930] mb-10">
                  Quando não estou numa tela, estou desmontando alguma coisa em casa
                  só para entender como foi montada.
                </p>

                <dl className="grid grid-cols-2 gap-6 border-t border-[#D8D5CC] pt-6">
                  {[
                    ["Experiência", "7 anos"],
                    ["Projetos entregues", "38"],
                    ["Base", "Lisboa / remoto"],
                    ["Idiomas", "PT &middot; EN &middot; ES"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-[#9A988E] mb-1">
                        {k}
                      </dt>
                      <dd
                        className="font-display text-lg font-medium"
                        dangerouslySetInnerHTML={{ __html: v }}
                      />
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FERRAMENTAS                                                   */}
        {/* ============================================================ */}
        <section className="px-6 py-24 bg-[#15130F] text-[#F5F5F1]">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-xs tracking-[0.2em] text-[#15130F] bg-[#FF4D1C] px-2 py-1">
                N&deg; 04
              </span>
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#8C8A80]">
                Ferramentas que utilizo
              </span>
              <span className="flex-1 border-t border-dashed border-[#3A3930]" />
            </div>

            <div className="grid grid-cols-2 gap-px bg-[#3A3930] sm:grid-cols-4 border border-[#3A3930]">
              {TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="group flex flex-col items-center justify-center gap-3 bg-[#15130F] py-10 hover:bg-[#1D1B15] transition-colors"
                >
                  <tool.icon className="h-6 w-6 text-[#8C8A80] group-hover:text-[#FF4D1C] transition-colors" />
                  <span className="font-mono text-xs uppercase tracking-wide text-[#B8B6AB]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SERVI&Ccedil;OS                                               */}
        {/* ============================================================ */}
        <section id="servicos" ref={setRef("servicos")} className="px-6 py-24 bg-white border-y border-[#DEDCD3]">
          <div className="mx-auto max-w-5xl">
            <Eyebrow n="05" label="Servi&ccedil;os" />
            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.n}
                  className={`relative flex flex-col border p-7 ${
                    s.featured
                      ? "border-[#FF4D1C] md:-translate-y-3 shadow-[6px_6px_0_0_#FF4D1C]"
                      : "border-[#D8D5CC]"
                  }`}
                >
                  {s.featured && (
                    <span className="absolute -top-3 right-6 bg-[#FF4D1C] px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                      mais pedido
                    </span>
                  )}
                  <span className="font-mono text-xs text-[#9A988E] mb-4">N&deg; {s.n}</span>
                  <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="font-mono text-sm text-[#FF4D1C] mb-4">{s.price}</p>
                  <p className="text-sm text-[#6B6A63] leading-relaxed mb-6">{s.desc}</p>
                  <ul className="mt-auto space-y-2 border-t border-dashed border-[#D8D5CC] pt-5">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-2 text-sm text-[#3A3930]">
                        <span className="h-1 w-1 bg-[#FF4D1C]" />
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
        <section id="blog" ref={setRef("blog")} className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <Eyebrow n="06" label="Blog" />
            <div className="divide-y divide-[#D8D5CC] border-y border-[#D8D5CC]">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.n}
                  href="#"
                  className="group grid gap-2 py-7 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:gap-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                >
                  <span className="font-mono text-xs text-[#9A988E]">{post.date}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold group-hover:text-[#FF4D1C] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#6B6A63] mt-1">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-3 justify-between sm:justify-end">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#9A988E]">
                      {post.read}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#9A988E] transition-transform group-hover:translate-x-1 group-hover:text-[#FF4D1C]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CTA                                                           */}
        {/* ============================================================ */}
        <section className="px-6 py-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden bg-[#FF4D1C] px-8 py-16 text-center md:px-16">
            <Sparkles className="absolute left-8 top-8 h-6 w-6 text-white/40" />
            <Sparkles className="absolute right-10 bottom-10 h-4 w-4 text-white/30" />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/80 mb-4">
              N&deg; 07 &mdash; Vamos conversar
            </p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">
              Tem um projeto em mente? Vamos tirá-lo do papel.
            </h2>
            <a
              href="mailto:ola@brunoaragao.com"
              className="mt-10 inline-flex items-center gap-2 bg-[#15130F] px-7 py-4 font-mono text-sm text-white transition-colors hover:bg-white hover:text-[#15130F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail className="h-4 w-4" />
              ola@brunoaragao.com
            </a>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER                                                        */}
        {/* ============================================================ */}
        <footer className="border-t border-[#DEDCD3] px-6 pt-14 pb-32">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
              <div>
                <p className="font-display text-2xl font-semibold">
                  Bruno Ara&#231;&#227;o<span className="text-[#FF4D1C]">.</span>
                </p>
                <p className="mt-2 max-w-xs text-sm text-[#6B6A63]">
                  Design de interface e front-end, feito sob medida.
                </p>
              </div>

              <div className="flex gap-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#9A988E] mb-3">
                    Navegação
                  </p>
                  <ul className="space-y-2 text-sm">
                    {NAV_ITEMS.map((i) => (
                      <li key={i.id}>
                        <button
                          onClick={() => scrollTo(i.id)}
                          className="text-[#3A3930] hover:text-[#FF4D1C] transition-colors"
                        >
                          {i.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#9A988E] mb-3">
                    Redes
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm text-[#3A3930] hover:text-[#FF4D1C] transition-colors">
                        <FaGithubSquare className="h-4 w-4" /> Github
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm text-[#3A3930] hover:text-[#FF4D1C] transition-colors">
                        <FaLinkedin className="h-4 w-4" /> LinkedIn
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center gap-2 text-sm text-[#3A3930] hover:text-[#FF4D1C] transition-colors">
                        <FaInstagram className="h-4 w-4" /> Instagram
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-dashed border-[#D8D5CC] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] text-[#9A988E]">
                &copy; 2026 Bruno Ara&#231;&#227;o. Todos os direitos reservados.
              </p>
              <p className="font-mono text-[11px] text-[#9A988E]">
                Feito à mão em Lisboa &mdash; sem templates.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* ============================================================ */}
      {/* FLOATING BOTTOM NAV                                            */}
      {/* ============================================================ */}
      <nav className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <div className="flex items-center gap-1 rounded-full border border-[#15130F] bg-[#F5F5F1]/90 p-1.5 shadow-[0_8px_24px_rgba(21,19,15,0.18)] backdrop-blur">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C] ${
                  isActive
                    ? "bg-[#FF4D1C] text-white"
                    : "text-[#15130F] hover:bg-[#15130F] hover:text-white"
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
