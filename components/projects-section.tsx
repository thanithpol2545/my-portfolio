"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Files, Search, ShieldCheck, Languages, BookOpen, Send, Video, Hand, Activity, Sun, Layers, Scan, Flame, Wind, ChartLine, Satellite, Map, Sprout, type LucideIcon } from "lucide-react";
import { SectionFade } from "@/components/section-fade";

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & LLM" | "AIoT & Hardware" | "Data & Engineering";
  type: string;
  desc: string;
  stack: string[];
  href?: string;
  featured?: "lead" | "support";
  preview?: string;
  contribution?: string;
  proof?: string;
  cover?: { src: string; alt: string };
  attachments?: { src: string; title: string }[];
  references?: { href: string; label: string }[];
  evidence?: { value: string; label: string };
  ranks?: [string, string][];
  story?: { label: string; text: string }[];
}

const categories = ["All", "AI & LLM", "AIoT & Hardware", "Data & Engineering"] as const;
const shortTitles: Readonly<Record<string, string>> = {
  "moon-walk-story": "Moon Walk",
  "fahmai-story": "FahMai",
  "support-ticket-triage-story": "Ticket Triage",
  "super-ai-individual-hackathon-story": "Individual Hackathon",
  "hand-assessment-story": "Hand Assessment",
  "solar-filament-story": "Solar Filament",
  "hotspots-story": "Fire Hotspots",
  "nitrification-story": "Nitrification",
  "nan-flourish-story": "Nan Flourish",
  "siam-hack-story": "Siam Hack 4",
  "geoai-smart-farm-story": "GeoAI",
};

const workflows: Record<string, [LucideIcon, string][]> = {
  "fahmai-story": [[Files, "Files & OCR"], [Search, "Hybrid retrieval"], [ShieldCheck, "Guardrails"]],
  "support-ticket-triage-story": [[Languages, "Thai / English"], [BookOpen, "Evidence"], [Send, "Route & reply"]],
  "hand-assessment-story": [[Video, "Video"], [Hand, "21 landmarks"], [Activity, "Hand symmetry"]],
  "solar-filament-story": [[Sun, "Solar images"], [Layers, "U-Net masks"], [Scan, "Watershed"]],
  "hotspots-story": [[Flame, "VIIRS fires"], [Wind, "Air pollutants"], [ChartLine, "Regression"]],
  "geoai-smart-farm-story": [[Satellite, "NDVI"], [Map, "Land suitability"], [Sprout, "Planting plan"]],
};

