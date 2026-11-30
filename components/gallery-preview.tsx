"use client";

import galleries from "@/data/gallery";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";

type Item = (typeof galleries)[number];
type Slot = { x: number; y: number; w: number; h: number; rotate: number; z: number; opacity: number };

// The six real photos, shown twice so the stack has 12 cards.
const base = galleries.slice(0, 6);
const items: Item[] = [...base, ...base];
const count = items.length;
const AUTOPLAY_MS = 3800;

// Desktop: slot 0 is the front card. Odd slots fan out to the right, even slots to the left. The last slot is hidden.
const rightSide = [
    { x: 19, y: 4, w: 23, h: 56, rotate: 5 },
    { x: 34, y: -3, w: 20, h: 50, rotate: 10 },
    { x: 46, y: 2, w: 18, h: 46, rotate: 14 },
    { x: 56, y: -6, w: 16, h: 42, rotate: 18 },
    { x: 64, y: 0, w: 15, h: 40, rotate: 22 },
];
const desktopSlots: Slot[] = [
    { x: 0, y: 0, w: 26, h: 64, rotate: 0, z: 20, opacity: 1 },
    ...rightSide.flatMap((side, k): Slot[] => [
        { ...side, z: 19 - k, opacity: 1 },
        { ...side, x: -side.x, rotate: -side.rotate, z: 19 - k, opacity: 1 },
    ]),
    { x: 0, y: -8, w: 18, h: 46, rotate: 0, z: 1, opacity: 0 },
];

const hidden: Slot = { x: 0, y: -8, w: 30, h: 44, rotate: 0, z: 1, opacity: 0 };
const mobileSlots: Slot[] = [
    { x: 0, y: 0, w: 58, h: 66, rotate: 0, z: 20, opacity: 1 },
    { x: 38, y: 5, w: 36, h: 52, rotate: 6, z: 19, opacity: 1 },
    { x: -38, y: 5, w: 36, h: 52, rotate: -6, z: 19, opacity: 1 },
    ...Array.from({ length: count - 3 }, () => hidden),
];

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const query = window.matchMedia("(max-width: 639px)");
        const update = () => setIsMobile(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);
    return isMobile;
}

