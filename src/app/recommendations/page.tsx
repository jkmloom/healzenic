"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BreathingPacer } from "@/components/BreathingPacer";
import { useHealzenic } from "@/context/HealzenicContext";
import type { DietPreference } from "@/lib/calculations";
import { EDITORIAL_EASE, fadeUp, staggerContainer } from "@/lib/motion";

const DIET_MEALS: Record<
  DietPreference,
  { title: string; items: string[]; note?: string }
> = {
  "non-veg": {
    title: "Non-Veg Staples",
    items: [
      "Whole eggs & egg whites with sautéed greens and whole-grain toast",
      "Fatty fish (salmon, mackerel, sardines) 2–3x/wk for EPA/DHA omega-3s",
      "Lean poultry with quinoa or brown rice and steamed cruciferous veg",
      "Plain Greek yogurt / curd with berries and walnuts",
    ],
  },
  veg: {
    title: "Vegetarian Staples",
    items: [
      "Low-fat paneer or Greek yogurt/hung curd paired with roasted chickpeas",
      "Tofu or soy-chunk stir-fry with bell peppers and millet",
      "Lentil (dal) + whole-grain pairing for complete amino acid coverage",
      "Chia, pumpkin seeds, and soaked almonds for magnesium & fats",
    ],
  },
  vegan: {
    title: "Vegan Staples",
    items: [
      "Firm tofu, tempeh, or seitan bowl with quinoa, edamame & greens",
      "Sprouted moong / chickpea salad with tahini-lemon dressing",
      "Red lentil & vegetable stew with whole-grain sourdough or oats",
      "Hemp seeds, flaxseed & walnuts for plant-based ALA omega-3s",
    ],
    note: "Vegan Micronutrient Watchlist: Supplement Vitamin B12, Algae DHA/EPA, Vitamin D3, and pair Iron-rich legumes with Vitamin C.",
  },
};

const YOGA_SEQUENCE = [
  {
    pose: "Cat–Cow (Marjaryasana–Bitilasana)",
    duration: "2 min",
    benefit: "Thoracic spine decompression",
  },
  {
    pose: "Downward Dog to Low Lunge",
    duration: "4 min",
    benefit: "Hip flexor & hamstring release",
  },
  {
    pose: "Bridge Pose (Setu Bandhasana)",
    duration: "3 min",
    benefit: "Glute & posterior chain balance",
  },
  {
    pose: "Tree Pose / Single-Leg Balance",
    duration: "2 min",
    benefit: "Proprioception & fall prevention",
  },
];

