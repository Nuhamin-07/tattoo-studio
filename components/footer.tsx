import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";

// Social links are placeholders until the real handles are provided.
const socials = [
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "X", href: "#", Icon: FaXTwitter },
  { label: "YouTube", href: "#", Icon: FaYoutube },
  { label: "Instagram", href: "#", Icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="text-white">
      {/* Social band */}
      <div className="bg-[#ffbc42]">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-4 py-14 sm:gap-12 sm:py-16">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full text-black transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-black hover:text-[#ffbc42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black sm:h-14 sm:w-14"
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Brand and legal band */}
      <div className="bg-[#0a0a0a]">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/tatoo_logo.png"
              alt=""
              width={360}
              height={360}
              sizes="48px"
              className="size-12 object-contain"
            />
            <p className="text-xl font-semibold uppercase tracking-[0.12em] text-[#f1d999] sm:text-2xl">
              Kidula Tattoo Studio
            </p>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-white/80 sm:text-sm">
            © 2026 Kidula Tattoo Studio. All rights reserved.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.18em] text-white/60 sm:text-sm">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#f1d999]">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms" className="transition-colors hover:text-[#f1d999]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
