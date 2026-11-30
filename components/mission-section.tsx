import Image from "next/image";
import Link from "next/link";

export default function MissionSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3">
      {/* Left: light panel with text */}
      <div className="relative flex min-h-[28rem] items-center overflow-hidden bg-[#e9e9e9] px-6 py-16 sm:px-10 lg:px-14">
        <Image
          src="/images/studio-2.jfif"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover grayscale"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-white/85" />

        <div className="relative max-w-xl">
          <p
            className="text-lg italic text-neutral-700 sm:text-xl"
            style={{ fontFamily: "var(--font-serif-italic)" }}
          >
            Our Mission
          </p>
          <h2 className="mt-3 text-3xl font-bold uppercase leading-[1.1] tracking-[0.01em] text-neutral-950 sm:text-4xl lg:text-5xl">
            Respecting tradition, creating for you.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-neutral-700 sm:text-lg">
            Kidula Tattoo Studio draws on a long history of tattooing and pairs it with modern craft.
            Every piece is designed around the person who will wear it.
          </p>
          <Link
            href="/about-us"
            className="mt-8 inline-flex min-h-14 items-center gap-3 bg-black px-8 py-4 text-sm font-semibold uppercase tracking-[0.13em] text-[#f0cc77] transition-colors duration-300 hover:bg-[#c6a567] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d999] focus-visible:ring-offset-2"
          >
            Our Story <span aria-hidden="true">›</span>
          </Link>
        </div>
      </div>

      {/* Middle: photo */}
      <div className="relative min-h-[28rem]">
        <Image
          src="/images/about-hero-2.jfif"
          alt="Tattoo studio workspace"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      {/* Right: dark panel with logo and text */}
      <div className="flex flex-col items-center justify-center bg-[#222222] px-6 py-16 text-center text-white sm:px-10">
        <Image
          src="/images/tatoo_logo.png"
          alt="Kidula Tattoo Studio logo"
          width={360}
          height={360}
          sizes="160px"
          className="size-40 object-contain"
        />
        <h2 className="mt-8 text-2xl font-bold uppercase tracking-[0.06em] sm:text-3xl">
          Professional Tattooing
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
          Kidula Tattoo Studio is built on one idea: every tattoo should be made for the person who
          wears it. Our artists combine classic technique with modern design to create custom work
          that lasts.
        </p>
      </div>
    </section>
  );
}
