import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import HeroImageTrail, { AnimatedHeroHeadline } from "@/components/hero-interactions";
import { ScrollParallax } from "@/components/scroll-parallax";
import { HeroTilt } from "@/components/hero-tilt";
import LocationsSection from "@/components/locations-section";
import MissionSection from "@/components/mission-section";
import BlogSection from "@/components/blog-section";
import FaqSection from "@/components/faq-section";
import ArtistAboutSection from "@/components/artist-about-section";
import { HomeNavbar } from "@/components/Navbar";
import Gallery from "@/components/gallery-preview";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero */}
      <section id="home-hero" className="relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-black">
        <ScrollParallax className="absolute inset-0" distance={120} zoom={1.12}>
          <HeroTilt className="absolute inset-0" innerClassName="absolute inset-0 scale-[1.03]" strength={2} windowTracking>
            <Image
              src="/images/studio-hero-wide.png"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover object-center"
            />
          </HeroTilt>
        </ScrollParallax>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/25"
        />

        <HeroImageTrail />

        <ScrollParallax className="relative z-30 w-full" distance={-180} fade>
        <div className="mx-auto flex w-full max-w-[100rem] -translate-y-12 flex-col sm:-translate-y-16 items-center px-5 py-10 text-center text-white sm:px-8 sm:py-12">
          <div data-hero-protected className="-translate-y-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 sm:-translate-y-5">
            <HeroTilt className="mb-4 sm:mb-5">
              <Image
                src="/images/tatoo_logo.png"
                alt="Kidula Tattoo Studio lion emblem"
                width={360}
                height={360}
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 320px, 360px"
                className="size-56 object-contain motion-safe:animate-[logo-focus_1.8s_cubic-bezier(.22,1,.36,1)_both] sm:size-80 lg:size-[22.5rem]"
              />
            </HeroTilt>
          </div>

          <AnimatedHeroHeadline />

          <div data-hero-protected className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:delay-300 mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2">
            <Link
              href="/artists"
              className="inline-flex min-h-[4.5rem] items-center justify-center border-2 border-[#f0cc77] bg-black/45 px-7 py-5 text-base font-semibold uppercase tracking-[0.13em] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition-[transform,background-color,color,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#ffe7aa] hover:bg-[#c6a567] hover:text-black hover:shadow-[0_12px_30px_rgba(198,165,103,0.32)] active:translate-y-0 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d999] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-lg"
            >
              Meet the Artists
            </Link>
            <Link
              href="/appointment"
              className="inline-flex min-h-[4.5rem] items-center justify-center border-2 border-[#f0cc77] bg-[#c6a567]/15 px-7 py-5 text-base font-semibold uppercase tracking-[0.13em] text-white shadow-[0_0_0_1px_rgba(198,165,103,0.25)] transition-[transform,background-color,color,border-color,box-shadow] duration-300 hover:scale-[1.05] hover:rotate-1 hover:border-white hover:bg-white hover:text-black hover:shadow-[0_0_32px_rgba(241,217,153,0.42)] active:scale-100 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d999] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-lg"
            >
              Walk-in Tattoos
            </Link>
          </div>
        </div>
        </ScrollParallax>
      </section>

      <HomeNavbar />

      {/* Our Mission */}
      <MissionSection />

      {/* About the Artist */}
      <ArtistAboutSection />

      {/* Our Locations */}
      <LocationsSection />

      {/* Gallery Carousel */}
      <section className="bg-black py-12 text-white sm:py-20">
        <Gallery />

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="group relative inline-flex items-center gap-3 overflow-hidden border-2 border-[#c6a567] px-9 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:text-black sm:text-base"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#f1d999] to-[#c6a567] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
            <span className="relative">View Full Gallery</span>
            <ArrowRight className="relative h-5 w-5 transition-transform duration-500 ease-out group-hover:translate-x-2" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* Blog */}
      <BlogSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
