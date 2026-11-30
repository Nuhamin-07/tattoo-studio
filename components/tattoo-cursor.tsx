"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Tattoo machine cursor. The needle tip is the click point, about 8px from the SVG's top-left corner.
const SIZE = 40;
const TIP_OFFSET = 8;
const RIPPLE_MS = 700;

// Enabled only on fine-pointer devices without reduced motion. Server render returns false.
const fineQuery = "(hover: hover) and (pointer: fine)";
const reduceQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMedia(onChange: () => void) {
    const fine = window.matchMedia(fineQuery);
    const reduce = window.matchMedia(reduceQuery);
    fine.addEventListener("change", onChange);
    reduce.addEventListener("change", onChange);
    return () => {
        fine.removeEventListener("change", onChange);
        reduce.removeEventListener("change", onChange);
    };
}
const getCursorEnabled = () => window.matchMedia(fineQuery).matches && !window.matchMedia(reduceQuery).matches;
const getServerCursorEnabled = () => false;

// Tattoo pen drawn in the style of the reference: metal tube with ribbed bands, dark grip, sharp needle tip.
// Drawn horizontally, then rotated 45 degrees so the needle points to the top-left click point.
function TattooPen() {
    return (
        <svg width={SIZE} height={SIZE} viewBox="0 0 48 48" aria-hidden="true" className="overflow-visible">
            <defs>
                <linearGradient id="pen-metal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#e4e4e4" />
                    <stop offset="100%" stopColor="#9c9c9c" />
                </linearGradient>
                <linearGradient id="pen-grip" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#c8c8c8" />
                </linearGradient>
            </defs>
            <g transform="rotate(45 24 24)" strokeLinejoin="round">
                {/* Needle tip */}
                <path d="M3 24 L15 20.5 L15 27.5 Z" fill="#ededed" stroke="#ffffff" strokeWidth="1.1" />
                {/* Nipple */}
                <rect x="15" y="21.5" width="5" height="5" rx="1" fill="url(#pen-metal)" stroke="#ffffff" strokeWidth="1" />
                {/* Metal tube with ribbed bands */}
                <rect x="20" y="17" width="14" height="14" rx="3" fill="url(#pen-metal)" stroke="#ffffff" strokeWidth="1.2" />
                <line x1="24" y1="17.5" x2="24" y2="30.5" stroke="#ffffff" strokeWidth="1" />
                <line x1="29.5" y1="17.5" x2="29.5" y2="30.5" stroke="#ffffff" strokeWidth="1" />
                {/* Grip */}
                <rect x="34" y="18" width="10" height="12" rx="5" fill="url(#pen-grip)" stroke="#ffffff" strokeWidth="1.2" />
                <line x1="37" y1="20.5" x2="41.5" y2="20.5" stroke="#000000" strokeWidth="0.9" opacity="0.4" strokeLinecap="round" />
                {/* End cap */}
                <rect x="43.5" y="20" width="2.5" height="8" rx="1.2" fill="#ffffff" />
            </g>
        </svg>
    );
}

type Ripple = { id: number; x: number; y: number };

export default function TattooCursor() {
    const enabled = useSyncExternalStore(subscribeToMedia, getCursorEnabled, getServerCursorEnabled);
    const [hovering, setHovering] = useState(false);
    const [pressed, setPressed] = useState(false);
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    // Softer spring so the machine glides instead of snapping to the pointer.
    const springX = useSpring(x, { stiffness: 320, damping: 36, mass: 0.7 });
    const springY = useSpring(y, { stiffness: 320, damping: 36, mass: 0.7 });
    const ringX = useSpring(x, { stiffness: 240, damping: 24, mass: 0.6 });
    const ringY = useSpring(y, { stiffness: 240, damping: 24, mass: 0.6 });

    useEffect(() => {
        if (!enabled) return;
        document.documentElement.classList.add("tattoo-cursor");
        let rippleId = 0;

        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            x.set(event.clientX);
            y.set(event.clientY);
        };
        const onOver = (event: PointerEvent) => {
            const target = event.target as Element | null;
            setHovering(Boolean(target?.closest("a, button, [role='button'], label, summary")));
        };
        const onDown = (event: PointerEvent) => {
            setPressed(true);
            const id = ++rippleId;
            setRipples((current) => [...current, { id, x: event.clientX, y: event.clientY }]);
            window.setTimeout(() => setRipples((current) => current.filter((ripple) => ripple.id !== id)), RIPPLE_MS);
        };
        const onUp = () => setPressed(false);

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerover", onOver);
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);

        return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            document.documentElement.classList.remove("tattoo-cursor");
        };
    }, [enabled, x, y]);

    if (!enabled) return null;

    return (
        <>
            {/* Click ripples */}
            {ripples.map((ripple) => (
                <motion.div
                    key={ripple.id}
                    aria-hidden="true"
                    className="pointer-events-none fixed left-0 top-0 z-[9997] h-16 w-16 rounded-full border border-white"
                    style={{ x: ripple.x - 32, y: ripple.y - 32, boxShadow: "0 0 14px rgba(255,255,255,0.45)" }}
                    initial={{ scale: 0.2, opacity: 0.9 }}
                    animate={{ scale: 2.2, opacity: 0 }}
                    transition={{ duration: RIPPLE_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
                />
            ))}

            {/* Always-visible white circle around the needle point */}
            <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[9998]" style={{ x: ringX, y: ringY }}>
                <motion.div
                    className="absolute h-6 w-6 rounded-full border-2 border-white bg-white/10 shadow-[0_0_12px_rgba(255,255,255,0.55)]"
                    style={{ left: -12, top: -12 }}
                    animate={{ scale: pressed ? 0.7 : 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                />
            </motion.div>

            {/* Hover circle: solid white that inverts whatever is behind it */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed left-0 top-0 z-[9998] mix-blend-difference"
                style={{ x: ringX, y: ringY }}
            >
                <motion.div
                    className="absolute h-11 w-11 rounded-full bg-white"
                    style={{ left: -22, top: -22 }}
                    animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                />
            </motion.div>

            {/* Tattoo machine */}
            <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[9999]" style={{ x: springX, y: springY }}>
                <motion.div
                    className="absolute"
                    style={{ left: -TIP_OFFSET, top: -TIP_OFFSET, filter: "drop-shadow(0 0 3px rgba(255,255,255,0.9)) drop-shadow(0 1px 2px rgba(0,0,0,0.8))" }}
                    animate={{
                        rotate: hovering ? -10 : 0,
                        scale: pressed ? 0.85 : hovering ? 1.12 : 1,
                        y: pressed ? 2 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                >
                    {/* Buzz while hovering something clickable */}
                    <motion.div
                        animate={hovering ? { x: [0, -0.8, 0.8, -0.6, 0.6, 0], y: [0, 0.5, -0.5, 0.4, 0] } : { x: 0, y: 0 }}
                        transition={hovering ? { duration: 0.16, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
                    >
                        <TattooPen />
                    </motion.div>
                </motion.div>
            </motion.div>
        </>
    );
}
