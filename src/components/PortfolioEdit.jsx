import { useEffect, useRef, useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Newspaper,
  ArrowRight,
  // Github,
  // Linkedin,
  // Instagram,
  Mail,
} from "lucide-react";
import { FaGithubSquare, FaInstagramSquare, FaLinkedin } from "react-icons/fa";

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
  },
  {
    n: "02",
    title: "Desenvolvimento front-end",
    desc: "React, TypeScript e Tailwind, com atenção a performance e acessibilidade.",
  },
  {
    n: "03",
    title: "Design systems",
    desc: "Componentes documentados que crescem junto com o produto.",
  },
  {
    n: "04",
    title: "Prototipagem",
    desc: "Da ideia no guardanapo ao protótipo clicável em poucos dias.",
  },
];

const PROJECTS = [
  {
    n: "01",
    title: "Aurora",
    tag: "Painel financeiro",
    year: "2025",
    desc: "Dashboard de indicadores para uma fintech B2B — o redesenho reduziu o tempo de leitura de relatórios em 40%.",
    stack: "React — TypeScript — Recharts",
  },
  {
    n: "02",
    title: "Rosa dos Ventos",
    tag: "E-commerce artesanal",
    year: "2024",
    desc: "Loja para um coletivo de ceramistas, com catálogo fotográfico pesado e checkout enxuto.",
    stack: "Shopify — Liquid — Alpine.js",
  },
  {
    n: "03",
    title: "Estúdio Verbo",
    tag: "Site institucional",
    year: "2024",
    desc: "Identidade digital para um estúdio de branding — tipografia como elemento principal de navegação.",
    stack: "Webflow — GSAP",
  },
  {
    n: "04",
    title: "Trilha",
    tag: "App de caminhadas",
    year: "2023",
    desc: "App offline-first para trilhas — mapas cacheados e registro de percurso em tempo real.",
    stack: "React Native — MapLibre",
  },
];

const TOOLS = [
  "Figma",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Git",
  "Framer",
  "Notion",
  "VS Code",
];

const SERVICES = [
  {
    n: "01",
    title: "Site institucional",
    price: "1.800€",
    desc: "Site rápido, responsivo e fácil de manter — do briefing ao ar em 3–4 semanas.",
  },
  {
    n: "02",
    title: "Produto digital",
    price: "sob consulta",
    desc: "Design e front-end de SaaS, do fluxo inicial ao design system completo.",
  },
  {
    n: "03",
    title: "Consultoria de UI",
    price: "180€ / sessão",
    desc: "Revisão de interfaces existentes, com relatório objetivo de prioridades.",
  },
];

const BLOG_POSTS = [
  {
    n: "01",
    page: "p. 12",
    title: "O que aprendi refazendo o mesmo componente três vezes",
    date: "12 Ago 2026",
  },
  {
    n: "02",
    page: "p. 21",
    title: "Design systems pequenos também merecem documentação",
    date: "03 Jun 2026",
  },
  {
    n: "03",
    page: "p. 34",
    title: "Tailwind não é o inimigo da criatividade",
    date: "21 Abr 2026",
  },
];

/* ------------------------------------------------------------------ */
/*  SMALL UI PRIMITIVES                                                */
/* ------------------------------------------------------------------ */

function Folio({ n, label }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-14">
      <span className="h-px w-10 bg-[#D8D3C6]" />
      <span className="font-serif italic text-sm text-[#8A8570]">
        N&ordm; {n} &mdash; {label}
      </span>
      <span className="h-px w-10 bg-[#D8D3C6]" />
    </div>
  );
}

