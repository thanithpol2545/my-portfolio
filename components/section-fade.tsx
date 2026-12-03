"use client";

import { useRef } from "react";
import { cubicBezier, motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const fadeEase = cubicBezier(0.3, 0.12, 0.26, 1);
const minimumOpacity = 0.84;

export function SectionFade({
  children,
  className,
  initiallyVisible = false,
}: {
  children: React.ReactNode;
  className?: string;
  initiallyVisible?: boolean;
}) {
  const section = useRef<HTMLDivElement>(null);
  const { scrollYProgress: entering } = useScroll({
    target: section,
    offset: ["start 0.98", "start 0.68"],
  });
  const { scrollYProgress: leaving } = useScroll({
    target: section,
    offset: ["end 0.36", "end 0.07"],
  });
  const opacity = useTransform([entering, leaving], ([entry, exit]: number[]) => {
    const fadeIn = initiallyVisible ? 1 : minimumOpacity + (1 - minimumOpacity) * fadeEase(entry);
    const fadeOut = 1 - (1 - minimumOpacity) * fadeEase(exit);
    return Math.min(fadeIn, fadeOut);
  });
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
