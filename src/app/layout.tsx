import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { HealzenicProvider } from "@/context/HealzenicContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Healzenic — Tracker-Free Longevity & Peak Performance",
  description:
    "Open-source daily health checklists, science-backed protein & carb targets, lifestyle-based gym & yoga guidance, and an open research library—no smartwatch required.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F2] text-[#111111] selection:bg-[#111111] selection:text-[#F7F6F2]">
        <MotionProvider>
          <HealzenicProvider>{children}</HealzenicProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