function ProjectEvidence({ project }: { project: ProjectItem }) {
  if (project.ranks) return (
    <div className="rank-sheet">
      <h4 className="mb-2 text-sm font-semibold">Kaggle private leaderboard ranks</h4>
      <dl>{project.ranks.map(([name, rank]) => (
        <div key={name} className="flex justify-between gap-3 border-t border-zinc-200 py-2 text-sm">
          <dt>{name}</dt><dd className="font-bold tabular-nums">{rank}</dd>
        </div>
      ))}</dl>
    </div>
  );
  if (!project.cover) {
    const steps = workflows[project.id];
    if (!steps) return null;
    return (
      <ol className="work-flow" aria-label="Project workflow">
        {steps.map(([Icon, step], index) => (
          <li key={step}>
            {index > 0 && <ArrowRight size={16} aria-hidden="true" />}
            <span className="inline-flex items-center gap-2"><Icon size={16} aria-hidden="true" />{step}</span>
          </li>
        ))}
      </ol>
    );
  }
  const isLead = project.featured === "lead";

  return (
    <figure className="editorial-project-media">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={`/${project.cover.src}`}
          alt={project.cover.alt}
          fill
          sizes={isLead ? "(min-width: 1024px) 42vw, (min-width: 700px) 49vw, calc(100vw - 2rem)" : "(min-width: 900px) 42rem, calc(100vw - 2rem)"}
          className={isLead ? "object-cover object-[50%_44%]" : "object-contain"}
        />
      </div>
      {isLead && (
        <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs text-zinc-600">
          Moon Walk team at the WellSense AIoT Hackathon
        </figcaption>
      )}
    </figure>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  const { href, attachments, references, title } = project;
  const isGitHubProfile = href === "https://github.com/thanithpol2545";
  const label = isGitHubProfile ? "GitHub profile" : href?.includes("github.com") ? "View repository" : "View live project";

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      {href && (
        <a href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${title}`} className="editorial-text-link">
          {label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {attachments?.map((asset) => (
        <a key={asset.src} href={`/${asset.src}`} target="_blank" rel="noreferrer" className="editorial-text-link">
          {asset.title} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
      {references?.map(({ href, label }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" className="editorial-text-link">
          {label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function ProjectStack({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium leading-relaxed text-zinc-600" aria-label="Technologies">
      {stack.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  );
}

function ProjectIndex({
  projects,
  current,
  onOpen,
}: {
  projects: ProjectItem[];
  current: string;
  onOpen: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}) {
  return (
    <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {projects.map(({ id, title }) => (
        <li key={id}>
          <a aria-current={current === id ? "location" : undefined} title={title} href={"#" + id} onClick={(event) => onOpen(event, id)} className="flex min-h-11 items-center justify-between gap-3 px-1.5 py-2 text-sm font-medium leading-snug text-zinc-700 hover:bg-[var(--muted)] hover:text-zinc-950 lg:text-xs">
            {shortTitles[id] ?? title} <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

type CaseOrigin = { id: string; url: string; scrollY: number; opener: HTMLElement; entered: boolean };

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const origin = useRef<CaseOrigin | null>(null);
  const matchesFilter = (project: ProjectItem) => active === "All" || project.category === active;
  const filtered = projects.filter(matchesFilter);
  const [current, setCurrent] = useState(projects[0]?.id);
  const library = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = library.current;
    if (!container) return;
    const rows = Array.from(container.querySelectorAll<HTMLElement>("article"));
    let frame = 0;
    function measure() {
      frame = 0;
      const line = window.innerHeight * 0.38;
      const visible = rows.filter(row => row.offsetHeight > 0);
      const reading = visible.find(row => row.getBoundingClientRect().bottom > line) ?? visible.at(-1);
      if (reading) setCurrent(reading.id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [active]);

  function changeCategory(category: typeof active) {
    if (document.querySelector(".editorial-project:target")) {
      window.location.replace("#project-library");
      origin.current = null;
    }
    setActive(category);
    requestAnimationFrame(() => library.current?.scrollIntoView({ block: "start" }));
  }
  const resultSummary = `${filtered.length} of ${projects.length} projects`;

  function rememberCaseOrigin(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.location.hash === "#" + id) return;
    const menu = event.currentTarget.closest("details");
    if (menu) {
      menu.open = false;
      menu.querySelector("summary")?.focus({ preventScroll: true });
    }
    origin.current = { id, url: window.location.href, scrollY: window.scrollY, opener: menu?.querySelector("summary") ?? event.currentTarget, entered: false };
  }

  useEffect(() => {
    function onCaseChange({ oldURL, newURL }: HashChangeEvent) {
      const previous = origin.current;
      if (!previous) return;

      const caseHash = "#" + previous.id;
      previous.entered = oldURL === previous.url && new URL(newURL).hash === caseHash;
      if (newURL === previous.url && new URL(oldURL).hash === caseHash) {
        previous.opener.focus({ preventScroll: true });
        // The native back action may jump to the prior fragment instead of its reading position.
        window.requestAnimationFrame(() => {
          if (window.location.href === previous.url) {
            window.scrollTo({ top: previous.scrollY, behavior: "instant" });
          }
        });
      }
    }

    window.addEventListener("hashchange", onCaseChange);
    return () => window.removeEventListener("hashchange", onCaseChange);
  }, []);

  function returnToProjects(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (origin.current?.id === id && origin.current.entered) {
      event.preventDefault();
      window.history.back();
    }
  }

  return (
    <section id="projects" className="scroll-mt-16 border-b border-[var(--border)]" aria-labelledby="projects-heading">
      <div className="editorial-shell editorial-space editorial-compact-space">
        <SectionFade className="mb-4 grid items-end gap-2 lg:mb-10 lg:grid-cols-[1.08fr_.72fr] lg:gap-3">
          <h2 id="projects-heading" className="editorial-heading">Selected work.</h2>
          <div className="lg:justify-self-end">
            <p className="max-w-sm text-pretty text-base text-zinc-700 lg:text-lg">
              Applied AI, connected devices, and data engineering.
            </p>
            <div className="hidden lg:block">
              <a href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer" className="editorial-text-link">
                All repositories <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </SectionFade>
        <div ref={library} id="project-library" className="editorial-project-grid scroll-mt-20" tabIndex={-1}>
          <aside className="editorial-project-index min-w-0" aria-label="Browse projects">
            <select aria-label="Project category" className="portfolio-filters min-h-11 w-full rounded-md border border-zinc-300 px-2 text-sm font-medium" value={active}
              onChange={event => changeCategory(event.target.value as typeof active)}>
              {categories.map(category => <option key={category} value={category}>{category === "All" ? "All categories" : category}</option>)}
            </select>
            <div role="group" aria-label="Filter projects by category" className="portfolio-filters flex flex-wrap gap-1.5 lg:grid lg:gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active === category}
                  onClick={() => changeCategory(category)}
                  className="min-h-11 cursor-pointer rounded-md border border-zinc-300 px-2.5 text-left text-xs font-semibold text-zinc-700 hover:bg-[var(--muted)] aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white sm:px-3 sm:text-sm"
                >
                  {category}
                </button>
              ))}
            </div>
            <p role="status" className="sr-only text-sm font-semibold leading-8 tabular-nums text-zinc-700 lg:not-sr-only">{resultSummary}</p>
            <nav aria-label="Project index" className="hidden lg:block">
              <ProjectIndex current={current} projects={filtered} onOpen={rememberCaseOrigin} />
            </nav>
            <details className="editorial-disclosure border-b border-[var(--border)]">
              <summary className="group flex min-h-11 cursor-pointer items-center justify-between gap-3 px-1.5 text-sm font-semibold">
                Projects
                <span className="flex items-center gap-2 text-xs font-medium tabular-nums text-zinc-600">
                  {filtered.length}
                  <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <ProjectIndex current={current} projects={filtered} onOpen={rememberCaseOrigin} />
            </details>
          </aside>

          <div className="editorial-project-list min-w-0">
            {projects.map((project) => {
              const evaluation = project.references?.find(({ label }) => label === "Evaluation report");
              return (
                <article
                  key={project.id}
                  id={project.id}
                  aria-labelledby={project.id + "-heading"}
                  data-filtered={!matchesFilter(project)}
                  data-layout={project.featured ?? "row"}

                  tabIndex={-1}
                  className="editorial-project group/project scroll-mt-20"
                >
                  <div className="editorial-project-preview">
                    <div className="editorial-project-copy min-w-0">
                      <p className="case-outside-filter mb-2 text-xs font-medium text-zinc-600">Opened outside your current filter.</p>
                      <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-semibold text-zinc-600 sm:text-sm">
                        <p>{project.type}</p>
                        <span className="hidden items-center gap-1.5 text-zinc-950 group-[:target]/project:inline-flex">
                          <span className="size-1.5 rounded-full bg-zinc-950" aria-hidden="true" />
                          Case study open
                        </span>
                      </div>
                      <h3 id={project.id + "-heading"} className={project.featured ? "editorial-subheading" : "text-xl font-bold leading-tight tracking-tight sm:text-2xl"}>{project.title}</h3>
                      <p className="mt-3 max-w-[63ch] text-sm leading-relaxed text-zinc-700">{project.preview ?? project.desc}</p>
                      {project.contribution && <p className="mt-2 text-sm text-zinc-700"><strong className="text-zinc-950">My contribution</strong> · {project.contribution}</p>}
                      {(project.evidence || project.proof) && (
                        <p className="mt-2 text-sm leading-snug text-zinc-700">
                          {project.evidence ? <><strong className="font-bold text-zinc-950">{project.evidence.value}</strong> · {project.evidence.label}</> : project.proof}
                        </p>
                      )}
                      <div className="project-preview-stack mt-3"><ProjectStack stack={project.stack.slice(0, 4)} /></div>
                      <div className="flex flex-wrap items-center gap-x-4">
                        <a href={"#" + project.id} onClick={(event) => rememberCaseOrigin(event, project.id)} aria-label={"Open case study: " + project.title} className="project-case-open editorial-text-link mt-2 w-fit">
                          Open case study <ArrowRight size={15} aria-hidden="true" />
                        </a>
                        {evaluation && (
                          <a href={evaluation.href} target="_blank" rel="noreferrer" className="project-case-open editorial-text-link mt-2 w-fit">
                            {evaluation.label} <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                    <ProjectEvidence project={project} />
                  </div>

                  <div className="project-case-details" role="region" aria-label={"Case study: " + project.title}>
                    <h4 className="mb-3 text-base font-bold">Implementation and evidence</h4>
                    {project.preview && <p className="mb-4 max-w-[65ch] text-sm leading-relaxed text-zinc-700 sm:text-base">{project.desc}</p>}

                    {project.story && (
                      <dl className="editorial-case-facts mt-5">
                        {project.story.map(({ label, text }) => (
                          <div key={label} className="border-t border-[var(--border)] pt-3">
                            <dt className="text-sm font-bold">{label}</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-zinc-700">{text}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <div className="my-4"><ProjectStack stack={project.stack} /></div>
                    <ProjectLinks project={project} />
                    <a href="#project-library" onClick={(event) => returnToProjects(event, project.id)} className="editorial-text-link mt-3">
                      <ArrowLeft size={15} aria-hidden="true" /> Back to projects
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="border-t border-zinc-200 pt-2 lg:hidden">
          <a href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer" className="editorial-text-link">
            All repositories <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
