import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Competition {
  id: string;
  standing: string;
  title: string;
  result: string;
  context: string;
  start?: { iso: string; label: string };
  end?: { iso: string; label: string };
  summary: string;
  wide?: boolean;
  teamwork?: string;
  teammates?: [{ name: string; href: string }, { name: string; href: string }];
  evidence: { src: string; alt: string; label: string }[];
}

const competitions: Competition[] = [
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
    wide: true,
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
  return (
    <div className="mt-12 border-t border-[var(--border)] pt-7 sm:mt-16 sm:pt-9">
      <h3 className="mb-5 text-xl font-bold tracking-tight sm:mb-7 sm:text-2xl">Competition highlights</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        {competitions.map(({ id, standing, title, result, context, start, end, summary, wide, teamwork, teammates, evidence }) => (
          <article key={id} id={id} aria-labelledby={`${id}-heading`} className={`flex min-w-0 scroll-mt-24 flex-col rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 ${wide ? "lg:col-span-2 lg:grid lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-8" : ""}`}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="inline-flex rounded-md bg-[var(--primary)] px-2.5 py-1 text-sm font-semibold text-[var(--primary-foreground)]">{standing}</p>
                <p className="text-xs font-medium text-zinc-600">
                  {context}
                  {start && <> · <time dateTime={start.iso}>{start.label}</time></>}
                  {end && <>–<time dateTime={end.iso}>{end.label}</time></>}
                </p>
              </div>
              <h4 id={`${id}-heading`} className="mt-3 text-balance text-xl font-bold leading-tight tracking-tight sm:text-2xl">{title}</h4>
              <p className="mt-2 text-sm font-semibold">{result}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700">{summary}</p>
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
            </div>
            <ul className={`mt-auto grid grid-cols-2 gap-2 pt-5 sm:gap-3 ${wide ? "lg:mt-0 lg:pt-0" : ""}`} aria-label="Competition evidence">
              {evidence.map(({ src, alt, label }) => (
                <li key={src}>
                  <a href={src} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-lg border border-[var(--border)] hover:border-zinc-500">
                    <span className="relative block aspect-[7/5] overflow-hidden bg-[var(--muted)]">
                      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 288px, (min-width: 1024px) 23vw, 45vw" className="object-contain" />
                    </span>
                    <span className="flex min-h-11 items-center justify-between gap-1.5 border-t border-[var(--border)] px-2 text-xs font-semibold group-hover:bg-[var(--muted)] sm:px-3">
                      {label} <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
