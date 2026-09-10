import {
  ArrowDown,
  ArrowUpRight,
  X,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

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
        <ProjectsShowcase />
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
    <section id={id} className={`relative px-6 md:px-20 lg:px-32 ${id === "projects" ? "py-16 md:py-20" : "py-32"}`}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className={id === "projects" ? "mb-5" : "mb-14"}
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            {label}
          </p>
          {title && (
            <h2 className={id === "projects" ? "text-3xl font-semibold tracking-tight sm:text-4xl" : "text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"}>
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
  category: string;
  summary: string;
  details: string[];
  tech: string[];
  source?: string;
  sourceLabel?: string;
  liveUrl?: string;
  image?: string;
  caption?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Malibu",
    category: "Open-source contribution",
    summary: "Making Apple Silicon inference easier to run and trust.",
    details: [
      "Contributed to provider validation and end-to-end acceptance testing for the Macprovider / Malibu ecosystem.",
      "Investigated provider status, model readiness, and recovery flows. The linked issue documents the Malibu.app acceptance work; this is contribution work, not sole authorship of the product.",
    ],
    tech: ["macOS", "MLX", "E2E testing"],
    source: "https://github.com/Augustas11/macprovider/issues/1341",
    sourceLabel: "View contribution",
    image: "/projects/malibu.png",
    caption: "User-provided Malibu.app capture · Reward-status unavailable state",
  },
  {
    title: "Shelfy",
    category: "Product · Shopping",
    summary: "Discover products, compare options, and explore shopping insights.",
    details: [
      "A shopping app with product discovery, search, comparison, and insights screens.",
      "Built with Expo and React Native, with Supabase-backed product queries. The account-screen capture uses the app's built-in sample profile. Product and favourite queries were unavailable during capture; the project is not publicly hosted.",
    ],
    tech: ["React Native", "Expo", "Supabase"],
    image: "/projects/shelfy.jpg",
    caption: "Local account screen · Built-in sample profile · Product data unavailable",
  },
  {
    title: "RoomieSBS",
    category: "Full-stack · Student housing",
    summary: "Find your people. Find a place. Built for SBS students.",
    details: [
      "RoomieSBS, live as UniMates, helps students discover roommates and rooms, create profiles, and upload listings.",
      "A React frontend connects to an Express API and Supabase for authentication, listing data, and image uploads.",
    ],
    tech: ["React", "Express", "Supabase"],
    source: "https://github.com/erikHtoo/roomieSBS",
    liveUrl: "https://unimates.sbs/",
    image: "/projects/unimates.jpg",
    caption: "Live UniMates website · Roommate discovery",
  },
];

const OTHER_PROJECTS = [
  { title: "Argus", category: "Local-first activity journal", source: "https://github.com/erikHtoo/Argus" },
  { title: "BraveStep", category: "Reddit → PostgreSQL pipeline", source: "https://github.com/erikHtoo/BraveStep_Reddit" },
  { title: "RoundNote", category: "VALORANT review journal", source: "https://github.com/erikHtoo/roundnotes" },
];

function ProjectDetails({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-border bg-background p-5 shadow-2xl sm:p-8">
          <div className="mb-5 pr-10">
            <p className="mb-2 text-xs uppercase tracking-wider text-primary">{project.category}</p>
            <Dialog.Title className="text-3xl font-semibold tracking-tight">{project.title}</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</Dialog.Description>
          </div>
          <figure className="mb-6">
            <img src={project.image} alt={project.caption} className="max-h-[45dvh] w-full rounded-lg bg-secondary/30 object-contain" />
            <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">{project.caption}</figcaption>
          </figure>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            {project.details.map(detail => <p key={detail}>{detail}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">Visit website <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>}
            {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><Github className="h-4 w-4" aria-hidden="true" />{project.sourceLabel ?? "View source"}</a>}
            {!project.source && <span className="text-muted-foreground">Local project · Source not published</span>}
          </div>
          <Dialog.Close aria-label="Close project details" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-secondary focus-visible:outline-2 focus-visible:outline-primary"><X className="h-5 w-5" aria-hidden="true" /></Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ProjectsShowcase() {
  return (
    <div>
      <p className="mb-7 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Three projects I care about. Real interfaces, and the work behind them.
      </p>
      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <article key={project.title} className="group min-w-0">
            <ProjectDetails project={project}>
              <button type="button" aria-label={`Explore ${project.title}`} className="grid w-full cursor-pointer grid-cols-[104px_minmax(0,1fr)] items-start gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:block">
                <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg border border-border bg-[#17232b] p-2 transition-colors group-hover:border-primary/40 sm:aspect-[4/3] sm:p-4">
                  <img src={project.image} alt={project.caption} loading="lazy" decoding="async" className="h-full w-full object-contain drop-shadow-lg transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" />
                  <span className="absolute bottom-2 right-2 rounded-full bg-background/85 p-2 text-foreground" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div>
                <div className="flex items-baseline justify-between gap-3 sm:mt-4">
                  <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-primary">{project.title}</h3>
                  <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span>
                </div>
                <p className="mt-1 text-[11px] text-primary">{project.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                </div>
              </button>
            </ProjectDetails>
            <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground/80">{project.tech.join(" / ")}</p>
          </article>
        ))}
      </div>
      <details className="mt-8 border-t border-border pt-4">
        <summary className="w-fit cursor-pointer py-2 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">More work <span className="ml-2 font-mono text-[10px]">03</span></summary>
        <div className="mt-3 grid gap-x-6 sm:grid-cols-3">
          {OTHER_PROJECTS.map(project => (
            <a key={project.title} href={project.source} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 border-t border-border py-4 hover:text-primary">
              <span><span className="block text-sm">{project.title}</span><span className="mt-1 block text-xs text-muted-foreground">{project.category}</span></span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </details>
    </div>
  );
}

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
