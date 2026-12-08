import type { Metadata, Viewport } from "next";
import { Jost, Style_Script, IBM_Plex_Mono, Gloock, Poppins, Montserrat, Raleway } from "next/font/google";
import localFont from "next/font/local";
import { EVENT } from "@/lib/ondine/event";
import "./globals.css";

const display = localFont({ src: "./fonts/AriensNobela.otf", variable: "--font-display", display: "swap" });
// Banner lockup: Edwardian Script ITC for the "D", Regale for "Diamond Fest" and the year, Montserrat for the dates.
const edwardian = localFont({ src: "./fonts/EdwardianScriptITC.ttf", variable: "--font-edwardian", display: "swap" });
const regale = localFont({ src: "./fonts/Regale.otf", variable: "--font-regale", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-montserrat", display: "swap" });
const script = Style_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" });
// Offer poster extras: Gloock supplies the "₹" Ariens Nobela lacks; Poppins sets the small print and "FLAT".
const posterSerif = Gloock({ subsets: ["latin-ext"], weight: "400", variable: "--font-poster-serif", display: "swap", preload: false });
const posterSans = Poppins({ subsets: ["latin"], weight: ["300", "500", "600", "700"], variable: "--font-poster-sans", display: "swap", preload: false });
// Offer cards, font for font as set in front.psd: Midland Luxury Bold for the % figures, Awaken for
// "100% / Exchange on" and "off / Per carat", Against for "₹20,000", Raleway Medium for the captions.
const midland = localFont({ src: "./fonts/MidlandLuxury-Bold.otf", variable: "--font-midland", display: "swap", preload: false });
const awaken = localFont({ src: "./fonts/Awaken.otf", variable: "--font-awaken", display: "swap", preload: false });
const against = localFont({ src: "./fonts/Against.otf", variable: "--font-against", display: "swap", preload: false });
const raleway = Raleway({ subsets: ["latin"], weight: "500", variable: "--font-raleway", display: "swap", preload: false });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: `${EVENT.name} ${EVENT.year} · ${EVENT.dateLabel} | D. Harris Nadar Diamonds & Jewellery`,
  description: `${EVENT.dateLabel}: ${EVENT.leadOffer}. ${EVENT.tagline}. Reserve a showroom visit at ${EVENT.venue}, Nagercoil.`,
};

export const viewport: Viewport = {
  themeColor: "#221a52",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable} ${mono.variable} ${posterSerif.variable} ${posterSans.variable} ${edwardian.variable} ${regale.variable} ${montserrat.variable} ${midland.variable} ${awaken.variable} ${against.variable} ${raleway.variable}`}>
      <body>{children}</body>
    </html>
  );
}
