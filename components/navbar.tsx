"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, Github, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioSections } from "@/lib/portfolio-sections";

const sections = portfolioSections.slice(1);
const links = sections.slice(0, -1);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const activeLabel = sections.find(({ id }) => id === active)?.label;

  useEffect(() => {
    const targets = sections
      .map(({ id }) => ({ id, element: document.getElementById(id) }))
      .reverse();
    let frame = 0;

    function updateActive() {
      frame = 0;
      const viewport = window.innerHeight;
      const remaining = Math.max(0, document.documentElement.scrollHeight - window.scrollY - viewport);
      const readingLine = viewport * 0.36 + Math.max(0, viewport * 0.34 - remaining);
      const current = targets.find(({ element }) => element && element.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? "top");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    const pageObserver = new ResizeObserver(scheduleUpdate);
    pageObserver.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();
    return () => {
      window.cancelAnimationFrame(frame);
      pageObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 text-zinc-950 backdrop-blur">
      <nav aria-label="Main navigation" className="editorial-shell flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-current={active === "top" ? "location" : undefined} className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-zinc-950 text-white">T</span>
          thanithpol
        </a>

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="relative isolate rounded-md px-2 py-1.5 text-sm font-medium text-zinc-600 motion-safe:transition-colors hover:text-zinc-950 aria-[current=location]:text-zinc-950 xl:px-3"
            >
              {active === id && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduceMotion ? undefined : "section-nav-highlight"}
                  className="absolute inset-0 -z-10 rounded-md bg-zinc-100"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="https://github.com/thanithpol2545"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-md border border-zinc-200 motion-safe:transition-colors hover:bg-zinc-100"
          >
            <Github size={15} aria-hidden="true" />
          </a>
          <a
            href="/thanithpol-resume.pdf"
            download="CV_Thanithpol_AI.pdf"
            aria-label="Download résumé (PDF)"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-zinc-200 px-2.5 text-xs font-semibold motion-safe:transition-colors hover:bg-zinc-100"
          >
            <Download size={14} aria-hidden="true" />
            <span className="hidden xl:inline">Résumé</span>
          </a>
          <a href="#contact" aria-current={active === "contact" ? "location" : undefined} className="inline-flex h-9 items-center gap-1 rounded-md border border-zinc-200 px-3 text-xs font-semibold motion-safe:transition-colors hover:bg-zinc-100 aria-[current=location]:bg-zinc-100">
            Contact <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div aria-hidden="true" className="relative ml-auto grid h-7 min-w-0 items-center overflow-hidden lg:hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {activeLabel && (
              <motion.span
                key={activeLabel}
                initial={{ opacity: 0, x: reduceMotion ? 0 : "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduceMotion ? 0 : "-100%" }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="h-7 truncate rounded-md bg-zinc-100 px-2 text-xs font-medium leading-7 text-zinc-700"
                data-mobile-section
              >
                {activeLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-md border border-zinc-200 hover:bg-zinc-100 lg:hidden"
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation" inert={!open} className="absolute inset-x-0 top-full lg:hidden">
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="grid grid-cols-2 gap-1 border-y border-zinc-200 bg-white px-4 py-3 shadow-lg"
            >
              {sections.map(({ id, label }) => (
                <a
                  key={id}
                  onClick={() => setOpen(false)}
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 aria-[current=location]:bg-zinc-100 aria-[current=location]:text-zinc-950"
                >
                  {label}
                </a>
              ))}
              <a
                href="/thanithpol-resume.pdf"
                download="CV_Thanithpol_AI.pdf"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              >
                Download résumé <Download size={14} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/thanithpol2545"
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
