"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const galleryImages = [
  "/images/gallery/gallery-one.jpg",
  "/images/gallery/gallery-two.jpg",
  "/images/gallery/gallery-three.jpg",
  "/images/gallery/gallery-four.jpg",
  "/images/gallery/gallery-five.jpg",
  "/images/gallery/gallery-six.jpg",
];

export function AnimatedHeroHeadline() {
  const heading = useRef<HTMLHeadingElement>(null);
  const lines = ["CREATING ONE OF A KIND TATTOOS", "TAILORED FOR THE INDIVIDUAL"];

  useGSAP(() => {
    if (!heading.current) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionPreference) return;
    const letters = heading.current.querySelectorAll<HTMLElement>("[data-hero-letter]");
    gsap.fromTo(letters, { y: 26, opacity: 0, rotateX: -90, rotateZ: -3, transformOrigin: "50% 100%" }, {
      y: 0, opacity: 1, rotateX: 0, rotateZ: 0, duration: 0.9, stagger: 0.022,
      ease: "back.out(1.4)", delay: 0.42,
    });
    const handlers = Array.from(letters, (letter, index) => {
      const onEnter = () => gsap.to(letter, {
        y: index % 2 === 0 ? -5 : -2, color: "#f1d999", scale: 1.08,
        duration: 0.2, ease: "power2.out", overwrite: true,
      });
      const onLeave = () => gsap.to(letter, {
        y: 0, color: "#ffffff", scale: 1, duration: 0.26,
        ease: "power2.out", overwrite: true,
      });
      letter.addEventListener("pointerenter", onEnter);
      letter.addEventListener("pointerleave", onLeave);
      return () => {
        letter.removeEventListener("pointerenter", onEnter);
        letter.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => {
      handlers.forEach((cleanup) => cleanup());
    };
  }, { scope: heading });

  return (
    <h1
      ref={heading}
      aria-label={lines.join(" ")}
      className="max-w-full text-balance text-[clamp(2rem,4.8vw,4rem)] font-bold uppercase leading-[1.05] tracking-[-0.035em] sm:max-w-none"
      style={{ fontFamily: "var(--font-headline-brush)", perspective: "800px" }}
      data-hero-protected
    >
      {lines.map((line, lineIndex) => (
        <span key={line} className={`block${lineIndex ? " mt-2 sm:mt-3" : ""}`} aria-hidden="true">
          {Array.from(line).map((character, index) => (
            <span
              key={`${lineIndex}-${index}`}
              data-hero-letter
              className="inline-block"
              aria-hidden="true"
              style={{ whiteSpace: character === " " ? "pre" : undefined }}
            >
              {character === " " ? " " : character}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

type TrailImage = { id: number; src: string; left: number; top: number; width: number; height: number; rotate: number; drift: number };
const MAX_IMAGES = 3;
const LIFETIME_MS = 3200;
const MIN_SPAWN_GAP_MS = 220;
const MIN_SPAWN_DISTANCE_PX = 90;
// Images only appear in the outer band on each side of the hero (left/right edges).
const EDGE_ZONE_RATIO = 0.22;
const SIDE_GAP_PX = 28;
const EDGE_PADDING_PX = 8;

export default function HeroImageTrail() {
  const [images, setImages] = useState<TrailImage[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const timers = new Set<number>();
    let lastSpawnTime = 0;
    let lastSpawnX = -Infinity;
    let lastSpawnY = -Infinity;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      const bounds = hero.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) return;
      const inEdgeZone = x < bounds.width * EDGE_ZONE_RATIO || x > bounds.width * (1 - EDGE_ZONE_RATIO) || y > bounds.height * (1 - EDGE_ZONE_RATIO);
      if (!inEdgeZone) return;

      const moved = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (now - lastSpawnTime < MIN_SPAWN_GAP_MS || moved < MIN_SPAWN_DISTANCE_PX) return;
      lastSpawnTime = now;
      lastSpawnX = x;
      lastSpawnY = y;

      // Card sits right next to the cursor, on the side it is in (left half -> left, right half -> right).
      const width = Math.round(Math.min(300, Math.max(150, bounds.width * 0.2)));
      const height = Math.round(width * 0.62);
      const onLeftHalf = x < bounds.width / 2;
      const rawCenterX = onLeftHalf ? x - SIDE_GAP_PX - width / 2 : x + SIDE_GAP_PX + width / 2;
      const centerX = Math.min(Math.max(rawCenterX, width / 2 + EDGE_PADDING_PX), bounds.width - width / 2 - EDGE_PADDING_PX);
      const centerY = Math.min(Math.max(y, height / 2 + EDGE_PADDING_PX), bounds.height - height / 2 - EDGE_PADDING_PX);

      const id = nextId.current++;
      const image: TrailImage = {
        id,
        src: galleryImages[Math.floor(Math.random() * galleryImages.length)],
        left: centerX,
        top: centerY,
        width,
        height,
        rotate: Math.random() * 6 - 3,
        drift: onLeftHalf ? -16 : 16,
      };
      setImages((current) => [...current.slice(-(MAX_IMAGES - 1)), image]);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        setImages((current) => current.filter((item) => item.id !== id));
      }, LIFETIME_MS);
      timers.add(timer);
    };

    hero.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", handleMove);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {images.map((image) => (
        <div
          key={image.id}
          className="hero-trail-card absolute overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/60"
          style={{ left: image.left, top: image.top, width: image.width, height: image.height, transform: `translate(-50%, -50%) rotate(${image.rotate}deg)`, ["--trail-drift" as string]: `${image.drift}px` }}
        >
          <Image src={image.src} alt="" fill sizes="300px" className="object-cover" />
        </div>
      ))}
      <style jsx>{`
        .hero-trail-card {
          will-change: transform, opacity, filter;
          animation: hero-trail 3.2s cubic-bezier(.33,1,.68,1) both;
        }
        @keyframes hero-trail {
          0% { opacity: 0; scale: .9; filter: blur(10px); }
          30% { opacity: 1; scale: 1; filter: blur(0); }
          68% { opacity: 1; }
          100% { opacity: 0; scale: .97; translate: var(--trail-drift) -12px; filter: blur(6px); }
        }
        @media (prefers-reduced-motion: reduce) { .hero-trail-card { animation: none; } }
      `}</style>
    </div>
  );
}
