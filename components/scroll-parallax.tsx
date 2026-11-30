"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type ScrollParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Pixels the element moves over the first 700px of page scroll. */
  distance?: number;
  /** Fade out as the user scrolls away. */
  fade?: boolean;
  /** Scale the element to this value over the first 700px of scroll. */
  zoom?: number;
};

const SCROLL_RANGE_PX = [0, 700];

export function ScrollParallax({ children, className, distance = 0, fade = false, zoom = 1 }: ScrollParallaxProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, SCROLL_RANGE_PX, [0, distance]);
  const opacity = useTransform(scrollY, SCROLL_RANGE_PX, [1, fade ? 0 : 1]);
  const scale = useTransform(scrollY, SCROLL_RANGE_PX, [1, zoom]);

  return (
    <motion.div style={{ y, opacity, scale }} className={className}>
      {children}
    </motion.div>
  );
}
