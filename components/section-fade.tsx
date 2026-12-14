"use client";

import { useRef } from "react";
import { cubicBezier, motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const fadeEase = cubicBezier(0.3, 0.12, 0.26, 1);
const minimumOpacity = 0.25;

export function SectionFade({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const section = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    trackContentSize: true,
    offset: ["start 1", "start 0.70"],
  });
  const opacity = useTransform(scrollYProgress, (entry) => entry === 0 ? 1 : minimumOpacity + (1 - minimumOpacity) * fadeEase(entry));
  const fadeStyle: MotionStyle & { "--section-opacity": MotionValue<number> } = {
    "--section-opacity": opacity,
  };

  return (
    <div ref={section}>
      <motion.div className={cn("portfolio-section-fade", className)} style={fadeStyle}>
        {children}
      </motion.div>
    </div>
  );
}
