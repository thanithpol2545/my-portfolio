"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, Github, ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { portfolioSections } from "@/lib/portfolio-sections";

const sections = portfolioSections.slice(1);
const links = sections.slice(0, -1);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const activeLabel = sections.find(({ id }) => id === active)?.label;

  function closeMenuAndRestoreFocus() {
    setOpen(false);
    menuToggle.current?.focus();
  }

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
    <header
      className="sticky top-0 z-50 border-b border-zinc-200 bg-white text-zinc-950"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          closeMenuAndRestoreFocus();
        }
      }}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav aria-label="Main navigation" className="editorial-shell flex h-16 items-center justify-between gap-2.5 sm:gap-4">
        <a href="#top" onClick={() => setOpen(false)} aria-current={active === "top" ? "location" : undefined} className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight">
          <b>TT</b><span className="hidden xl:inline">/ Thanithpol</span>
        </a>

        <div className="nav-index hidden items-center gap-1 lg:flex xl:gap-2">
          {links.map(({ id, label }, index) => (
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
              <span className="nav-number">0{index + 1} </span>{label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="/thanithpol-resume.pdf"
            download="CV_Thanithpol_AI.pdf"
            aria-label="Download résumé (PDF)"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-zinc-200 px-2.5 text-xs font-semibold motion-safe:transition-colors hover:bg-zinc-100"
          >
            <Download size={14} aria-hidden="true" />
            <span className="hidden xl:inline">Résumé</span>
          </a>
          <a href="#contact" aria-label="Open to roles — Contact" aria-current={active === "contact" ? "location" : undefined} className="inline-flex h-9 items-center gap-1 rounded-md border border-zinc-200 px-3 text-xs font-semibold motion-safe:transition-colors hover:bg-zinc-100 aria-[current=location]:bg-zinc-100">
            <span className="status-dot" /> Open to roles <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div aria-hidden="true" className="relative ml-auto grid h-7 min-w-0 items-center overflow-hidden lg:hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {!activeLabel && <span className="micro flex items-center gap-2"><span className="status-dot" />Open to roles</span>}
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
        <ThemeToggle />
        <button
          ref={menuToggle}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((wasOpen) => !wasOpen)}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-zinc-200 hover:bg-zinc-100 aria-expanded:border-zinc-950 aria-expanded:bg-zinc-950 aria-expanded:text-white lg:hidden"
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation" inert={!open} className="absolute inset-x-0 top-full lg:hidden">
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -5 }}
              transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
              className="border-y border-zinc-200 bg-white shadow-[0_18px_24px_-24px_#18181b]"
            >
              <div className="editorial-shell py-3">
                <ul className="grid grid-cols-2 gap-x-4" aria-label="Page sections">
                  {sections.map(({ id, label }) => (
                    <li key={id} className="min-w-0 border-b border-zinc-200">
                      <a
                        onClick={() => setOpen(false)}
                        href={`#${id}`}
                        aria-current={active === id ? "location" : undefined}
                        className="flex min-h-11 items-center justify-between gap-1.5 rounded-sm px-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 aria-[current=location]:bg-zinc-100 aria-[current=location]:font-semibold aria-[current=location]:text-zinc-950"
                      >
                        {label}
                        {active === id && <ArrowDown size={14} className="shrink-0" aria-hidden="true" />}
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 grid grid-cols-2 gap-x-4" aria-label="Portfolio resources">
                  <li>
                    <a
                      href="/thanithpol-resume.pdf"
                      download="CV_Thanithpol_AI.pdf"
                      onClick={closeMenuAndRestoreFocus}
                      className="flex min-h-11 items-center gap-2 rounded-md border border-zinc-200 px-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-100"
                    >
                      <Download size={15} className="shrink-0" aria-hidden="true" /> Résumé
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/thanithpol2545"
                      target="_blank"
                      rel="noreferrer"
                      onClick={closeMenuAndRestoreFocus}
                      className="flex min-h-11 items-center gap-2 rounded-md border border-zinc-200 px-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-100"
                    >
                      <Github size={15} className="shrink-0" aria-hidden="true" /> GitHub <ArrowUpRight size={14} className="ml-auto shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
