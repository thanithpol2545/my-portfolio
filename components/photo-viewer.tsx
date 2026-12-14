"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { portfolioPhotos } from "@/lib/portfolio-photos";

const viewerButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-100";

export function PhotoViewer({
  selected,
  onSelect,
}: {
  selected: number | null;
  onSelect: (selected: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const isOpen = selected !== null;
  const photo = selected !== null ? portfolioPhotos[selected] : null;

  useEffect(() => {
    const element = dialog.current;
    if (!isOpen || !element || element.open) return;
    const origin = document.activeElement?.getBoundingClientRect();
    element.showModal();
    if (reduceMotion || !origin?.width) return;
    const box = element.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - box.left - box.width / 2;
    const dy = origin.top + origin.height / 2 - box.top - box.height / 2;
    const scale = Math.max(.2, Math.min(origin.width / box.width, origin.height / box.height));
    element.animate([
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + scale + ")", opacity: .35 },
      { transform: "none", opacity: 1 },
    ], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
  }, [isOpen, reduceMotion]);

  function step(direction: number) {
    if (selected === null) return;
    onSelect((selected + direction + portfolioPhotos.length) % portfolioPhotos.length);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Fieldwork photo viewer"
      className="portfolio-gallery-dialog fixed inset-0 m-auto max-w-4xl overflow-auto rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-2xl backdrop:bg-zinc-950/80 backdrop:backdrop-blur-sm"
      onClose={() => onSelect(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2">
          <span className="text-sm font-medium text-zinc-600">{selected !== null && selected + 1} / {portfolioPhotos.length}</span>
          <button type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()} className={viewerButton}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <motion.div
          className="relative h-[min(62dvh,38rem)] touch-pan-y bg-zinc-950"
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 48 && Math.abs(offset.x) > Math.abs(offset.y)) step(offset.x < 0 ? 1 : -1);
          }}
        >
          <AnimatePresence initial={false}>
            {photo && (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.24 }}
                className="pointer-events-none absolute inset-0"
              >
                <Image src={photo.src} alt="" fill sizes="(min-width: 896px) 880px, 100vw" className="object-contain" loading="eager" />
              </motion.div>
            )}
          </AnimatePresence>
          <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={`${viewerButton} absolute left-2 top-1/2 -translate-y-1/2 sm:left-4`}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next image" onClick={() => step(1)} className={`${viewerButton} absolute right-2 top-1/2 -translate-y-1/2 sm:right-4`}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </motion.div>
        <div aria-live="polite" aria-atomic="true" className="min-h-20 border-t border-zinc-200 px-4 py-3">
          <p className="font-semibold">{photo?.title}</p>
          <p className="mt-1 text-sm text-zinc-600">{photo?.caption}</p>
        </div>
      </div>
    </dialog>
  );
}
