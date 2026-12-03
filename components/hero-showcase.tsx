"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Expand, Github, Linkedin, MapPin } from "lucide-react";
import { PhotoViewer } from "@/components/photo-viewer";
import { portfolioPhotos } from "@/lib/portfolio-photos";

export function HeroShowcase() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 0.25", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0px", "30px"]);
  const demoY = useTransform(scrollYProgress, [0, 1], ["0px", "-28px"]);
  const portraitStyle: MotionStyle & { "--collage-y": MotionValue<string> } = {
    "--collage-y": portraitY,
  };
  const previewStyle: MotionStyle & { "--collage-y": MotionValue<string> } = {
    "--collage-y": demoY,
  };
  const photo = portfolioPhotos[active];

  function step(direction: number) {
    setActive((current) => (current + direction + portfolioPhotos.length) % portfolioPhotos.length);
  }

  return (
    <section aria-labelledby="hero-heading" className="overflow-clip border-b border-[var(--border)] bg-[var(--background)]">
      <div className="editorial-shell">
        <div className="editorial-hero-grid">
          <div className="editorial-hero-copy">
            <div className="mb-6 flex min-w-0 items-center gap-3 sm:mb-8">
              <Image
                src="/profile.jpg"
                alt=""
                width={44}
                height={44}
                className="size-11 shrink-0 rounded-full border border-[var(--border)] object-cover"
              />
              <div>
                <p className="text-sm font-bold sm:text-base">Thanithpol Thiramongkolchai</p>
                <a href="#experience" className="inline-flex items-center gap-1 text-xs text-zinc-600 underline-offset-4 hover:underline sm:text-sm">
                  AI Business Architect at IDG <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <h1 id="hero-heading" className="editorial-hero-title">
              <span className="editorial-title-line"><span>Hi, I&apos;m</span></span>
              <span className="editorial-title-line"><span>Thanithpol.</span></span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-pretty text-base leading-relaxed text-zinc-600 sm:mt-6 sm:text-lg">
              I&apos;m an AI Business Architect with a background in environmental engineering. I build LLM systems, data pipelines, computer vision, and AIoT products.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-5">
              <a href="#projects" className="editorial-action editorial-action-solid">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
              <a href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer" aria-label="GitHub — see my code" className="editorial-text-link">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/thanithpol-thiramongkolchai-2103151a8/" target="_blank" rel="noreferrer" aria-label="LinkedIn — see my experience" className="editorial-text-link">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn
              </a>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-zinc-600">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} aria-hidden="true" /> Bangkok, Thailand</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-zinc-800" aria-hidden="true" /> Open to roles</span>
              <a href="#contact" className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950">Get in touch</a>
            </div>
          </div>

          <div ref={stage} className="editorial-collage" aria-label="Fieldwork and project previews" role="group">
            <motion.figure style={portraitStyle} className="editorial-collage-portrait">
              <div className="relative min-h-0 flex-1 overflow-hidden bg-[var(--muted)]">
                <Image src="/gallery/portrait-street.jpg" alt="Portrait of Thanithpol outdoors in Bangkok" fill sizes="(min-width: 1280px) 300px, (min-width: 768px) 37vw, 51vw" className="object-cover object-[50%_40%]" />
              </div>
              <figcaption className="px-3 py-2.5 text-xs font-semibold sm:px-4">Thanithpol · Bangkok</figcaption>
            </motion.figure>

            <motion.div
              style={previewStyle}
              className="editorial-collage-preview"
              role="group"
              aria-label="Fieldwork photos"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  step(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
            >
              <motion.div
                className="relative min-h-0 flex-1 touch-pan-y overflow-hidden bg-[var(--muted)]"
                onPanEnd={(_, { offset }) => {
                  if (Math.abs(offset.x) > 48 && Math.abs(offset.x) > Math.abs(offset.y)) step(offset.x < 0 ? 1 : -1);
                }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.22 }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 380px, (min-width: 768px) 43vw, 55vw"
                      loading="eager"
                      fetchPriority={active === 0 ? "high" : "auto"}
                      className="object-cover"
                      style={{ objectPosition: photo.position }}
                      draggable={false}
                    />
                  </motion.div>
                </AnimatePresence>
                <button
                  type="button"
                  aria-label={`Open photo: ${photo.title}`}
                  aria-haspopup="dialog"
                  onClick={() => setSelected(active)}
                  className="absolute right-2 top-2 grid size-9 cursor-pointer place-items-center rounded-md bg-white text-zinc-950 shadow-sm hover:bg-zinc-100 sm:right-3 sm:top-3"
                >
                  <Expand size={15} aria-hidden="true" />
                </button>
              </motion.div>
              <div className="editorial-collage-caption">
                <p className="min-w-0 text-xs font-semibold sm:text-sm" aria-live="polite">{photo.title}</p>
                <div className="flex shrink-0 items-center gap-0.5" aria-label="Photo controls">
                  <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="editorial-photo-arrow"><ChevronLeft size={16} aria-hidden="true" /></button>
                  <button type="button" aria-label="Next photo" onClick={() => step(1)} className="editorial-photo-arrow"><ChevronRight size={16} aria-hidden="true" /></button>
                </div>
              </div>
              <div className="flex items-center gap-1.5 border-t border-[var(--border)] px-3 py-2 sm:px-4" role="group" aria-label="Choose a photo">
                {portfolioPhotos.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    aria-label={item.title}
                    aria-pressed={index === active}
                    onClick={() => setActive(index)}
                    className="grid h-6 flex-1 cursor-pointer place-items-center rounded-sm hover:bg-[var(--muted)] aria-pressed:bg-[var(--muted)]"
                  >
                    <span className={`h-0.5 w-3/4 rounded-full ${index === active ? "bg-zinc-900" : "bg-zinc-300"}`} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </motion.div>

            <a href="#moon-walk-story" className="editorial-collage-diagram group">
              <div className="relative min-h-0 flex-1 overflow-hidden bg-[var(--muted)]">
                <Image src="/moonwalk-project-2.jpg" alt="" fill sizes="(min-width: 1280px) 240px, 34vw" className="object-cover object-top" />
              </div>
              <span className="inline-flex items-center justify-between gap-1.5 px-3 py-2 text-[11px] font-semibold sm:text-xs">
                Moon Walk system diagram <ArrowUpRight size={13} aria-hidden="true" className="shrink-0" />
              </span>
            </a>
          </div>
        </div>

        <div className="editorial-proof">
          <a href="#recognition" className="editorial-proof-item"><strong>1st runner-up</strong><span>WellSense AIoT Hackathon</span></a>
          <a href="#fahmai-story" className="editorial-proof-item"><strong>67K+ files</strong><span>FahMai enterprise data agent</span></a>
          <a href="#projects" className="editorial-proof-next" aria-label="Scroll to selected work"><ArrowDown size={20} aria-hidden="true" /></a>
        </div>
      </div>
      <PhotoViewer selected={selected} onSelect={setSelected} />
    </section>
  );
}
