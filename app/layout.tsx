import type { Metadata } from "next";
import { Bebas_Neue, Geist, Geist_Mono, Libre_Baskerville, Permanent_Marker } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import TattooCursor from "@/components/tattoo-cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const condensedFont = Bebas_Neue({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: "400",
});

const serifItalicFont = Libre_Baskerville({
  variable: "--font-serif-italic",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const headlineFont = Permanent_Marker({
  variable: "--font-headline-brush",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Tattoo Studio - Custom Ink & Art",
  description: "Custom tattoos designed with intention and crafted by professional artists.",
};

const themeInitScript = `
  (function() {
    try {
      var savedTheme = localStorage.getItem('theme');
      var isDark = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) || (savedTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${headlineFont.variable} ${serifItalicFont.variable} ${condensedFont.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col w-full overflow-x-hidden bg-background text-foreground transition-colors duration-150">
        <ThemeProvider>
          <TooltipProvider>
            <Navbar />
            <TattooCursor />
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