function Mark({ children }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span
        className="absolute inset-x-0 bottom-1 -z-10 h-[0.4em] bg-[#FF6A00]/25 sm:bottom-2"
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function PortfolioEditorial() {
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
    <div className="min-h-screen w-full bg-[#FBFAF6] text-[#1C1B18] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400;1,500&family=Inter:wght@400;500;600&display=swap');
        .font-serif { font-family: 'Fraunces', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; }
        .leaders {
          background-image: radial-gradient(circle, #C9C4B4 1px, transparent 1.4px);
          background-position: bottom 6px left 0;
          background-size: 7px 2px;
          background-repeat: repeat-x;
        }
      `}</style>

      <div className="font-body">
        {/* ============================================================ */}
        {/* MASTHEAD                                                      */}
        {/* ============================================================ */}
        <div className="border-b border-[#E7E2D3] px-6 py-3">
          <div className="mx-auto flex max-w-5xl items-center justify-between font-body text-[11px] uppercase tracking-[0.2em] text-[#8A8570]">
            <span>Portf&oacute;lio &mdash; N&ordm; 04</span>
            <span>Edi&ccedil;&atilde;o 2026</span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* HERO                                                          */}
        {/* ============================================================ */}
        <section id="home" ref={setRef("home")} className="border-b border-[#E7E2D3] px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-[#FF6A00] mb-6">
              Design &amp; Front-end
            </p>
            <h1 className="font-serif font-semibold leading-[1.02] text-5xl sm:text-6xl md:text-7xl max-w-3xl">
              Interfaces com <Mark>inten&ccedil;&atilde;o</Mark>, do rascunho ao c&oacute;digo.
            </h1>
            <p className="mt-8 max-w-xl font-serif italic text-xl text-[#4A4740] leading-relaxed">
              &ldquo;Sou Bruno Ara&#231;&#227;o &mdash; passo os dias desenhando e
              construindo produtos digitais que precisam justificar cada decis&atilde;o.&rdquo;
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <button
                onClick={() => scrollTo("servicos")}
                className="inline-flex items-center gap-2 border-b-2 border-[#FF6A00] pb-1 font-body text-sm font-medium uppercase tracking-widest transition-colors hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
              >
                Ver servi&ccedil;os <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollTo("sobre")}
                className="font-body text-sm uppercase tracking-widest text-[#8A8570] transition-colors hover:text-[#1C1B18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
              >
                Sobre mim
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* O QUE FA&Ccedil;O                                             */}
        {/* ============================================================ */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <Folio n="01" label="O que fa&ccedil;o" />
            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {WHAT_I_DO.map((item) => (
                <div key={item.n} className="border-t border-[#E7E2D3] pt-5">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-serif italic text-[#FF6A00]">{item.n}</span>
                    <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#5C594E] leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PROJETOS &mdash; editorial spread                             */}
        {/* ============================================================ */}
        <section className="px-6 py-24 bg-[#F3F0E7] border-y border-[#E7E2D3]">
          <div className="mx-auto max-w-5xl">
            <Folio n="02" label="Projetos selecionados" />
            <div className="space-y-20">
              {PROJECTS.map((p, idx) => (
                <div
                  key={p.n}
                  className="grid gap-8 md:grid-cols-2 md:items-center"
                >
                  <div
                    className={`relative aspect-[4/3] bg-[#E7E2D3] border border-[#D8D3C6] flex items-center justify-center ${
                      idx % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <span className="font-body text-xs uppercase tracking-widest text-[#9A9584]">
                      imagem &middot; 4:3
                    </span>
                    <span className="absolute top-3 left-3 font-serif italic text-sm text-[#8A8570]">
                      Fig. {p.n}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-[0.25em] text-[#FF6A00] mb-3">
                      {p.tag} &middot; {p.year}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
                      {p.title}
                    </h3>
                    <p className="text-[#4A4740] leading-relaxed mb-5 max-w-md">{p.desc}</p>
                    <p className="font-body text-xs uppercase tracking-widest text-[#8A8570]">
                      {p.stack}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SOBRE MIM                                                     */}
        {/* ============================================================ */}
        <section id="sobre" ref={setRef("sobre")} className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <Folio n="03" label="Sobre mim" />
            <div className="grid gap-12 md:grid-cols-[1fr_1px_1fr]">
              <div className="columns-1 gap-8 text-[#3A382F] leading-relaxed sm:columns-2">
                <p className="mb-4">
                  Sou designer e front-end developer h&aacute; 7 anos. Comecei desenhando
                  cart&otilde;es de visita para vizinhos e hoje construo produtos digitais
                  inteiros &mdash; da pesquisa ao c&oacute;digo que vai para produ&ccedil;&atilde;o.
                </p>
                <p>
                  Gosto de projetos onde o design precisa justificar cada decis&atilde;o.
                  Quando n&atilde;o estou numa tela, estou desmontando alguma coisa em casa
                  s&oacute; para entender como foi montada.
                </p>
              </div>

              <div className="hidden md:block bg-[#E7E2D3]" />

              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 content-start">
                {[
                  ["Experi&ecirc;ncia", "7 anos"],
                  ["Projetos", "38 entregues"],
                  ["Base", "Lisboa"],
                  ["Idiomas", "PT / EN / ES"],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-[#E7E2D3] pt-3">
                    <dt
                      className="font-body text-[11px] uppercase tracking-widest text-[#8A8570] mb-1"
                      dangerouslySetInnerHTML={{ __html: k }}
                    />
                    <dd className="font-serif text-lg">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-16 border-y border-[#E7E2D3] py-6 text-center">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-[#8A8570]">
                Ferramentas &mdash; {TOOLS.join(" &middot; ")}
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SERVI&Ccedil;OS &mdash; rate card                             */}
        {/* ============================================================ */}
        <section id="servicos" ref={setRef("servicos")} className="px-6 py-24 bg-[#F3F0E7] border-y border-[#E7E2D3]">
          <div className="mx-auto max-w-3xl">
            <Folio n="04" label="Servi&ccedil;os" />
            <div className="space-y-10">
              {SERVICES.map((s) => (
                <div key={s.n}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif italic text-[#FF6A00]">{s.n}</span>
                      <h3 className="font-serif text-2xl font-semibold">{s.title}</h3>
                    </div>
                    <span className="leaders hidden h-4 flex-1 sm:block" />
                    <span className="font-body text-sm font-medium whitespace-nowrap">
                      {s.price}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-sm text-[#5C594E] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* BLOG &mdash; sum&aacute;rio                                   */}
        {/* ============================================================ */}
        <section id="blog" ref={setRef("blog")} className="px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <Folio n="05" label="Blog &mdash; sum&aacute;rio" />
            <div className="space-y-7">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.n}
                  href="#"
                  className="group flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
                >
                  <span className="font-serif italic text-[#FF6A00]">{post.n}</span>
                  <h3 className="font-serif text-xl group-hover:text-[#FF6A00] transition-colors">
                    {post.title}
                  </h3>
                  <span className="leaders hidden h-4 flex-1 sm:block" />
                  <span className="font-body text-xs uppercase tracking-widest text-[#8A8570] whitespace-nowrap">
                    {post.date} &middot; {post.page}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CTA                                                           */}
        {/* ============================================================ */}
        <section className="px-6 py-28 bg-[#FF6A00] text-center">
          <div className="mx-auto max-w-2xl">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-white/80 mb-6">
              N&ordm; 06 &mdash; Vamos conversar
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white leading-tight">
              Tem um projeto em mente? Vamos tir&aacute;-lo do papel.
            </h2>
            <a
              href="mailto:ola@brunoaracao.com"
              className="mt-10 inline-flex items-center gap-2 border-b-2 border-[#1C1B18] pb-1 font-body text-sm font-medium uppercase tracking-widest text-[#1C1B18] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Mail className="h-4 w-4" /> ola@brunoaracao.com
            </a>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER &mdash; col&oacute;fon                                 */}
        {/* ============================================================ */}
        <footer className="px-6 pt-14 pb-32">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-8 border-t border-[#E7E2D3] pt-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-serif text-xl font-semibold">Bruno Ara&#231;&#227;o</p>
                <p className="mt-1 font-body text-xs uppercase tracking-widest text-[#8A8570]">
                  Design de interface &amp; front-end
                </p>
              </div>
              <div className="flex gap-6">
                <a href="#" aria-label="Github" className="text-[#5C594E] hover:text-[#FF6A00] transition-colors">
                  <FaGithubSquare className="h-4 w-4" />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-[#5C594E] hover:text-[#FF6A00] transition-colors">
                  <FaLinkedin className="h-4 w-4" />
                </a>
                <a href="#" aria-label="Instagram" className="text-[#5C594E] hover:text-[#FF6A00] transition-colors">
                  <FaInstagramSquare className="h-4 w-4" />
                </a>
              </div>
            </div>
            <p className="mt-8 font-body text-[11px] uppercase tracking-widest text-[#8A8570]">
              &copy; 2026 Bruno Ara&#231;&#227;o &mdash; Publicado online, sem tiragem impressa.
            </p>
          </div>
        </footer>
      </div>

      {/* ============================================================ */}
      {/* FLOATING BOTTOM NAV                                            */}
      {/* ============================================================ */}
      <nav className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <div className="flex items-center gap-1 rounded-full border border-[#1C1B18] bg-[#FBFAF6]/90 p-1.5 shadow-[0_8px_24px_rgba(28,27,24,0.16)] backdrop-blur">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 font-body text-xs uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A00] ${
                  isActive
                    ? "bg-[#FF6A00] text-white"
                    : "text-[#1C1B18] hover:bg-[#1C1B18] hover:text-white"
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
