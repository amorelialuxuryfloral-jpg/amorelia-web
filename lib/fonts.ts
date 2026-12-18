/**
 * Self-hosted fonts via next/font (no render-blocking Google Fonts request).
 * Same 4 families as the SPA; exposed as CSS variables consumed by
 * tailwind.config.ts (font-display / font-body / font-title-retro /
 * font-subtitle-script). Shared by BOTH root layouts (EN + /es).
 */
import { Playfair_Display, Raleway, Allura } from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Prueba «Editorial cálida» (Diego, 17-dic-2026): Raleway para textos.
export const lato = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-lato",
  display: "swap",
});

// Allura reemplaza a Great Vibes como cursiva.
export const greatVibes = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const fontClassNames = () =>
  `${playfair.variable} ${lato.variable} ${greatVibes.variable}`;
