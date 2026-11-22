"use client";

import type { ReactNode, PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

type HeroTiltProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Maximum tilt in degrees. */
  strength?: number;
  /** Track the pointer across the whole window instead of only over this element. */
  windowTracking?: boolean;
};

// Tilts its child in 3D toward the pointer with a smooth spring.
export function HeroTilt({ children, className, innerClassName, strength = 14, windowTracking = false }: HeroTiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useTransform(smoothX, [0, 1], [-strength, strength]);
  const rotateX = useTransform(smoothY, [0, 1], [strength, -strength]);

  useEffect(() => {
    if (!windowTracking) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handleWindowMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px.set(event.clientX / window.innerWidth);
      py.set(event.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", handleWindowMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleWindowMove);
  }, [windowTracking, px, py]);

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (windowTracking || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    if (windowTracking) return;
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`will-change-transform ${innerClassName ?? ""}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
