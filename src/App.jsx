import { useEffect, useState } from 'react';
import { Download, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { education, experience, profile, projects, skills, stats } from './data';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function SectionHeading({ children }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-800">{children}</h2>
      <div className="h-px flex-1 bg-slate-300" />
    </div>
  );
}

function Header() {
  const [active, setActive] = useState('about');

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
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="font-bold tracking-tight text-slate-900">
          {profile.name}
        </a>
        <nav className="hidden gap-6 text-sm md:flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`transition-colors hover:text-blue-800 ${active === id ? 'font-semibold text-blue-800' : 'text-slate-600'}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-2 rounded-md bg-blue-800 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-900"
        >
          <Download size={16} /> Resume
        </a>
      </div>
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
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h1 className="text-5xl font-extrabold uppercase tracking-tight text-slate-900 md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-blue-800 md:text-2xl">
          {profile.title} <span className="text-slate-400">|</span> {profile.tagline}
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
          {contacts.map(({ icon, text, href }) => {
            const Icon = icon;
            return (
            <li key={text} className="flex items-center gap-2">
              <Icon size={16} className="text-blue-800" />
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="hover:text-blue-800 hover:underline"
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
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#experience"
            className="rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            View experience
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-800 hover:text-blue-800"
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
      <SectionHeading>Summary</SectionHeading>
      <p className="max-w-3xl text-lg leading-relaxed text-slate-700">{profile.summary}</p>
      <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-white p-5">
            <dt className="sr-only">{label}</dt>
            <dd className="text-3xl font-extrabold text-blue-800">{value}</dd>
            <p className="mt-1 text-sm text-slate-600">{label}</p>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionHeading>Professional Experience</SectionHeading>
      <ol className="space-y-10 border-l-2 border-slate-200 pl-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-800 bg-white" />
            <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
              <h3 className="text-lg font-bold text-slate-900">
                {job.role} <span className="font-normal text-slate-500">—</span>{' '}
                <span className="text-blue-800">{job.company}</span>
              </h3>
              <span className="shrink-0 text-sm font-medium text-slate-500">{job.period}</span>
            </div>
            {job.context && <p className="mt-1 text-sm italic text-slate-600">{job.context}</p>}
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700 marker:text-blue-800">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <SectionHeading>Technical Skills</SectionHeading>
      <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-2 p-4 md:grid-cols-[180px_1fr] md:gap-6">
            <dt className="font-semibold text-slate-900">{group}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded bg-blue-50 px-2.5 py-1 text-sm text-blue-900">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <SectionHeading>Projects</SectionHeading>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className={`flex flex-col rounded-lg border bg-white p-6 transition-shadow hover:shadow-md ${
              project.featured ? 'border-blue-800 md:col-span-2' : 'border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
              {project.featured && (
                <span className="rounded-full bg-blue-800 px-2.5 py-0.5 text-xs font-medium text-white">Featured</span>
              )}
            </div>
            <p className="mt-1 text-sm font-medium text-blue-800">{project.stack.join(' · ')}</p>
            <p className="mt-3 flex-1 text-slate-700">{project.description}</p>
            <div className="mt-5 flex gap-4 text-sm font-medium">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-800">
                  <Github size={16} /> Code
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-800">
                  <ExternalLink size={16} /> Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="scroll-mt-20">
      <SectionHeading>Education</SectionHeading>
      <div className="flex flex-col justify-between gap-1 rounded-lg border border-slate-200 bg-white p-6 md:flex-row md:items-baseline">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{education.degree}</h3>
          <p className="mt-1 text-slate-600">{education.school}</p>
        </div>
        <span className="shrink-0 text-sm font-medium text-slate-500">{education.year}</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20">
      <SectionHeading>Contact</SectionHeading>
      <div className="rounded-lg bg-slate-900 p-8 text-white md:p-12">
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
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      <Header />
      <Hero />
      <main className="mx-auto max-w-5xl space-y-20 px-6 py-20">
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
