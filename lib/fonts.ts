import { DM_Mono, DM_Sans, Host_Grotesk } from "next/font/google";

export const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const fontVariables = [hostGrotesk, dmSans, dmMono]
  .map((font) => font.variable)
  .join(" ");
