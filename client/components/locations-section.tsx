"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

type Coordinates = { lat: number; lng: number };

type Location = Coordinates & {
  name: string;
  hours: string;
  image: string;
};

// PLACEHOLDER coordinates and hours. Replace with the real branch details.
const locations: Location[] = [
  { name: "Kera Downtown", hours: "Mon–Sat · 10:00–20:00", lat: 9.0, lng: 38.75, image: "/images/studio.jfif" },
  { name: "Atlas Shala", hours: "Mon–Sat · 10:00–20:00", lat: 9.02, lng: 38.78, image: "/images/studio-2.jfif" },
  { name: "Third Location", hours: "Mon–Sat · 10:00–20:00", lat: 9.05, lng: 38.72, image: "/images/about-hero-2.jfif" },
];

// Rough city driving speed used to estimate travel time.
const AVERAGE_SPEED_KMH = 25;

function distanceKm(from: Coordinates, to: Coordinates) {
  const earthRadiusKm = 6371;
  const toRad = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

export default function LocationsSection() {
  const [userPosition, setUserPosition] = useState<Coordinates | null>(null);
  const [locationStatus, setLocationStatus] = useState<"idle" | "loading" | "error">("idle");

  const findNearest = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }
    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserPosition({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLocationStatus("idle");
      },
      () => setLocationStatus("error"),
      { enableHighAccuracy: false, timeout: 10000 },
    );
  };

  const items = locations
    .map((location) => ({
      ...location,
      km: userPosition ? distanceKm(userPosition, location) : null,
    }))
    .sort((a, b) => (a.km ?? 0) - (b.km ?? 0));

  const nearestName = userPosition ? items[0].name : null;

  return (
    <section
      className="bg-fixed bg-cover bg-center px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      style={{ backgroundImage: "url(/images/locations-bg-gray.jpg)" }}
    >
      <div className="mx-auto max-w-7xl">
        <p
          className="text-lg italic text-white/80 sm:text-xl"
          style={{ fontFamily: "var(--font-serif-italic)" }}
        >
          Kidula Tattoo Studio
        </p>

        <div className="mt-2 flex items-center gap-6">
          <h2 className="shrink-0 text-3xl font-bold uppercase tracking-[0.12em] sm:text-5xl">
            Our Locations
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-[#c6a567]/70" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={findNearest}
            disabled={locationStatus === "loading"}
            className="border-2 border-[#f0cc77] px-6 py-3 text-sm font-semibold uppercase tracking-[0.13em] text-[#f1d999] transition-colors duration-300 hover:bg-[#c6a567] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d999] disabled:opacity-60"
          >
            {locationStatus === "loading" ? "Finding..." : "Find nearest to me"}
          </button>
          {locationStatus === "error" && (
            <p className="text-sm text-white/70">Location access was blocked or unavailable.</p>
          )}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((location) => {
            const isNearest = location.name === nearestName;
            return (
              <motion.article
                key={location.name}
                layout
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="group"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={location.image}
                    alt={`${location.name} studio`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {isNearest && (
                    <span className="absolute left-3 top-3 bg-[#c6a567] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-black">
                      Nearest to you
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold uppercase tracking-[0.12em] sm:text-2xl">
                  {location.name}
                </h3>
                <p
                  className="mt-1 text-lg italic text-white/80"
                  style={{ fontFamily: "var(--font-serif-italic)" }}
                >
                  {location.hours}
                </p>
                {location.km !== null && (
                  <p className="mt-2 text-sm text-[#e6c987]">
                    {location.km.toFixed(1)} km · about {Math.max(1, Math.round((location.km / AVERAGE_SPEED_KMH) * 60))} min drive
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
