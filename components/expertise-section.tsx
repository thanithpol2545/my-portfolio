"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionFade } from "@/components/section-fade";

const focusAreas = [
  {
    title: "LLM & Agentic RAG",
    description: "Hybrid search, reranking, tool-use agents, and WangchanBERTa guardrails.",
    detail: "67K+ files across a 4 GB data lake",
    href: "#fahmai-story",
  },
  {
    title: "Computer Vision & OCR",
    description: "MediaPipe hand tracking, document OCR with vision models, and real-time YOLOv8 inference.",
    detail: "Real-time webcam and Jetson Nano",
    href: "#hand-assessment-story",
  },
  {
    title: "Data Engineering",
    description: "End-to-end ETL with SQL, PySpark, Delta Lake, and Databricks Lakeflow.",
    detail: "Batch and streaming pipelines",
    href: "#education",
  },
  {
    title: "AIoT & Full Stack",
    description: "Arduino sensing, Web Bluetooth streaming, and real-time Next.js dashboards.",
    detail: "1st Runner Up at WellSense AIoT",
    href: "#moon-walk-story",
  },
];

const tileSizes = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-6",
  "md:col-span-6",
];

export function ExpertiseSection({ skills }: { skills: { title: string; items: string[] }[] }) {
  const [active, setActive] = useState(0);
  const focus = focusAreas[active];
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--secondary)]">
      <SectionFade className="editorial-shell editorial-space">
        <div className="mb-8 grid items-end gap-4 lg:mb-12 lg:grid-cols-[1.15fr_.85fr]">
          <h2 id="skills-heading" className="editorial-heading">Technical expertise.</h2>
          <p className="max-w-md text-base text-zinc-600 lg:justify-self-end lg:text-lg">
            Across AI/LLM, data platforms, full-stack web, edge AIoT, and sustainability.
          </p>
        </div>

        <div className="editorial-expertise-focus">
          <div className="grid content-start gap-1" role="group" aria-label="Technical focus">
            {focusAreas.map((area, index) => (
              <button
                key={area.title}
                type="button"
                aria-pressed={index === active}
                aria-controls="focus-detail"
                className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold text-zinc-600 hover:bg-zinc-100 aria-pressed:bg-[var(--primary)] aria-pressed:text-white sm:text-sm"
                onClick={() => setActive(index)}
              >
                {area.title} <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div id="focus-detail" className="min-w-0 border-t border-[var(--border)] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={focus.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.16 }}>
                <p className="editorial-subheading max-w-[24ch]">{focus.detail}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">{focus.description}</p>
                <a href={focus.href} className="editorial-text-link mt-1">See related work <ArrowUpRight size={14} aria-hidden="true" /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 grid items-start gap-3 md:grid-cols-12">
          {skills.map(({ title, items }, index) => (
            <details key={title} className={`editorial-disclosure group rounded-xl border border-[var(--border)] bg-[var(--card)] ${tileSizes[index]}`} open={index === 0 || index === 1}>
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
                <span>
                  <span role="heading" aria-level={3} className="block text-base font-bold tracking-tight sm:text-xl">{title}</span>
                  <span className="mt-1 block text-xs font-medium text-zinc-600">{items.length} technologies and methods</span>
                </span>
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-180" />
              </summary>
              <ul className="flex flex-wrap gap-1.5 px-4 pb-5 sm:px-6">
                {items.map((item) => <li key={item} className="rounded-md bg-[var(--muted)] px-2.5 py-1 text-xs font-medium text-zinc-700">{item}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </SectionFade>
    </section>
  );
}
