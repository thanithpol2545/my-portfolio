"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

type Evidence = { src: string; alt: string; label: string };

interface Competition {
  id: string;
  standing: string;
  title: string;
  result: string;
  context?: string;
  start?: { iso: string; label: string };
  end?: { iso: string; label: string };
  summary?: string;
  teamwork?: string;
  teammates?: [{ name: string; href: string }, { name: string; href: string }];
  evidence: Evidence[];
}

const competitions: Competition[] = [
  {
    id: "wellsense-aiot-hackathon",
    standing: "1st runner-up",
    title: "WellSense AIoT Hackathon · Super AI S6",
    result: "Human Sensing for Wellness & E-Health Interaction",
    context: "Moon Walk",
    evidence: [
      {
        src: "/moonwalk-award.jpg",
        alt: "Moon Walk team receiving the WellSense AIoT Hackathon first runner-up award",
        label: "Award photo",
      },
    ],
  },
  {
    id: "ai-thailand-benchmark-2026",
    standing: "Finalist",
    title: "AI Thailand Benchmark Programs 2026 – LLM Trustworthiness Challenge",
    result: "11th place in the final round · Top 21 finalists out of 91 teams (194 participants)",
    context: "Team E20",
    start: { iso: "2026-07-18", label: "18" },
    end: { iso: "2026-07-24", label: "24 July 2026" },
    summary: "Our team built and evaluated an LLM pipeline for safety, helpfulness, robustness, and reliability. I gained hands-on experience with dataset preparation, prompt engineering, adversarial evaluation, safety guardrails, response validation, fine-tuning, deployment, and benchmarking.",
    teamwork: "The challenge showed me how much reliable AI depends on evaluation and responsible engineering. I’m grateful to my teammates on Team E20 for building and learning together.",
    evidence: [
      {
        src: "/credentials/ai-thailand-benchmark-2026-certificate.png",
        alt: "AI Engineer award certificate presented to Thanithpol Thiramongkolchai",
        label: "AI Engineer certificate",
      },
      {
        src: "/credentials/ai-thailand-benchmark-2026-finalists.png",
        alt: "AI Thailand Benchmark Programs finalist announcement listing Team E20",
        label: "Finalist announcement",
      },
    ],
  },
  {
    id: "thailand-cyber-top-talent-2026",
    standing: "Top 22",
    title: "Thailand Cyber Top Talent 2026 – Online Qualifying Round",
    result: "22nd out of 223 teams · Top 10% in the online qualifiers",
    context: "E20 Tech",
    start: { iso: "2026-08-15", label: "15 August 2026" },
    summary: "I stepped beyond my usual AI, data, and software work to compete in a Jeopardy-style Capture the Flag covering web security, cryptography, digital forensics, network security, OSINT, and mobile security. It was a chance to practice unfamiliar problem-solving approaches and manage time as a team.",
    teammates: [
      { name: "Supanat Kerdpoca", href: "https://www.linkedin.com/in/supanat-kerdpoca-715b7929b/" },
      { name: "Nachon Boriboonthana", href: "https://www.linkedin.com/in/nachon-boriboonthana/" },
    ],
    evidence: [
      {
        src: "/credentials/thailand-cyber-top-talent-2026-certificate.png",
        alt: "Thailand Cyber Top Talent participation certificate for Thanithpol Thiramongkolchai of E20 Tech",
        label: "Participation certificate",
      },
      {
        src: "/credentials/thailand-cyber-top-talent-2026-qualifier.png",
        alt: "Online qualifying scoreboard showing E20 Tech at rank 22",
        label: "Qualifying scoreboard",
      },
    ],
  },
  {
    id: "ai-for-all-hackathon-2026",
    standing: "Top 20 Finalist",
    title: "AI FOR ALL Hackathon 2026",
    result: "Selected from 400 teams and over 8,000 applicants nationwide · Reached the First Pitch",
    context: "True Tower, Bangkok",
    summary: "Our team built Sahai – TravelLake, an AI travel assistant that makes district-level tourism data easier to explore across Thailand’s 55 secondary provinces. We used Amazon Bedrock AgentCore, AWS Lambda, Amazon Athena, AWS Glue, and Amazon S3. Feedback from the First Pitch helped us identify ways to scale the data pipeline and refine the business model.",

    evidence: [
      {
        src: "/credentials/ai-for-all-hackathon-2026-finalists.png",
        alt: "Sahai – TravelLake team holding their Top 20 certificates onstage at AI FOR ALL Hackathon 2026",
        label: "Finalist team photo",
      },
      {
        src: "/credentials/ai-for-all-hackathon-2026-bootcamp.png",
        alt: "Sahai – TravelLake teammates working at the AI FOR ALL Hackathon bootcamp",
        label: "Bootcamp photo",
      },
    ],
  },
];

