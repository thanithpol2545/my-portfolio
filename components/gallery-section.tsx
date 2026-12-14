"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { SectionFade } from "@/components/section-fade";
import { PhotoViewer } from "@/components/photo-viewer";
import { portfolioPhotos } from "@/lib/portfolio-photos";

const layout = [
  "col-span-2 min-h-56 md:col-span-6 md:row-span-2",
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
];

export function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="scroll-mt-16 border-b border-zinc-200 bg-white" aria-labelledby="gallery-heading">
      <SectionFade className="editorial-shell editorial-space">
        <p className="mb-3 text-sm font-semibold text-zinc-600">Gallery</p>
        <h2 id="gallery-heading" className="editorial-heading mb-8 max-w-5xl lg:mb-12">
          In the field &amp; behind the build
        </h2>
        <div className="grid grid-cols-2 auto-rows-[minmax(146px,auto)] gap-3 md:auto-rows-[clamp(10rem,18vw,15rem)] md:grid-cols-12 md:gap-4">
          {portfolioPhotos.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-haspopup="dialog"
              onClick={event => { event.currentTarget.focus({ preventScroll: true }); setSelected(index); }}
              className={`group relative cursor-pointer overflow-hidden rounded-xl bg-zinc-100 text-left ${layout[index] ?? ""}`}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes={index === 0 ? "(min-width: 1280px) 640px, (min-width: 768px) 48vw, 95vw" : "(min-width: 1280px) 410px, (min-width: 768px) 34vw, 48vw"}
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                style={{ objectPosition: item.position }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950/90 via-transparent to-transparent" />
              <span aria-hidden="true" className="absolute right-2.5 top-2.5 rounded-full bg-black/55 p-2 text-white">
                <Expand size={14} />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                <p className="text-xs text-white/90">{item.tag}</p>
                <p className="font-display text-sm font-semibold sm:text-base">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </SectionFade>
      <PhotoViewer selected={selected} onSelect={setSelected} />
    </section>
  );
}
