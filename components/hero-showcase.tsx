"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { InstrumentField } from "./instrument-field";

const moonWalkDiagram = "/moonwalk-project-2.jpg";
const topics = "Machine learning ◆ Data engineering ◆ Agentic RAG ◆ Computer vision ◆ AIoT ◆ ";

function Metric({ value }: { value: number }) {
  const label = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = label.current;
    if (reduce || !el) return;
    const tween = animate(0, value, {
      duration: 1.1,
      ease: t => 1 - (1 - t) ** 3,
      onUpdate: n => { el.textContent = String(Math.round(n)); },
    });
    return () => { tween.stop(); el.textContent = String(value); };
  }, [reduce, value]);
  return <span ref={label}>{value}</span>;
}

export function HeroShowcase({ projectCount }: { projectCount: number }) {
  const diagramDialog = useRef<HTMLDialogElement>(null);

  return (
    <section aria-labelledby="hero-heading" className="intro-panel">
      <InstrumentField />
      <div className="editorial-shell">
        <div className="telemetry micro">
          <span>Portfolio / 2026</span><span>Bangkok, TH · GMT+7</span>
          <span>13.7563° N / 100.5018° E</span><a href="#projects">Scroll ↓</a>
        </div>
        <div className="nameplate">
          <a className="micro" href="#experience">AI Business Architect at IDG ↗</a>
          <div className="name-scroll">
            <h1 id="hero-heading"><span>Thanithpol</span> <span>Thiramongkolchai</span></h1>
          </div>
        </div>
        <div className="scan"><div className="animate-scan-x" /></div>
        <div className="abstract">
          <div>
            <p className="micro">Technical abstract</p>
            <p className="summary-copy">I build LLM systems, data pipelines, and connected devices. My background in environmental engineering shapes how I work, from measuring a walking pattern with sensors to finding answers across thousands of documents.</p>
            <div className="flex gap-3 flex-wrap">
              <a className="editorial-action editorial-action-solid" href="#projects">View work ↓</a>
              <a className="editorial-action" href="#contact">Get in touch ↗</a>
            </div>
            <div className="flex flex-wrap gap-x-5">
              <a className="editorial-text-link" href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="editorial-text-link" href="https://www.linkedin.com/in/thanithpol-thiramongkolchai-2103151a8/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="editorial-text-link" href="/thanithpol-resume.pdf" download>Résumé ↓</a>
            </div>
          </div>
          <div className="metric-grid">
            <a href="#project-library"><strong><Metric value={projectCount} /></strong><span>Selected projects</span></a>
            <a href="#super-ai-individual-hackathon-story"><strong>18/156</strong><span>Super AI · calculated rank</span></a>
            <a href="#fahmai-story"><strong><Metric value={67} />K+</strong><span>Data lake files · FahMai</span></a>
            <button type="button" aria-haspopup="dialog" onClick={() => diagramDialog.current?.showModal()}><strong>1st</strong><span>Runner-up · Moon Walk ↗</span></button>
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="animate-marquee"><span>{topics}</span><span>{topics}</span></div>
      </div>
      <dialog
        ref={diagramDialog}
        aria-labelledby="moon-walk-diagram-title"
        className="portfolio-gallery-dialog editorial-evidence-dialog fixed inset-0 m-auto max-w-5xl overflow-auto rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-xl backdrop:bg-zinc-950/70"
        onClick={(event) => {
          if (event.target === event.currentTarget) diagramDialog.current?.close();
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-2 sm:px-6">
            <h2 id="moon-walk-diagram-title" className="text-sm font-bold sm:text-base">Moon Walk system diagram</h2>
            <button type="button" aria-label="Close system diagram" onClick={() => diagramDialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-zinc-200 hover:bg-zinc-100">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="relative h-[min(62dvh,42rem)] bg-zinc-100">
              <Image src={moonWalkDiagram} alt="Moon Walk smart cane prototype system architecture" fill sizes="(min-width: 1056px) 1024px, 100vw" className="object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-zinc-200 px-4 py-1 sm:px-6">
            <a href="#moon-walk-story" className="editorial-text-link" onClick={() => diagramDialog.current?.close()}>View Moon Walk case study <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href={moonWalkDiagram} target="_blank" rel="noreferrer" className="editorial-text-link">Open original image <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
