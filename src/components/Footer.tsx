import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-black/[0.07] bg-[#F7F6F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1 text-lg tracking-[-0.03em] text-[#111111]"
            >
              <span className="font-semibold">Healzenic</span>
              <span className="font-serif italic text-xl text-[#52525B]">.</span>
            </Link>
            <p className="mt-2.5 text-xs leading-relaxed text-[#52525B]">
              Open-source longevity &amp; peak-performance companion. Built to
              deliver reliable health guidance without expensive or inaccurate
              wearables.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#A1A1AA]">
              Origin: 4th Place · State-Level Hackathon Revival
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 text-xs">
            <div>
              <p className="font-medium text-[#111111]">Platform</p>
              <ul className="mt-3 space-y-2 text-[#52525B]">
                <li>
                  <Link href="/" className="hover:text-[#111111] transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth?mode=signup"
                    className="hover:text-[#111111] transition-colors"
                  >
                    Daily Check-in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth?mode=login"
                    className="hover:text-[#111111] transition-colors"
                  >
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-[#111111]">Open Library</p>
              <ul className="mt-3 space-y-2 text-[#52525B]">
                <li>
                  <Link
                    href="/library"
                    className="hover:text-[#111111] transition-colors"
                  >
                    All Research
                  </Link>
                </li>
                <li>
                  <Link
                    href="/library/protein-carbs-longevity"
                    className="hover:text-[#111111] transition-colors"
                  >
                    Protein &amp; Carbs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/library/gym-necessity-and-yoga"
                    className="hover:text-[#111111] transition-colors"
                  >
                    Gym &amp; Yoga Logic
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-[#111111]">Transparency</p>
              <ul className="mt-3 space-y-2 text-[#52525B]">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors"
                  >
                    <span>Open Source</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/library#methodology"
                    className="hover:text-[#111111] transition-colors"
                  >
                    Limitations
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/[0.06] pt-6 text-[11px] text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Educational &amp; wellness companion only — not a medical diagnostic
            tool.
          </p>
          <p className="font-mono">MIT License · Open Library (No Login Required)</p>
        </div>
      </div>
    </footer>
  );
}
