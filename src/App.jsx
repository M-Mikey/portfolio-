import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { caseStudies, education, experience, profile, projects, skills, stats } from './data';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? 'reveal-shown' : ''} ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-800 dark:text-blue-400">{children}</h2>
      <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700" />
    </div>
  );
}

function Header({ theme, onToggleTheme }) {
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="font-bold tracking-tight text-slate-900 dark:text-white">
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden gap-6 text-sm lg:flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`transition-colors hover:text-blue-800 dark:hover:text-blue-400 ${
                active === id ? 'font-semibold text-blue-800 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-md bg-blue-800 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Download size={16} /> Resume
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`absolute inset-x-0 top-full border-b border-slate-200 bg-white px-6 py-2 shadow-lg dark:border-slate-800 dark:bg-slate-950 lg:hidden ${
          menuOpen ? '' : 'hidden'
        }`}
      >
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setMenuOpen(false)}
            className={`block rounded-md px-2 py-3 text-base hover:bg-slate-100 dark:hover:bg-slate-800 ${
              active === id ? 'font-semibold text-blue-800 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  const contacts = [
    { icon: MapPin, text: profile.location },
    { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/-/g, '')}` },
    { icon: Linkedin, text: 'LinkedIn', href: profile.linkedin },
    { icon: Github, text: 'GitHub', href: profile.github },
  ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="hero-in mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Open to full-stack roles
        </p>
        <h1 className="hero-in text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white md:text-7xl">
          {profile.name}
        </h1>
        <p className="hero-in mt-4 text-xl font-medium text-blue-800 dark:text-blue-400 md:text-2xl">
          {profile.title} <span className="text-slate-400">|</span> {profile.tagline}
        </p>
        <ul className="hero-in mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
          {contacts.map(({ icon, text, href }) => {
            const Icon = icon;
            return (
              <li key={text} className="flex items-center gap-2">
                <Icon size={16} className="text-blue-800 dark:text-blue-400" />
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="hover:text-blue-800 hover:underline dark:hover:text-blue-400"
                  >
                    {text}
                  </a>
                ) : (
                  text
                )}
              </li>
            );
          })}
        </ul>
        <div className="hero-in mt-10 flex flex-wrap gap-3">
          <a
            href="#case-studies"
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            See my work <ArrowRight size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-800 hover:text-blue-800 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Summary</SectionHeading>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">{profile.summary}</p>
      </Reveal>
      <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <Reveal key={label}>
            <div className="h-full rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <dt className="sr-only">{label}</dt>
              <dd className="text-3xl font-extrabold text-blue-800 dark:text-blue-400">{value}</dd>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{label}</p>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

function FlowDiagram({ steps }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {steps.map((step, i) => (
        <li key={step} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
          <span className="w-full rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-center text-xs font-semibold text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200">
            {step}
          </span>
          {i < steps.length - 1 && (
            <ArrowRight size={16} className="shrink-0 rotate-90 text-slate-400 md:rotate-0" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}

function CaseStudy({ study, open, onToggle }) {
  const panelId = `${study.id}-details`;
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{study.client}</p>
        <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white md:text-2xl">{study.title}</h3>
        <p className="mt-2 text-slate-700 dark:text-slate-300">{study.headline}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {study.results.map(({ value, label }) => (
            <div key={label} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
              <p className="text-lg font-extrabold text-blue-800 dark:text-blue-400 md:text-xl">{value}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:underline dark:text-blue-400"
          >
            {open ? 'Hide case study' : 'Read case study'}
            <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {study.live && (
            <a
              href={study.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:underline dark:text-blue-400"
            >
              <ExternalLink size={16} /> {study.liveLabel}
            </a>
          )}
        </div>
      </div>
      <div id={panelId} hidden={!open} className="border-t border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950 md:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">The problem</h4>
            <p className="mt-2 text-slate-700 dark:text-slate-300">{study.problem}</p>
            <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">My role</h4>
            <p className="mt-2 text-slate-700 dark:text-slate-300">{study.role}</p>
            <p className="mt-2 text-sm font-medium text-blue-800 dark:text-blue-400">{study.stack.join(' · ')}</p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">What I did</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700 marker:text-blue-800 dark:text-slate-300 dark:marker:text-blue-400">
              {study.approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
        <h4 className="mt-8 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Architecture</h4>
        <div className="mt-3">
          <FlowDiagram steps={study.flow} />
        </div>
        {study.github && (
          <a
            href={study.github}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-800 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <Github size={16} /> View the code
          </a>
        )}
      </div>
    </article>
  );
}

function CaseStudies() {
  const [openId, setOpenId] = useState(null);
  return (
    <section id="case-studies" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Case Studies</SectionHeading>
      </Reveal>
      <div className="space-y-6">
        {caseStudies.map((study) => (
          <Reveal key={study.id}>
            <CaseStudy
              study={study}
              open={openId === study.id}
              onToggle={() => setOpenId((id) => (id === study.id ? null : study.id))}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Professional Experience</SectionHeading>
      </Reveal>
      <ol className="space-y-10 border-l-2 border-slate-200 pl-6 dark:border-slate-800">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-800 bg-white dark:border-blue-400 dark:bg-slate-950" />
            <Reveal>
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {job.role} <span className="font-normal text-slate-500">—</span>{' '}
                  <span className="text-blue-800 dark:text-blue-400">{job.company}</span>
                </h3>
                <span className="shrink-0 text-sm font-medium text-slate-500 dark:text-slate-400">{job.period}</span>
              </div>
              {job.context && <p className="mt-1 text-sm italic text-slate-600 dark:text-slate-400">{job.context}</p>}
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700 marker:text-blue-800 dark:text-slate-300 dark:marker:text-blue-400">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Technical Skills</SectionHeading>
        <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-2 p-4 md:grid-cols-[180px_1fr] md:gap-6">
              <dt className="font-semibold text-slate-900 dark:text-white">{group}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded bg-blue-50 px-2.5 py-1 text-sm text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Projects</SectionHeading>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Reveal key={project.title} className={project.featured ? 'md:col-span-2' : ''}>
            <article
              className={`flex h-full flex-col rounded-lg border bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-900 ${
                project.featured ? 'border-blue-800 dark:border-blue-500' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              {project.image && (
                <img
                  {...project.image}
                  loading="lazy"
                  className="mb-5 h-auto w-full rounded-md border border-slate-200 dark:border-slate-700"
                />
              )}
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
                {project.featured && (
                  <span className="rounded-full bg-blue-800 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-blue-600">Featured</span>
                )}
              </div>
              <p className="mt-1 text-sm font-medium text-blue-800 dark:text-blue-400">{project.stack.join(' · ')}</p>
              <p className="mt-3 flex-1 text-slate-700 dark:text-slate-300">{project.description}</p>
              <div className="mt-5 flex gap-4 text-sm font-medium">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-800 dark:text-slate-300 dark:hover:text-blue-400">
                    <Github size={16} /> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-800 dark:text-slate-300 dark:hover:text-blue-400">
                    <ExternalLink size={16} /> Live demo
                  </a>
                )}
                {project.note && <span className="text-slate-600 dark:text-slate-400">{project.note}</span>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Education</SectionHeading>
        <div className="flex flex-col justify-between gap-1 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-baseline">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{education.degree}</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{education.school}</p>
          </div>
          <span className="shrink-0 text-sm font-medium text-slate-500 dark:text-slate-400">{education.year}</span>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20">
      <Reveal>
        <SectionHeading>Contact</SectionHeading>
        <div className="rounded-xl bg-slate-900 p-8 text-white dark:bg-blue-950 md:p-12">
          <h3 className="text-2xl font-bold md:text-3xl">Let’s build something together.</h3>
          <p className="mt-3 max-w-2xl text-slate-300">
            I’m open to full-stack roles working with React.js and ASP.NET Core. The fastest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-slate-900 hover:bg-blue-50">
              <Mail size={16} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-2.5 hover:border-white">
              <Phone size={16} /> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-2.5 hover:border-white">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-2.5 hover:border-white">
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-md focus:bg-blue-800 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <main id="main" tabIndex={-1} className="scroll-mt-16 outline-none mx-auto max-w-5xl space-y-20 px-6 py-20">
        <About />
        <CaseStudies />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
