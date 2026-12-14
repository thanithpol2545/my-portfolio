import { ChevronDown } from "lucide-react";
import { SectionFade } from "@/components/section-fade";

const tileSizes = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-6",
  "md:col-span-6",
];

export function ExpertiseSection({ skills }: { skills: { title: string; items: string[] }[] }) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--secondary)]">
      <SectionFade className="editorial-shell editorial-space">
        <div className="mb-8 grid items-end gap-4 lg:mb-12 lg:grid-cols-[1.15fr_.85fr]">
          <h2 id="skills-heading" className="editorial-heading">Technical expertise.</h2>
          <p className="max-w-md text-base text-zinc-600 lg:justify-self-end lg:text-lg">
            Across AI/LLM, data platforms, full-stack web, edge AIoT, and sustainability.
          </p>
        </div>

        <div className="grid items-start gap-3 md:grid-cols-12">
          {skills.map(({ title, items }, index) => (
            <details key={title} className={`editorial-disclosure group rounded-xl border border-[var(--border)] bg-[var(--card)] ${tileSizes[index]}`} open={index < 3}>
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
