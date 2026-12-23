"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CornerDownRight, Settings, X } from "lucide-react";
import { useHealzenic } from "@/context/HealzenicContext";
import { EDITORIAL_EASE } from "@/lib/motion";

const PUBLIC_LINKS = [
  { label: "Open Library", href: "/library" },
  { label: "Baseline Setup", href: "/onboarding" },
  { label: "How it Works", href: "/#how-it-works" },
];

const APP_LINKS = [
  { label: "Checklist", href: "/dashboard" },
  { label: "Recommendations", href: "/recommendations" },
  { label: "Progress", href: "/progress" },
  { label: "Open Library", href: "/library" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user } = useHealzenic();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = user ? APP_LINKS : PUBLIC_LINKS;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#F7F6F2]/85 border-b border-black/[0.06]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-1 text-xl tracking-[-0.03em] text-[#111111]"
        >
          <span className="font-semibold">Healzenic</span>
          <span className="font-serif italic text-[22px] text-[#52525B] transition-colors group-hover:text-[#D92D20]">
            .
          </span>
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/80 px-2 py-1 border border-black/[0.06] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)]">
          {navLinks.map((item) => {
            const isActive =
              item.href !== "/#how-it-works" && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-[#111111] bg-[#F4F4F5]"
                    : "text-[#52525B] hover:text-[#111111]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: User / Auth Actions & Mobile Menu Pill */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <Link
              href="/settings"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#111111] border border-black/[0.08] shadow-xs transition-colors hover:bg-[#F4F4F5]"
            >
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              <span className="capitalize max-w-[140px] truncate">
                {user.name}
              </span>
              <Settings className="h-3.5 w-3.5 text-[#52525B]" />
            </Link>
          ) : (
            <>
              <Link
                href="/auth?mode=login"
                className="hidden sm:inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#52525B] transition-colors hover:text-[#111111]"
              >
                Login
              </Link>

              <Link
                href="/auth?mode=signup"
                className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[#18181B] px-4 py-2 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-[#27272A]"
              >
                <span>Start Check-in</span>
                <CornerDownRight className="h-3.5 w-3.5 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </>
          )}

          {/* Mobile Menu Pill */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex md:hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#111111] border border-black/[0.08] shadow-xs"
          >
            <span>Menu</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 text-[#52525B]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[#52525B]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-black/[0.06] bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F7F6F2]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-black/[0.06]" />
              {user ? (
                <Link
                  href="/settings"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F7F6F2]"
                >
                  Profile &amp; Settings ({user.name})
                </Link>
              ) : (
                <div className="flex items-center gap-2 pt-1">
                  <Link
                    href="/auth?mode=login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-full border border-black/[0.1] px-4 py-2 text-center text-sm font-medium text-[#111111]"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth?mode=signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-full bg-[#18181B] px-4 py-2 text-center text-sm font-medium text-white"
                  >
                    Start Check-in
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
