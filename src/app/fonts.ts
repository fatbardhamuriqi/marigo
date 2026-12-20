import { Cormorant_Garamond, DM_Sans } from "next/font/google";

// Provisional brand typefaces (Design System v0.1). The `latin` subset covers
// Albanian ë/ç (U+00EB, U+00E7); `latin-ext` covers names from neighbouring languages.
// Shared by the site's and the lab's root layouts.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  fallback: ["system-ui", "Helvetica", "Arial", "sans-serif"],
});

export const fontVariables = `${cormorant.variable} ${dmSans.variable}`;