export function CompetitionHighlights() {
  const [viewer, setViewer] = useState<{ items: Evidence[]; index: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const selected = viewer?.items[viewer.index];

  function openEvidence(event: MouseEvent<HTMLAnchorElement>, items: Evidence[], index: number) {
    if (!dialog.current || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setViewer({ items, index });
    dialog.current.showModal();
  }

  function dismissEvidence() {
    setViewer(null);
    opener.current?.focus({ preventScroll: true });
  }

  function stepEvidence(direction: number) {
    setViewer((current) => {
      if (!current) return null;
      const count = current.items.length;
      return { ...current, index: (current.index + direction + count) % count };
    });
  }

  return (
    <div className="border-t border-[var(--border)]">
      {competitions.map(({ id, standing, title, result, context, start, end, summary, teamwork, teammates, evidence }) => (
        <article key={id} id={id} aria-labelledby={id + "-heading"} className="editorial-recognition-row scroll-mt-20 border-b border-[var(--border)] py-4 sm:py-5">
          <p className="editorial-recognition-standing">{standing}</p>
          <div className="min-w-0">
            <h3 id={id + "-heading"} className="text-lg font-bold leading-tight tracking-tight sm:text-xl">{title}</h3>
            <p className="mt-2 text-sm font-medium text-zinc-700">{result}</p>
            {context && (
              <p className="mt-1 text-xs font-medium text-zinc-600">
                {context}
                {start && <> · <time dateTime={start.iso}>{start.label}</time></>}
                {end && <>–<time dateTime={end.iso}>{end.label}</time></>}
              </p>
            )}
            {summary && (
              <details className="editorial-disclosure mt-1">
                <summary className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold underline underline-offset-4">
                  Challenge details <ChevronDown size={14} className="group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="text-sm leading-relaxed text-zinc-700">{summary}</p>
                {teamwork && <p className="mt-2 text-sm leading-relaxed text-zinc-700">{teamwork}</p>}
                {teammates && (
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                    Thanks to{" "}
                    <a href={teammates[0].href} target="_blank" rel="noreferrer" className="underline underline-offset-3">{teammates[0].name}</a>
                    {" and "}
                    <a href={teammates[1].href} target="_blank" rel="noreferrer" className="underline underline-offset-3">{teammates[1].name}</a>
                    {" for working through the challenges together."}
                  </p>
                )}
              </details>
            )}
          </div>
          <ul className="grid min-w-0 grid-cols-2 gap-1.5 min-[900px]:grid-cols-1" aria-label="Competition evidence">
            {evidence.map((item, index) => (
              <li key={item.src} className="min-w-0">
                <a href={item.src} target="_blank" rel="noreferrer" aria-label={"Preview " + item.label} aria-haspopup="dialog" onClick={(event) => openEvidence(event, evidence, index)} className="group flex min-h-12 items-center gap-2 rounded-lg border border-[var(--border)] px-2 py-1.5 text-xs font-semibold leading-tight motion-safe:transition-colors hover:border-zinc-400 hover:bg-[var(--muted)] sm:gap-3 sm:text-sm">
                  <span className="relative h-8 w-11 shrink-0 overflow-hidden rounded-sm bg-[var(--muted)]">
                    <Image src={item.src} alt="" fill sizes="44px" className="object-contain" />
                  </span>
                  <span className="min-w-0 grow wrap-break-word">{item.label}</span>
                  <Expand size={15} className="hidden shrink-0 min-[450px]:block" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}

      <dialog
        ref={dialog}
        aria-labelledby="recognition-evidence-heading"
        className="portfolio-gallery-dialog editorial-evidence-dialog fixed inset-0 m-auto max-w-5xl overflow-auto rounded-xl border border-zinc-300 bg-white text-zinc-950 shadow-xl backdrop:bg-zinc-950/75"
        onClose={dismissEvidence}
        onKeyDown={(event) => {
          if (!viewer || viewer.items.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          stepEvidence(event.key === "ArrowRight" ? 1 : -1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-3 px-4 py-2">
            <h2 id="recognition-evidence-heading" aria-live="polite" className="text-base font-bold">{selected?.label}</h2>
            <button type="button" aria-label="Close evidence preview" autoFocus onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md hover:bg-[var(--muted)]">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {selected && viewer && (
            <>
              <div className="relative h-[min(66dvh,44rem)] bg-zinc-100">
                <Image key={selected.src} src={selected.src} alt={selected.alt} fill unoptimized loading="eager" className="object-contain" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-zinc-200 px-4 py-2">
                <a href={selected.src} target="_blank" rel="noreferrer" className="editorial-text-link">
                  Open original image <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {viewer.items.length > 1 && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-zinc-600">
                    <button type="button" onClick={() => stepEvidence(-1)} aria-label="Previous evidence" className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-[var(--muted)]">
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <span className="tabular-nums">{viewer.index + 1} / {viewer.items.length}</span>
                    <button type="button" onClick={() => stepEvidence(1)} aria-label="Next evidence" className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-[var(--muted)]">
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
