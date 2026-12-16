import localFont from "next/font/local";
import { PT_Serif, Arvo } from "next/font/google";

export const melindaFont = localFont({
  src: "../fonts/MalindaScript.otf",
  weight: "700",
  display: "swap",
  // O arquivo tem quase 2 MB: sem preload ele não disputa banda com o LCP do topo.
  preload: false,
  variable: "--font-script",
});

export const ptSerif = PT_Serif({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export const arvo = Arvo({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});
