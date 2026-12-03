import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { SectionFade } from "@/components/section-fade";

interface Experience {
  period: string;
  role: string;
  company: string;
  logo: string;
  bullets: string[];
}

export function CareerTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-16 border-b border-[var(--border)]">
      <SectionFade className="editorial-shell editorial-space">
        <div className="editorial-timeline-layout">
          <div>
            <p className="mb-3 text-sm font-semibold text-zinc-600">Experience</p>
            <h2 id="experience-heading" className="editorial-heading">From sustainability to AI engineering.</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-zinc-600">
              Bridging environmental domain knowledge, IoT hardware, and end-to-end AI platform architecture.
            </p>
          </div>
          <ol className="editorial-timeline">
            {experiences.map(({ period, role, company, logo, bullets }, index) => (
              <li key={role + company}>
                <details className="editorial-disclosure group" open={index === 0}>
                  <summary className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4 sm:gap-4 sm:py-5">
                    <div className="relative h-11 w-12 shrink-0 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--card)] sm:h-12 sm:w-14">
                      <Image src={logo} alt="" fill sizes="56px" className="object-contain p-1.5" />
                    </div>
                    <div>
                      <span className="block text-xs font-medium text-zinc-600">{period}</span>
                      <span role="heading" aria-level={3} className="mt-0.5 block text-base font-bold tracking-tight sm:text-xl">{role}</span>
                      <span className="block text-xs text-zinc-600 sm:text-sm">{company}</span>
                    </div>
                    <ChevronDown size={18} aria-hidden="true" className="motion-safe:transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="ml-4 grid list-disc gap-2 pb-6 text-sm leading-relaxed text-zinc-700 sm:ml-[4.5rem]">
                    {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </SectionFade>
    </section>
  );
}
