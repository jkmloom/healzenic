"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CornerDownRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplitActionButton } from "@/components/ActionButtons";
import { ResearchCard } from "@/components/ResearchCard";
import { LIBRARY_ARTICLES } from "@/data/library";
import { EDITORIAL_EASE, fadeUp, staggerContainer } from "@/lib/motion";

const PILLARS = [
  {
    step: "01",
    tag: "Baseline",
    title: "Quick Baseline Profile",
    description:
      "Enter height, weight, diet category (Non-Veg, Veg, or Vegan), and lifestyle once—no wearable pairing required.",
    image: "/images/botanical-light.jpg",
    href: "/onboarding",
  },
  {
    step: "02",
    tag: "Daily Habit",
    title: "60-Second Daily Checklist",
    description:
      "Log sleep regularity, hydration, protein/carb adherence, yoga, and smoke-free streaks with occasional quick check-ins.",
    image: "/images/cellular-bone.jpg",
    href: "/auth?mode=signup",
  },
  {
    step: "03",
    tag: "Intelligence",
    title: "Macros, Gym Verdict & Comparisons",
    description:
      "Get tailored protein & carb targets, a lifestyle-based gym & yoga plan, and month-over-month or year-over-year progress.",
    image: "/images/neural-light.jpg",
    href: "/library/bmi-and-waist-to-height",
  },
];

export default function HomePage() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const amount = direction === "left" ? -380 : 380;
    carouselRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (Whenevr® Editorial Style) */}
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 lg:px-8 lg:pt-20">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div variants={fadeUp} className="inline-flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-[#52525B] border border-black/[0.07] shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                Open Source · Zero Fitness Trackers
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#111111]"
            >
              Daily habits to help you age{" "}
              <span className="font-serif italic font-normal">slower.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#52525B]"
            >
              No expensive smartwatch or noisy budget band required. Log a
              60-second daily checklist, get science-backed protein, carb, gym,
              and yoga guidance, and inspect every formula in our public Open
              Library.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/auth?mode=signup"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#18181B] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-all hover:bg-[#27272A]"
              >
                <span>Start Your Check-in</span>
                <CornerDownRight className="h-3.5 w-3.5 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <SplitActionButton
                href="/library"
                label="Explore Open Library"
                variant="crimson"
                icon="arrow-up-right"
              />
            </motion.div>
          </motion.div>

          {/* Featured Horizontal Split Card (Reference 1 Top Card) */}
          <motion.div
            id="philosophy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
            className="mt-14"
          >
            <Link
              href="/library/mifflin-st-jeor-tdee"
              className="group editorial-card editorial-card-hover grid overflow-hidden rounded-2xl md:grid-cols-12"
            >
              {/* Left 45%: Soft-edged visual melting into white */}
              <div className="relative min-h-[240px] md:col-span-5 md:min-h-[320px] bg-white overflow-hidden">
                <Image
                  src="/images/hero-silhouette.jpg"
                  alt="Minimalist monochrome motion silhouette"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover object-center fade-right-white transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>

              {/* Right 55%: Editorial Content */}
              <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-7 bg-white">
                <div>
                  <span className="inline-block rounded-full bg-[#F4F4F5] px-3 py-1 text-[11px] font-medium text-[#52525B] border border-black/[0.05]">
                    Philosophy
                  </span>
                  <h2 className="mt-5 text-2xl sm:text-[28px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#111111]">
                    Why Good-Enough Clinical Signal Beats Cheap Wearable Noise
                  </h2>
                  <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#52525B]">
                    Most people can&apos;t afford clinical-grade wearables—and
                    affordable bands routinely misreport calories, sleep stages,
                    and heart rate. Healzenic pairs a 60-second daily checklist
                    with validated equations like Mifflin-St Jeor and WHtR.
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between pt-4 border-t border-black/[0.05]">
                  <span className="font-mono text-xs text-[#52525B]">
                    • 5 min read · State Hackathon Revival
                  </span>
                  <span className="font-serif italic text-lg text-[#111111]">
                    by Healzenic
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* 3-Column Pillar Cards (Reference 1 Bottom Row) */}
          <motion.div
            id="how-it-works"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-6 grid gap-6 md:grid-cols-3"
          >
            {PILLARS.map((pillar) => (
              <motion.div key={pillar.title} variants={fadeUp}>
                <Link
                  href={pillar.href}
                  className="group editorial-card editorial-card-hover flex h-full flex-col overflow-hidden rounded-2xl bg-white"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-white">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover fade-bottom-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#111111] backdrop-blur-md border border-black/[0.06]">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-2">
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[#A1A1AA]">
                        STEP {pillar.step}
                      </span>
                      <h3 className="mt-1 text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[#111111]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#52525B]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Open Library Research Carousel Section (Reference 2 SUPERMOON Style) */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                No Login Required · Transparent Science
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#111111]">
                Open Library
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <SplitActionButton
                href="/library"
                label="View All"
                variant="crimson"
                icon="arrow-up-right"
              />
              <button
                type="button"
                onClick={() => scrollCarousel("left")}
                aria-label="Scroll research left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white text-[#111111] transition-colors hover:bg-[#F4F4F5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("right")}
                aria-label="Scroll research right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white text-[#111111] transition-colors hover:bg-[#F4F4F5]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="my-6 h-px w-full bg-black/[0.08]" />

          <div
            ref={carouselRef}
            className="no-scrollbar flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          >
            {LIBRARY_ARTICLES.map((article) => (
              <div
                key={article.slug}
                className="w-[85vw] shrink-0 snap-start sm:w-[340px] lg:w-[360px]"
              >
                <ResearchCard article={article} className="h-full" />
              </div>
            ))}
          </div>
        </section>

        {/* Open-Source Banner (From 03-pages-and-tech-stack.md) */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="editorial-card flex flex-col justify-between gap-6 rounded-2xl bg-white p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-3 py-1 font-mono text-[11px] font-medium text-[#52525B]">
                Open Source · State Hackathon Revival (4th Place)
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#111111]">
                Built in the open,{" "}
                <span className="font-serif italic font-normal">
                  auditable by everyone.
                </span>
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525B]">
                Health guidance should never be a black box. Every equation,
                macro target, and lifestyle threshold is open-sourced under MIT
                so researchers, nutritionists, and contributors can inspect and
                improve it.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <SplitActionButton
                href="/onboarding"
                label="Try Baseline Setup"
                variant="dark"
                icon="corner-down-right"
              />
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 text-[13px] font-medium text-[#111111] transition-colors hover:bg-[#F7F6F2]"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
