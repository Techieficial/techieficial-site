import localFont from "next/font/local";

// Self-hosted variable fonts (latin subset, OFL licence in app/fonts/), so builds never depend on Google Fonts.
export const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "optional",
});

export const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-var.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "optional",
});
