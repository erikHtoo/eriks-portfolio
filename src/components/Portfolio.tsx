import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";

// Open resume PDF in a new tab
function downloadResumePdf() {
  if (typeof window === "undefined") return;
  window.open("/ThawZinHtoo_Resume.pdf", "_blank", "noopener,noreferrer");
}

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "timeline", label: "timeline" },
  { id: "contact", label: "contact" },
];

export function Portfolio() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["hero", ...SECTIONS.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Floating Vertical Nav - Desktop */}
      <nav className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <ul className="flex flex-col items-start">
          {SECTIONS.map((s, i) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} className="flex flex-col items-start">
                <button
                  onClick={() => scrollTo(s.id)}
                  className={`group flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-light uppercase tracking-[0.22em] transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isActive
                        ? "scale-125 bg-primary shadow-[0_0_8px_var(--color-primary)]"
                        : "bg-muted-foreground/40 group-hover:bg-foreground"
                    }`}
                  />
                  {s.label}
                </button>
                {i < SECTIONS.length - 1 && (
                  <span className="ml-[14px] h-5 w-px bg-border" aria-hidden />
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Nav */}
      <div className="fixed right-4 top-4 z-50 md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="glass flex h-11 w-11 items-center justify-center rounded-full"
          aria-label="Menu"
        >
          <div className="flex flex-col gap-1">
            <span
              className={`h-px w-5 bg-foreground transition-transform ${
                menuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-5 bg-foreground transition-transform ${
                menuOpen ? "-translate-y-0.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass absolute right-0 top-14 w-44 rounded-2xl p-4"
          >
            <ul className="flex flex-col gap-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-left text-sm font-light tracking-wider transition-colors ${
                      active === s.id ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      {/* Hero */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center px-6"
      >
        <div className="absolute inset-0 grid-bg" />
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 text-center"
        >
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
            >
              Hi, I'm <span className="text-gradient">Erik.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 text-base font-light tracking-wide text-muted-foreground sm:text-lg"
            >
              Computer Science Student · Self-Proclaimed Developer
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="https://github.com/erikHtoo"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://www.instagram.com/toxinhtu_"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://www.linkedin.com/in/thawz/"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={() => downloadResumePdf()}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
              aria-label="Download resume PDF"
            >
              Resume
              <ExternalLink className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>

        <motion.button
          onClick={() => scrollTo("about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground"
          aria-label="Scroll"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
              scroll
            </span>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.button>
      </section>

      {/* About */}
      <Section id="about" label="01 - About" title="">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              I'm <span className="text-foreground">Thaw Zin Htoo</span> - most
              people call me Erik. I'm a Computer Science student based in Ho
              Chi Minh City. I love cats, games, anime, youtube videos and my
              biggest inspiration is Michael Reeves.
            </p>
            <p>
              I build full-stack products, local AI tools, and data pipelines.
              I've led a national competition team, contributed to open-source,
              shipped software for real users, and presented research at an
              international conference. I like taking uncertain ideas all the
              way to working systems.
            </p>
          </div>
          <div className="md:col-span-2 space-y-6">
            <InfoBlock label="Education">
              <p className="text-foreground">Saigon Business School</p>
              <p className="text-xs text-muted-foreground">
                B.S. Computer Science · current
              </p>
              <p className="mt-3 text-foreground">BIY College</p>
              <p className="text-xs text-muted-foreground">
                OTHM Diploma in IT
              </p>
            </InfoBlock>
            <InfoBlock label="Interests">
              <p>AI · Full-Stack · Automation · Design</p>
            </InfoBlock>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" label="02 - Projects" title="Selected work.">
        <ProjectsCarousel />
      </Section>

      {/* timeline */}
      <Section id="timeline" label="03 - timeline" title="some highlights.">
        <Timeline />
      </Section>

      {/* Contact */}
      <Section id="contact" label="04 - Contact" title="Let's talk.">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg font-light leading-relaxed text-muted-foreground">
              Open to internships, collaborations, and random conversations.
              Feel Free to reach out!
            </p>
            <div className="space-y-3">
              <ContactLink
                icon={<Mail className="h-4 w-4" />}
                label="thawzinhtoo121@gmail.com"
                href="mailto:thawzinhtoo121@gmail.com"
              />
                <ContactLink
                  icon={<Instagram className="h-4 w-4" />}
                  label="toxinhtu_"
                  href="https://www.instagram.com/toxinhtu_"
                />
              <ContactLink
                icon={<Linkedin className="h-4 w-4" />}
                label="thawz"
                href="https://www.linkedin.com/in/thawz/"
              />
              <ContactLink
                icon={<Github className="h-4 w-4" />}
                label="erikHtoo"
                href="https://github.com/erikHtoo"
              />
              <ContactLink
                icon={<MapPin className="h-4 w-4" />}
                label="Ho Chi Minh City, Vietnam"
              />
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <footer className="border-t border-border py-10 text-center">
        <p className="font-mono text-xs tracking-widest text-muted-foreground">
          © 2026 · ERIK · Please hire me
        </p>
      </footer>
    </div>
  );
}

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative px-6 py-32 md:px-20 lg:px-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            {label}
          </p>
          {title && (
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {title}
            </h2>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function InfoBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
        {label}
      </p>
      <div className="text-sm text-muted-foreground">{children}</div>
    </div>
  );
}

type Project = {
  title: string;
  tag: string;
  year: string;
  short: string;
  details: string[];
  tech: string[];
  link?: string;
  liveUrl?: string;
  image?: string;
  mark: string;
  accent: string;
  status: string;
};

const PROJECTS: Project[] = [
  {
    title: "UniMates",
    tag: "Full-Stack",
    year: "2024",
    short: "A two-sided housing and roommate discovery platform for international students.",
    details: [
      "Built and deployed authentication, profiles, listings, search, and image storage.",
      "Designed privacy-aware discovery for students looking for compatible roommates.",
      "Took the product from an SBS student problem to a live full-stack platform.",
    ],
    tech: ["TypeScript", "React", "Node.js", "Supabase"],
    liveUrl: "https://unimates.sbs/",
    mark: "UM",
    accent: "from-fuchsia-500/30 via-pink-400/10 to-transparent",
    status: "Live product",
  },
  {
    title: "Shelfy",
    tag: "AI · E-Commerce",
    year: "2024",
    short:
      "AI-powered e-commerce platform. Vietnam National 2nd Place - DataStorm.",
    details: [
      "Led a team of 5 from ideation to full product.",
      "Aggregated reviews across platforms to generate unbiased product summaries.",
      "Integrated data analysis tools for inventory planning and pricing.",
      "Earned 2nd place nationally at the DataStorm Competition Vietnam.",
    ],
    tech: ["Next.js", "Python", "LLMs", "PostgreSQL"],
    mark: "SH",
    accent: "from-blue-500/30 via-cyan-400/10 to-transparent",
    status: "National finalist",
  },
  {
    title: "RoundNote",
    tag: "Product · AI",
    year: "2026",
    short: "A game-sense journal that turns repeated VALORANT mistakes into focused practice priorities.",
    details: [
      "Built round-by-round reviews around map, agent, and player-written mistakes.",
      "Groups recurring notes into themes such as teamwork, utility use, and positioning.",
      "Added Google sign-in, private user-scoped data, and protected API operations.",
    ],
    tech: ["Next.js", "Cloudflare D1", "Supabase Auth", "TypeScript"],
    liveUrl: "https://roundnote-game-sense.neat-dell-5284.chatgpt.site",
    mark: "RN",
    accent: "from-red-500/30 via-orange-400/10 to-transparent",
    status: "Live product",
  },
  {
    title: "BraveStep Reddit Pipeline",
    tag: "Data Engineering",
    year: "2026",
    short: "A scheduled, post-only Reddit collection pipeline backed by managed PostgreSQL.",
    details: [
      "Integrated Neon PostgreSQL upserts and durable scrape-run tracking.",
      "Hardened optional data parsing, UUID handling, and Windows execution.",
      "Configured scheduled GitHub Actions runs with secrets kept outside the repository.",
    ],
    tech: ["Python", "PostgreSQL", "Neon", "GitHub Actions"],
    link: "https://github.com/erikHtoo/BraveStep_Reddit",
    mark: "BR",
    accent: "from-orange-500/30 via-amber-400/10 to-transparent",
    status: "Open source",
  },
  {
    title: "Daily Career Agent",
    tag: "Local AI · Automation",
    year: "2026",
    short: "A local-first desktop agent for managing projects and visually improving their interfaces.",
    details: [
      "Built a project picker and a manual Improve/Stop workflow with live activity logs.",
      "Uses a local vision model to critique screenshots alongside the source code.",
      "Creates timestamped backups, applies fixes, and captures an after-state for verification.",
    ],
    tech: ["Python", "Ollama", "Qwen3-VL", "Chrome"],
    mark: "CA",
    accent: "from-emerald-500/30 via-teal-400/10 to-transparent",
    status: "Local application",
  },
  {
    title: "MacProvider",
    tag: "Open Source · Infrastructure",
    year: "2026",
    short: "Open-source work on macOS inference-provider automation and monthly MLX model snapshots.",
    details: [
      "Mapped and extended an oMLX snapshot pipeline for reproducible model metadata.",
      "Worked across provider-node validation, Apple-silicon compatibility, and benchmarking.",
      "Contributed to infrastructure designed for repeatable macOS ML inference testing.",
    ],
    tech: ["Python", "macOS", "MLX", "AWS EC2 Mac"],
    link: "https://github.com/erikHtoo/macprovider",
    mark: "MP",
    accent: "from-violet-500/30 via-purple-400/10 to-transparent",
    status: "Open source",
  },
];

function ProjectsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(PROJECTS.length - 1);

  const scrollToIndex = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, i));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
    setIndex(clamped);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const recalc = () => {
      let m = PROJECTS.length - 1;
      Array.from(el.children).forEach((c, i) => {
        const ch = c as HTMLElement;
        if (
          ch.offsetLeft + ch.offsetWidth <=
          el.scrollLeft + el.clientWidth + 4
        )
          m = Math.min(m, i);
      });
      // compute the last index that is still scroll-reachable as leftmost
      const maxScroll = el.scrollWidth - el.clientWidth;
      let last = 0;
      Array.from(el.children).forEach((c, i) => {
        const ch = c as HTMLElement;
        if (ch.offsetLeft - 24 <= maxScroll + 4) last = i;
      });
      setMaxIndex(last);
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const left = el.scrollLeft;
        let closest = 0;
        let min = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const ch = c as HTMLElement;
          const d = Math.abs(ch.offsetLeft - 24 - left);
          if (d < min) {
            min = d;
            closest = i;
          }
        });
        setIndex((prev) => (prev === closest ? prev : closest));
        ticking = false;
      });
    };

    // Drag to scroll
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent) => {
      isDown = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = (e: PointerEvent) => {
      isDown = false;
      el.releasePointerCapture(e.pointerId);
      el.style.cursor = "";
    };

    recalc();
    el.addEventListener("scroll", onScroll, { passive: true });

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", recalc);
    return () => {
      el.removeEventListener("scroll", onScroll);

      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", recalc);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-6 cursor-grab select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      {/* Side arrows (desktop) */}
      <button
        onClick={() => scrollToIndex(index - 2)}
        disabled={index === 0}
        aria-label="Previous projects"
        className="absolute -left-4 top-1/2 hidden -translate-y-1/2 items-center justify-center md:flex h-12 w-12 rounded-full glass border border-border transition-opacity disabled:opacity-20 hover:border-primary/50"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => scrollToIndex(index + 2)}
        disabled={index >= maxIndex}
        aria-label="Next projects"
        className="absolute -right-4 top-1/2 hidden -translate-y-1/2 items-center justify-center md:flex h-12 w-12 rounded-full glass border border-border transition-opacity disabled:opacity-20 hover:border-primary/50"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {PROJECTS.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-8 bg-primary"
                : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const ProjectCard = memo(function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cardClass =
    "group relative flex w-[78vw] max-w-[440px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card/40 transition-all duration-500 hover:border-primary/40 sm:w-[60vw] md:w-[44vw] lg:w-[34vw]";

  const inner = (
    <>
      <div className={`relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-gradient-to-br ${project.accent} from-muted/40 to-background`}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            width="1600"
            height="900"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            draggable={false}
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.accent}`}>
            <div className="absolute inset-5 rounded-xl border border-white/10" />
            <div className="relative flex flex-col items-center gap-3">
              <span className="text-5xl font-black tracking-[-0.08em] text-white/90 md:text-6xl">{project.mark}</span>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                {project.status}
              </p>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
      </div>

      <div className="flex h-full flex-col gap-4 p-5 md:p-6">
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>{String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
          <span>{project.year}</span>
        </div>
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-primary">{project.tag}</p>
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{project.title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.short}
        </p>
        <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground/85">
          {project.details.map((detail) => <li key={detail} className="flex gap-2"><span className="text-primary">+</span><span>{detail}</span></li>)}
        </ul>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((item) => <span key={item} className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{item}</span>)}
        </div>
        <div className="mt-auto flex justify-end pt-2">
          <a
            href={project.liveUrl ?? project.link ?? "#"}
            target={project.liveUrl || project.link ? "_blank" : undefined}
            rel="noreferrer"
            aria-disabled={!project.liveUrl && !project.link}
            onClick={(e) => {
              if (!project.liveUrl && !project.link) e.preventDefault();
            }}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider transition-all ${
              project.liveUrl || project.link
                ? "bg-primary text-primary-foreground hover:glow-primary"
                : "cursor-not-allowed border border-border text-muted-foreground/60"
            }`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {project.liveUrl ? "View live" : project.link ? "View code" : "Private build"}
          </a>
        </div>
      </div>
    </>
  );

  if (prefersReduced) {
    return <article className={cardClass}>{inner}</article>;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cardClass}
    >
      {inner}
    </motion.article>
  );
});

const TIMELINE = [
  {
    year: "2026",
    title: "Research Presentation - Synergia International Conference",
    place: "Saint Louis College, Philippines",
    text: 'Authored "How Engagement Patterns on Short-Form Video Evolve Over Time to Produce Social Media Trends." Selected for international presentation.',
  },
  {
    year: "2026",
    title: "Vietnam DataStorm Competition - 2nd Place",
    place: "Ho Chi Minh City",
    text: "Led a team of 5 to build Shelfy, an AI-powered e-commerce platform, through every round of the competition.",
  },
  {
    year: "2025",
    title: "Best Insight Award - SBS Datathon",
    place: "Saigon Business School",
    text: "Analyzed transactional datasets from Vietnam's MoMo e-wallet platform and received the Best Insight Award.",
  },
  {
    year: "2025",
    title: "International Student",
    place: "Vietnam",
    text: "Went abroad to Vietnam to study Computer Science at SBS and gained a bunch of new perspectives and timelines.",
  },
  {
    year: "2022–2023",
    title: "Game Developer - Burmese Pixels Studio",
    place: "Remote",
    text: "Joined a small game studio and also collaborated with many other creators to develop roblox games for local youth.",
  },
  {
    year: "2018–2019",
    title: "Co-founder - CAE Computer Club",
    place: "Naypyidaw, Myanmar",
    text: "Co-founded the high school's first programming + Arduino club and fell in love with programming",
  },
];

function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-3 top-0 h-full w-px bg-border md:left-1/2" />
      <div className="space-y-12">
        {[...TIMELINE].reverse().map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="relative flex flex-col gap-4 pl-10 md:pl-0 md:grid md:grid-cols-2 md:items-start md:gap-12"
          >
            <div className="absolute left-3 top-7.5 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--color-primary)] md:left-1/2" />
            <div
              className={`${
                i % 2 === 0
                  ? "md:text-right md:pr-12 md:order-1"
                  : "md:pl-12 md:order-2"
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                {item.year}
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.place}</p>
            </div>
            <div
              className={`${
                i % 2 === 0
                  ? "md:pl-12 md:order-2"
                  : "md:text-right md:pr-12 md:order-1"
              }`}
            >
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ContactLink({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
}) {
  const Comp: React.ElementType = href ? "a" : "div";
  return (
    <Comp
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all group-hover:border-primary group-hover:text-primary">
        {icon}
      </span>
      <span className="font-light tracking-wide">{label}</span>
    </Comp>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const body = encodeURIComponent(
          `From: ${data.get("name")} <${data.get("email")}>\n\n${data.get("message")}`,
        );
        window.location.href = `mailto:thawzinhtoo121@gmail.com?subject=Portfolio%20Contact&body=${body}`;
        setSent(true);
      }}
      className="glass space-y-4 rounded-2xl p-6"
    >
      <Field name="name" label="Name" />
      <Field name="email" label="Email" type="email" />
      <Field name="message" label="Message" textarea />
      <button
        type="submit"
        className="group relative w-full overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-all hover:glow-primary"
      >
        <span className="relative">
          {sent ? "Opening email…" : "Send message"}
        </span>
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "peer w-full border-0 border-b border-border bg-transparent pb-2 pt-5 text-sm text-foreground placeholder-transparent outline-none transition-colors focus:border-primary";
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          required
          rows={3}
          placeholder={label}
          className={cls + " resize-none"}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required
          placeholder={label}
          className={cls}
        />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-0 top-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-[10px] peer-focus:tracking-[0.25em] peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  );
}