export default function RecommendationsPage() {
  const { baseline, metrics, dailyLog, updateBaseline } = useHealzenic();
  const [trainingDay, setTrainingDay] = useState(false);

  const displayCarbs = trainingDay
    ? Math.round(metrics.carbGrams * 1.15)
    : metrics.carbGrams;
  const displayTdee = trainingDay ? metrics.tdee + 220 : metrics.tdee;
  const fatGrams = Math.round((displayTdee * 0.27) / 9);
  const mealPlan = DIET_MEALS[baseline.diet];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5 pb-8 border-b border-black/[0.08] md:flex-row md:items-end md:justify-between"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
              Personalized Protocol · {baseline.goal}
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Your daily{" "}
              <span className="font-serif italic font-normal">blueprint.</span>
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525B]">
              Calibrated to your {baseline.weightKg}kg baseline and{" "}
              {baseline.lifestyle} schedule for peak cognition, strength, and
              age elongation.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#FAF9F6]"
            >
              <span>Recalibrate Baseline</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Nutrition Sheet (Editorial Split with Organic Visual) */}
        <section className="mt-10 editorial-card overflow-hidden rounded-2xl bg-white">
          <div className="grid md:grid-cols-12">
            {/* Left subtle visual strip */}
            <div className="relative min-h-[180px] md:col-span-4 bg-white overflow-hidden">
              <Image
                src="/images/botanical-light.jpg"
                alt="Minimalist botanical nutrition texture"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover fade-right-white"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#111111] backdrop-blur-md border border-black/[0.06]">
                Nutrition
              </span>
            </div>

            {/* Right Content */}
            <div className="p-6 sm:p-9 md:col-span-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-black/[0.07]">
                <div>
                  <h2 className="text-xl font-medium tracking-[-0.02em] text-[#111111]">
                    Macronutrient Targets
                  </h2>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTrainingDay((t) => !t)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors border ${
                        trainingDay
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-black/[0.1] bg-[#FAF9F6] text-[#52525B] hover:text-[#111111]"
                      }`}
                    >
                      <span>{trainingDay ? "Training Day (+15% Carbs)" : "Rest Day Baseline"}</span>
                    </button>
                  </div>
                </div>

                {/* Diet Switcher */}
                <div className="inline-grid grid-cols-3 rounded-xl bg-[#F4F4F5] p-1">
                  {(["non-veg", "veg", "vegan"] as const).map((option) => {
                    const active = baseline.diet === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => updateBaseline({ diet: option })}
                        className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                          active ? "text-[#111111]" : "text-[#71717A]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="rec-diet-pill"
                            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 rounded-lg bg-white shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Typographic Macro Numbers */}
              <div className="grid grid-cols-2 gap-6 py-6 border-b border-black/[0.07] sm:grid-cols-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Protein
                  </p>
                  <p className="mt-1 text-3xl font-medium tracking-[-0.03em] text-[#111111]">
                    {metrics.proteinGrams}
                    <span className="ml-0.5 text-sm font-normal text-[#71717A]">
                      g
                    </span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Carbs
                  </p>
                  <p className="mt-1 text-3xl font-medium tracking-[-0.03em] text-[#111111]">
                    {displayCarbs}
                    <span className="ml-0.5 text-sm font-normal text-[#71717A]">
                      g
                    </span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Fats
                  </p>
                  <p className="mt-1 text-3xl font-medium tracking-[-0.03em] text-[#111111]">
                    {fatGrams}
                    <span className="ml-0.5 text-sm font-normal text-[#71717A]">
                      g
                    </span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Energy
                  </p>
                  <p className="mt-1 text-3xl font-medium tracking-[-0.03em] text-[#111111]">
                    {displayTdee}
                    <span className="ml-1 text-xs font-normal text-[#71717A]">
                      kcal
                    </span>
                  </p>
                </div>
              </div>

              {/* Meal Staples */}
              <div className="pt-6">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  {mealPlan.title}
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {mealPlan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#52525B]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#111111]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {mealPlan.note && (
                  <p className="mt-4 border-l-2 border-[#D92D20] pl-3.5 text-xs leading-relaxed text-[#52525B]">
                    {mealPlan.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom 2-Column Editorial Split: Gym Verdict + Yoga & Breathwork */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Movement & Gym Advisor */}
          <section className="editorial-card flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.07]">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  Movement &amp; Gym Advisor
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#111111]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      metrics.gymNeeded ? "bg-[#D92D20]" : "bg-[#16A34A]"
                    }`}
                  />
                  {metrics.gymNeeded ? "Gym Recommended" : "No Gym Needed"}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-medium leading-snug tracking-[-0.02em] text-[#111111]">
                {metrics.gymVerdict}
              </h3>

              <div className="mt-6 divide-y divide-black/[0.06] border-t border-black/[0.06]">
                {baseline.wantsGym ? (
                  <>
                    <div className="py-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Mon / Wed / Fri · 45 min
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[#111111]">
                        Full-Body Resistance
                      </p>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        Squat or leg press, horizontal push/pull, hip hinge, and
                        core stability.
                      </p>
                    </div>
                    <div className="py-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Tue / Thu · 30–40 min
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[#111111]">
                        Zone 2 Aerobic Base
                      </p>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        Conversational-pace incline walk, cycling, or rowing for
                        mitochondrial health.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="py-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        3x / Week · 25 min
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[#111111]">
                        Zero-Equipment Bodyweight
                      </p>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        Push-ups, split squats, glute bridges, band/towel rows,
                        and planks.
                      </p>
                    </div>
                    <div className="py-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Daily · 30 min
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[#111111]">
                        Post-Meal Brisk Walk
                      </p>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        Improves glucose disposal and builds Zone 2 endurance
                        without a gym.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.06] flex justify-end">
              <Link
                href="/library/gym-necessity-and-yoga"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#111111]"
              >
                <span>Open Library Rationale</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* Yoga & Breathwork */}
          <section className="editorial-card flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.07]">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  Yoga &amp; Breathwork
                </span>
                <span className="font-mono text-xs text-[#111111]">
                  15 min / day
                </span>
              </div>

              {dailyLog.stressLevel >= 4 && (
                <p className="mt-4 border-l-2 border-[#D92D20] pl-3.5 text-xs text-[#52525B]">
                  Stress rating is{" "}
                  <strong className="font-mono text-[#111111]">
                    {dailyLog.stressLevel}/5
                  </strong>{" "}
                  today—prioritize slow nasal breathing tonight.
                </p>
              )}

              <div className="mt-4 divide-y divide-black/[0.06]">
                {YOGA_SEQUENCE.map((item) => (
                  <div
                    key={item.pose}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="text-[13.5px] font-medium text-[#111111]">
                        {item.pose}
                      </p>
                      <p className="text-xs text-[#71717A]">{item.benefit}</p>
                    </div>
                    <span className="font-mono text-xs text-[#A1A1AA]">
                      {item.duration}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.07]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Pranayama · Interactive Pacer
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  <strong className="text-[#111111]">Morning:</strong> Box
                  Breathing (4-4-4-4) for focus.{" "}
                  <strong className="text-[#111111]">Evening:</strong> Gentle
                  Nadi Shodhana without forceful retention.
                </p>
                <BreathingPacer />
              </div>
            </div>

            <p className="mt-5 text-[11px] text-[#A1A1AA]">
              Skip breath retention if hypertensive or pregnant.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