export default function Gallery() {
    const isMobile = useIsMobile();
    const slots = isMobile ? mobileSlots : desktopSlots;

    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

    // Scroll-linked entrance: the stack rises, unfolds in 3D and grows as the section scrolls into view.
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "center center"] });
    const stageScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const stageY = useTransform(scrollYProgress, [0, 1], [140, 0]);
    const stageRotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
    const stageOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    // Auto-advance the stack. Stops while hovered, while the preview is open, or when reduced motion is on.
    useEffect(() => {
        if (paused || previewIndex !== null) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => setActive((current) => (current + 1) % count), AUTOPLAY_MS);
        return () => window.clearInterval(timer);
    }, [paused, previewIndex]);

    // Escape closes the preview. Body scroll is locked while it is open.
    useEffect(() => {
        if (previewIndex === null) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setPreviewIndex(null);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [previewIndex]);

    const handleSelect = (index: number) => {
        if (index === active) setPreviewIndex(index);
        else setActive(index);
    };

    const previewItem: Item | null = previewIndex !== null ? items[previewIndex] : null;

    return (
        <div ref={sectionRef} className="relative w-full" style={{ perspective: 1400 }}>
            <motion.div
                style={{ scale: stageScale, y: stageY, rotateX: stageRotateX, opacity: stageOpacity }}
                className="will-change-transform"
            >
                <div
                    className="relative mx-auto h-[30rem] w-full max-w-6xl sm:h-[38rem] lg:h-[42rem]"
                    onPointerEnter={() => setPaused(true)}
                    onPointerLeave={() => setPaused(false)}
                >
                    {items.map((item, index) => {
                        const slotIndex = (index - active + count) % count;
                        const slot = slots[slotIndex];
                        const isFront = slotIndex === 0;
                        const isHovered = hoveredIndex === index;
                        const isDimmed = hoveredIndex !== null && !isHovered;

                        return (
                            <motion.div
                                key={`${item.id}-${index}`}
                                className="absolute"
                                initial={false}
                                onPointerEnter={() => setHoveredIndex(index)}
                                onPointerLeave={() => {
                                    setHoveredIndex(null);
                                    setPointer({ x: 0.5, y: 0.5 });
                                }}
                                animate={{
                                    left: `${50 + slot.x}%`,
                                    top: `${50 + slot.y}%`,
                                    width: `${slot.w}%`,
                                    height: `${slot.h}%`,
                                    rotate: slot.rotate,
                                    opacity: isDimmed ? slot.opacity * 0.45 : slot.opacity,
                                    zIndex: isHovered ? 50 : slot.z,
                                    x: "-50%",
                                    y: "-50%",
                                }}
                                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <button
                                    type="button"
                                    onClick={() => handleSelect(index)}
                                    onPointerMove={(event) => {
                                        const rect = event.currentTarget.getBoundingClientRect();
                                        setPointer({
                                            x: (event.clientX - rect.left) / rect.width,
                                            y: (event.clientY - rect.top) / rect.height,
                                        });
                                    }}
                                    aria-label={`${isFront ? "Preview" : "Show"} ${item.title}`}
                                    style={
                                        isHovered
                                            ? {
                                                  transform: `perspective(900px) rotateX(${(0.5 - pointer.y) * 14}deg) rotateY(${(pointer.x - 0.5) * 18}deg) translateY(-10px) scale(1.04)`,
                                                  transition: "transform 0.25s ease-out",
                                              }
                                            : {
                                                  transform: "none",
                                                  transition: "transform 0.7s cubic-bezier(.22,1,.36,1)",
                                              }
                                    }
                                    className="group relative block h-full w-full cursor-pointer overflow-hidden bg-gray-900 shadow-2xl shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a567] focus-visible:ring-offset-2"
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 640px) 60vw, 460px"
                                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                                    />

                                    {/* Light glare that follows the pointer */}
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                        style={{
                                            background: `radial-gradient(circle at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(255,255,255,0.38), transparent 55%)`,
                                        }}
                                    />

                                    {/* Gold frame that draws in on hover */}
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-3 border border-[#e6c987]/0 transition-all duration-500 ease-out group-hover:inset-4 group-hover:border-[#e6c987]/80"
                                    />
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Preview */}
            <AnimatePresence>
                {previewItem && (
                    <motion.div
                        key="gallery-preview"
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        onClick={() => setPreviewIndex(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={previewItem.title}
                    >
                        <motion.div
                            className="relative grid w-full max-w-5xl overflow-hidden bg-white text-gray-950 shadow-2xl md:grid-cols-2 dark:bg-gray-950 dark:text-white"
                            initial={{ opacity: 0, y: 30, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.98 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[32rem]">
                                <Image
                                    src={previewItem.image}
                                    alt={previewItem.alt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-col justify-center p-6 sm:p-10">
                                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#a8843f] dark:text-[#e6c987]">
                                    {previewItem.style}
                                </p>
                                <h3 className="mt-3 text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl">
                                    {previewItem.title}
                                </h3>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    by {previewItem.artist} · {previewItem.placement}
                                </p>
                                <p className="mt-5 line-clamp-6 text-sm leading-7 text-gray-700 dark:text-gray-300">
                                    {previewItem.description}
                                </p>

                                <div className="mt-8">
                                    <Link
                                        href={`/gallery/${previewItem.id}`}
                                        className="inline-flex items-center gap-2 bg-[#222222] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#c6a567] hover:text-black"
                                    >
                                        View details
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setPreviewIndex(null)}
                                aria-label="Close preview"
                                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-white/90 text-black shadow transition hover:bg-black hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
