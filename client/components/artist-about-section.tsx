"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

// PLACEHOLDER copy, years, numbers and photo. Replace with Kidus's real biography and details.
const artist = {
  name: "Kidus",
  photo: "/images/artists/alem.jpg",
  stats: [
    { value: 12, suffix: "+", label: "Years tattooing" },
    { value: 2500, suffix: "+", label: "Tattoos completed" },
    { value: 98, suffix: "%", label: "Returning clients" },
  ],
  biography:
    "Kidus is a custom tattoo artist who believes every piece should tell the story of the person who wears it. He starts with a conversation, shapes the design around that story, and brings it to skin with careful linework and considered shading.",
  experience: [
    { years: "2021 – Present", role: "Lead Artist", place: "Kidula Tattoo Studio" },
    { years: "2016 – 2021", role: "Senior Artist", place: "Previous studio placeholder" },
    { years: "2013 – 2016", role: "Apprentice & Artist", place: "Early career placeholder" },
  ],
  specialties: ["Fine Line", "Traditional", "Custom Lettering", "Black & Grey", "Realism", "Cover-ups"],
};

const tabs = [
  { id: "bio", label: "Biography" },
  { id: "exp", label: "Experience" },
  { id: "style", label: "Specialties" },
  { id: "contact", label: "Contact" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const bodyText = "text-sm font-light leading-7 text-white/55";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

function TabContent({ tab }: { tab: TabId }) {
  if (tab === "bio") {
    return <p className={bodyText}>{artist.biography}</p>;
  }

  if (tab === "exp") {
    return (
      <ul className="space-y-5">
        {artist.experience.map((item, index) => (
          <motion.li
            key={item.years}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="border-l border-white/25 pl-4"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/45">{item.years}</p>
            <p className="mt-1 text-sm font-light text-white/85">{item.role}</p>
            <p className="text-xs font-light text-white/45">{item.place}</p>
          </motion.li>
        ))}
      </ul>
    );
  }

  if (tab === "style") {
    return (
      <div className="flex flex-wrap gap-2">
        {artist.specialties.map((style, index) => (
          <motion.span
            key={style}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05 + index * 0.06, ease: [0.34, 1.56, 0.64, 1] }}
            className="border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/65 transition-colors duration-300 hover:border-white hover:text-white"
          >
            {style}
          </motion.span>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className={bodyText}>
        Ready to design your piece with {artist.name}? Start with a booking request and describe your idea.
      </p>
      <Link
        href="/appointment"
        className="group inline-flex items-center gap-3 border border-white/30 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
      >
        Book with {artist.name}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export default function ArtistAboutSection() {
  const [tab, setTab] = useState<TabId>("bio");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [140, -140]);
  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0c0c0c] px-6 py-24 text-white sm:py-32 lg:px-12"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* Watermark name that drifts with scroll */}
      <motion.div
        aria-hidden="true"
        style={{ y: watermarkY, fontFamily: "var(--font-condensed)" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center text-[30vw] leading-none text-white/[0.03]"
      >
        {artist.name.toUpperCase()}
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading: sits over the top-left of the photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 lg:-mb-20 lg:ml-[26%]"
        >
          <p className="text-4xl text-white/90 sm:text-5xl" style={{ fontFamily: "var(--font-serif-italic)" }}>
            About
          </p>
          <h2 className="-mt-3 text-[clamp(3.5rem,8vw,7rem)] font-light leading-none tracking-[-0.02em] text-white/85">
            {artist.name}
          </h2>
        </motion.div>

        <div className="relative grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sidebar */}
          <nav aria-label="About the artist sections" className="relative z-10 lg:col-span-3 lg:pt-24">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 lg:flex-col lg:gap-y-3">
              {tabs.map((item) => {
                const isActive = tab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setTab(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${isActive ? "text-white underline underline-offset-8 decoration-white" : "text-white/45 hover:text-white"}`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Photo */}
          <motion.div style={{ y: imageY }} className="relative lg:col-span-6 lg:col-start-4">
            <div className="relative aspect-[4/3] overflow-hidden">
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={artist.photo}
                  alt={`${artist.name} at work`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text beside the photo */}
          <div className="relative z-10 lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:self-end lg:pb-4">
            <div className="min-h-[10rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TabContent tab={tab} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-14 flex justify-center">
          <Link
            href="/artists"
            className="inline-flex items-center rounded-full bg-white/10 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
          >
            Discover more about {artist.name}
          </Link>
        </div>

        {/* Stats */}
        <div className="relative z-10 mt-24 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          {artist.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[clamp(2.5rem,4.5vw,4rem)] font-light leading-none text-white/90">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-white/45">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
