"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ReactNode, useRef } from "react";

export function SectionStep({
  children,
  intensity = 60,
}: {
  children: ReactNode;
  intensity?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.35,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [intensity, -intensity]);
  const opacity = useTransform(
    smooth,
    [0, 0.15, 0.9, 1],
    [0.5, 1, 1, 0.95],
  );

  if (reduce) {
    return (
      <div ref={ref} className="relative">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={{ y, opacity, willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
