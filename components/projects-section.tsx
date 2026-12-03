"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SectionFade } from "@/components/section-fade";

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & LLM" | "AIoT & Hardware" | "Data & Engineering";
  type: string;
  desc: string;
  stack: string[];
  href: string;
  featured?: boolean;
  cover?: { src: string; alt: string };
  attachments?: { src: string; title: string }[];
  references?: { href: string; label: string }[];
  evidence?: { value: string; label: string };
  story?: { label: string; text: string }[];
}

const categories = ["All", "AI & LLM", "AIoT & Hardware", "Data & Engineering"] as const;

function ProjectEvidence({ project }: { project: ProjectItem }) {
  if (project.cover) {
    return (
      <figure className="editorial-project-media">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={`/${project.cover.src}`}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1280px) 960px, (min-width: 1024px) 72vw, calc(100vw - 2rem)"
            className={project.featured ? "object-cover object-[50%_44%]" : "object-contain"}
          />
        </div>
        {project.featured && (
          <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs text-zinc-600">
            Moon Walk team at the WellSense AIoT Hackathon
          </figcaption>
        )}
      </figure>
    );
  }

  if (project.evidence) {
    return (
      <div className="editorial-project-evidence">
        <strong>{project.evidence.value}</strong>
        <p>{project.evidence.label}</p>
      </div>
    );
  }

  return null;
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  const isGitHubProfile = project.href === "https://github.com/thanithpol2545";
  const label = isGitHubProfile ? "GitHub profile" : project.href.includes("github.com") ? "View repository" : "View live project";

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${label}: ${project.title}`} className="editorial-text-link">
        {label} <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      {project.attachments?.map((asset) => (
        <a key={asset.src} href={`/${asset.src}`} target="_blank" rel="noreferrer" className="editorial-text-link">
          {asset.title} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
      {project.references?.map(({ href, label }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" className="editorial-text-link">
          {label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [viewing, setViewing] = useState(projects[0]?.id);
  const pendingAnchor = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();
  const filtered = active === "All" ? projects : projects.filter((project) => project.category === active);
  const current = filtered.some((project) => project.id === viewing) ? viewing : filtered[0]?.id;

  function filterProjects(category: (typeof categories)[number]) {
    const linked = projects.find(({ id }) => window.location.hash === `#${id}`);
    if (linked && category !== "All" && linked.category !== category) {
      window.history.replaceState(window.history.state, "", "#projects");
    }
    setActive(category);
  }

  useEffect(() => {
    function restoreLinkedProject() {
      const hash = window.location.hash.slice(1);
      const linked = projects.find(({ id }) => id === hash);
      if (!linked || active === "All" || linked.category === active) return;
      pendingAnchor.current = hash;
      setActive("All");
    }

    window.addEventListener("hashchange", restoreLinkedProject);
    return () => window.removeEventListener("hashchange", restoreLinkedProject);
  }, [active, projects]);

  useEffect(() => {
    if (active === "All" && pendingAnchor.current) {
      document.getElementById(pendingAnchor.current)?.scrollIntoView({ block: "start" });
      pendingAnchor.current = null;
    }

    function updateIndex() {
      const readingLine = window.innerHeight * 0.42;
      const articles = document.querySelectorAll<HTMLElement>("#projects [data-project-story]");
      const currentArticle = Array.from(articles).findLast((article) => article.getBoundingClientRect().top <= readingLine);
      setViewing(currentArticle?.id ?? articles[0]?.id);
    }

    let frame = 0;
    function scheduleIndex() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateIndex();
      });
    }

    scheduleIndex();
    window.addEventListener("scroll", scheduleIndex, { passive: true });
    window.addEventListener("resize", scheduleIndex);
    return () => {
      window.removeEventListener("scroll", scheduleIndex);
      window.removeEventListener("resize", scheduleIndex);
      window.cancelAnimationFrame(frame);
    };
  }, [active]);

  return (
    <section id="projects" className="scroll-mt-16 border-b border-[var(--border)]" aria-labelledby="projects-heading">
      <div className="editorial-shell editorial-space">
        <SectionFade className="mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-[1.2fr_.8fr]">
          <h2 id="projects-heading" className="editorial-heading">Selected work.</h2>
          <div className="lg:justify-self-end">
            <p className="max-w-sm text-pretty text-base text-zinc-600 lg:text-lg">
              What I&apos;ve built across applied AI, connected devices, and data engineering.
            </p>
            <a href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer" className="editorial-text-link mt-1">
              All repositories <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </SectionFade>
        <div className="editorial-project-grid">
          <aside className="editorial-project-index">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 lg:grid">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active === category}
                  onClick={() => filterProjects(category)}
                  className="min-h-10 cursor-pointer rounded-md border border-[var(--border)] px-3 text-left text-xs font-semibold text-zinc-700 hover:bg-[var(--muted)] aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white sm:text-sm"
                >
                  {category}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="sr-only">{filtered.length} projects</p>
            <nav aria-label="Project index" className="mt-7 hidden lg:block">
              <ul className="border-t border-[var(--border)]">
                {filtered.map((project) => (
                  <li key={project.id}>
                    <a
                      href={`#${project.id}`}
                      aria-current={current === project.id ? "location" : undefined}
                      className="flex min-h-11 items-center justify-between gap-2 border-b border-[var(--border)] py-2 text-xs font-medium leading-snug text-zinc-600 hover:text-zinc-950 aria-[current=location]:font-bold aria-[current=location]:text-zinc-950"
                    >
                      {project.title} {current === project.id && <ArrowDownRight size={14} className="shrink-0" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="relative min-w-0">
            <AnimatePresence initial={false}>
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  id={project.id}
                  data-project-story
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.26 }}
                  className="scroll-mt-21 border-t border-[var(--border)] pb-11 pt-6 last:pb-0 sm:pb-15 sm:pt-8"
                >
                  <SectionFade>
                    <header className="mb-5">
                      <p className="mb-2 text-xs font-semibold text-zinc-600 sm:text-sm">{project.type}</p>
                      <h3 className="editorial-subheading max-w-3xl">{project.title}</h3>
                    </header>
                    <div className={`editorial-case-layout ${project.cover ? "editorial-case-visual" : "editorial-case-text"}`}>
                      <ProjectEvidence project={project} />
                      <div className="min-w-0">
                        <p className="max-w-[61ch] text-sm leading-relaxed text-zinc-700 sm:text-base">{project.desc}</p>
                        {project.story && (
                          <dl className="editorial-case-facts mt-6">
                            {project.story.map(({ label, text }) => (
                              <div key={label} className="border-t border-[var(--border)] pt-3">
                                <dt className="text-sm font-bold">{label}</dt>
                                <dd className="mt-1 text-sm leading-relaxed text-zinc-600">{text}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        <ul className="mb-2 mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                          {project.stack.map((tool) => (
                            <li key={tool} className="rounded-md bg-[var(--muted)] px-2.5 py-1 text-xs font-medium text-zinc-700">{tool}</li>
                          ))}
                        </ul>
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </SectionFade>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
