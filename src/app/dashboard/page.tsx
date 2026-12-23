"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplitActionButton } from "@/components/ActionButtons";
import {
  useHealzenic,
  type OccasionalCheckin,
} from "@/context/HealzenicContext";

const WEEK_DAYS = [
  { short: "Mon", emoji: "🔥" },
  { short: "Tue", emoji: "⚡" },
  { short: "Wed", emoji: "🌿" },
  { short: "Thu", emoji: "💧" },
  { short: "Fri", emoji: "🧠" },
  { short: "Sat", emoji: "🧘" },
  { short: "Sun", emoji: "☀️" },
] as const;
import { EDITORIAL_EASE, fadeUp, staggerContainer } from "@/lib/motion";

function getMomentumCopy(pct: number) {
  if (pct === 100) return "Full protocol locked in today — longevity compounding.";
  if (pct >= 75) return "Strong momentum — just a few habits left to close the day.";
  if (pct >= 40) return "Solid pace — keep stacking your evening anchors.";
  return "Start with one anchor habit (sleep window or hydration).";
}

function CompletionRing({ pct }: { pct: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="rgba(0,0,0,0.07)"
          strokeWidth="4.5"
        />
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke={pct === 100 ? "#16A34A" : "#111111"}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={false}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        />
      </svg>
      <span className="absolute font-mono text-xs font-semibold text-[#111111]">
        {pct}%
      </span>
    </div>
  );
}

function HabitRow({
  index,
  label,
  note,
  checked,
  onToggle,
}: {
  index: string;
  label: string;
  note?: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#FAF9F6]/80 px-2 -mx-2 rounded-lg"
    >
      <div className="flex items-baseline gap-3.5">
        <span className="font-mono text-[11px] text-[#A1A1AA] w-5 shrink-0">
          {index}
        </span>
        <div>
          <p
            className={`text-[14px] font-medium transition-colors ${
              checked ? "text-[#111111]" : "text-[#3F3F46]"
            }`}
          >
            {label}
          </p>
          {note && (
            <p className="mt-0.5 text-xs text-[#71717A]">{note}</p>
          )}
        </div>
      </div>

      <motion.span
        animate={{ scale: checked ? 1 : 0.94 }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
          checked
            ? "border-[#111111] bg-[#111111] text-white"
            : "border-black/20 bg-white group-hover:border-black/40"
        }`}
      >
        {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
      </motion.span>
    </button>
  );
}

function RatingDots({
  label,
  value,
  onChange,
  highlightHigh = false,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  highlightHigh?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3.5">
      <span className="text-[13.5px] font-medium text-[#3F3F46]">{label}</span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => {
          const active = value === n;
          const isAlert = highlightHigh && active && n >= 4;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className={`h-7 w-7 rounded-full font-mono text-xs transition-all ${
                isAlert
                  ? "bg-[#D92D20] text-white"
                  : active
                    ? "bg-[#111111] text-white"
                    : "bg-[#F4F4F5] text-[#71717A] hover:text-[#111111]"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const {
    user,
    baseline,
    metrics,
    dailyLog,
    occasionalLog,
    weekStreak,
    updateDailyLog,
    updateOccasionalLog,
    toggleWeekDay,
  } = useHealzenic();

  const todayIdx = weekStreak.todayIndex;
  const activeWeekDays = weekStreak.days.filter(Boolean).length;

  const [occasionalSaved, setOccasionalSaved] = useState(false);

  const checklistItems = [
    dailyLog.sleepConsistent,
    dailyLog.hitProtein,
    dailyLog.hitWholeCarbs,
    dailyLog.avoidedRefinedSugar,
    dailyLog.hydrationTargetMet,
    dailyLog.movementCompleted,
    dailyLog.yogaBreathworkCompleted,
    dailyLog.smokeFree,
    dailyLog.alcoholFree,
  ];
  const completedCount = checklistItems.filter(Boolean).length;
  const completionPct = Math.round(
    (completedCount / checklistItems.length) * 100
  );

  const firstName = user ? user.name.split(" ")[0] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Editorial Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 pb-8 border-b border-black/[0.08] md:flex-row md:items-end md:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
              Daily Ledger · {dailyLog.date}
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]">
              {firstName ? (
                <>
                  Check-in for{" "}
                  <span className="font-serif italic font-normal capitalize">
                    {firstName}.
                  </span>
                </>
              ) : (
                <>
                  Daily{" "}
                  <span className="font-serif italic font-normal">
                    check-in.
                  </span>
                </>
              )}
            </h1>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <Link
              href="/progress"
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 text-[13px] font-medium text-[#111111] transition-colors hover:bg-[#FAF9F6]"
            >
              <span>Month Comparison</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" />
            </Link>
            <SplitActionButton
              href="/recommendations"
              label="Daily Blueprint"
              variant="dark"
              icon="arrow-up-right"
            />
          </motion.div>
        </motion.div>

        {/* Weekly Emoji Streak Section (Updates every week) */}
        <section className="mt-8 editorial-card rounded-2xl bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-black/[0.06]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                Weekly Streak · Resets Every Monday ({weekStreak.weekStart})
              </p>
              <p className="mt-1 text-base font-medium text-[#111111]">
                {activeWeekDays} of 7 days active this week{" "}
                <span className="font-mono text-xs text-[#71717A]">
                  · {weekStreak.totalWeeksCompleted} weeks completed
                </span>
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FAF9F6] px-3 py-1 font-mono text-[11px] text-[#111111] border border-black/[0.07]">
              <span>🔥</span>
              <span>{activeWeekDays}-day streak</span>
            </span>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-2 sm:gap-3">
            {WEEK_DAYS.map((day, idx) => {
              const done = weekStreak.days[idx] ?? false;
              const isToday = idx === todayIdx;
              return (
                <button
                  key={day.short}
                  type="button"
                  onClick={() => toggleWeekDay(idx)}
                  aria-label={`${day.short} streak toggle`}
                  className={`group flex flex-col items-center justify-center rounded-xl border py-3 px-1 transition-all ${
                    done
                      ? "border-[#111111] bg-[#111111] text-white"
                      : isToday
                        ? "border-[#D92D20] bg-[#FAF9F6] text-[#111111]"
                        : "border-black/[0.07] bg-[#FAF9F6] text-[#52525B] hover:border-black/20"
                  }`}
                >
                  <span className="text-lg sm:text-xl leading-none transition-transform duration-200 group-hover:scale-110">
                    {day.emoji}
                  </span>
                  <span
                    className={`mt-2 font-mono text-[10px] font-medium uppercase ${
                      done
                        ? "text-white/90"
                        : isToday
                          ? "text-[#D92D20]"
                          : "text-[#71717A]"
                    }`}
                  >
                    {day.short}
                  </span>
                  <span
                    className={`mt-1 h-1.5 w-1.5 rounded-full ${
                      done
                        ? "bg-[#16A34A]"
                        : isToday
                          ? "bg-[#D92D20]"
                          : "bg-black/10"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Momentum Ring & Quiet KPI Strip */}
        <div className="grid gap-6 py-7 border-b border-black/[0.08] md:grid-cols-12 md:items-center">
          <div className="md:col-span-6 flex items-center gap-4">
            <CompletionRing pct={completionPct} />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                Today&apos;s Momentum · {completedCount}/{checklistItems.length}{" "}
                habits
              </p>
              <p className="mt-1 text-sm font-medium text-[#111111]">
                {getMomentumCopy(completionPct)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 md:col-span-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                Protein
              </p>
              <p className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#111111]">
                {metrics.proteinGrams}
                <span className="ml-0.5 text-xs font-normal text-[#71717A]">
                  g
                </span>
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                Carbs
              </p>
              <p className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#111111]">
                {metrics.carbGrams}
                <span className="ml-0.5 text-xs font-normal text-[#71717A]">
                  g
                </span>
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
                Sleep
              </p>
              <p className="mt-1 text-2xl font-medium tracking-[-0.03em] text-[#111111]">
                {dailyLog.sleepHours.toFixed(1)}
                <span className="ml-0.5 text-xs font-normal text-[#71717A]">
                  h
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Editorial Workspace */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Single Clean White Ledger Sheet */}
          <div className="lg:col-span-7 editorial-card rounded-2xl bg-white p-6 sm:p-9">
            {/* Group 01: Circadian & Sleep */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.07]">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  01 · Sleep &amp; Circadian
                </span>
                <span className="font-mono text-xs font-medium text-[#111111]">
                  {dailyLog.sleepHours.toFixed(1)} hrs
                </span>
              </div>

              <div className="py-4 border-b border-black/[0.05]">
                <input
                  type="range"
                  aria-label="Sleep duration in hours"
                  min={4}
                  max={10.5}
                  step={0.5}
                  value={dailyLog.sleepHours}
                  onChange={(e) =>
                    updateDailyLog({ sleepHours: Number(e.target.value) })
                  }
                  className="w-full accent-[#111111] cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#A1A1AA]">
                  <span>4h</span>
                  <span>7–9h optimal</span>
                  <span>10.5h</span>
                </div>
              </div>

              <div className="divide-y divide-black/[0.05]">
                <HabitRow
                  index="01"
                  label="Sleep & wake window consistent (±45 min)"
                  note="Supports circadian repair & cognitive clarity"
                  checked={dailyLog.sleepConsistent}
                  onToggle={() =>
                    updateDailyLog({
                      sleepConsistent: !dailyLog.sleepConsistent,
                    })
                  }
                />
                <RatingDots
                  label="Morning sleep quality"
                  value={dailyLog.sleepQuality}
                  onChange={(n) => updateDailyLog({ sleepQuality: n })}
                />
              </div>
            </div>

            {/* Group 02: Nutrition & Hydration */}
            <div className="mt-8">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.07]">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  02 · Nutrition &amp; Hydration
                </span>
                <span className="font-mono text-xs text-[#71717A] capitalize">
                  {baseline.diet}
                </span>
              </div>

              <div className="divide-y divide-black/[0.05]">
                <HabitRow
                  index="02"
                  label={`Hit daily protein target (${metrics.proteinGrams}g)`}
                  checked={dailyLog.hitProtein}
                  onToggle={() =>
                    updateDailyLog({ hitProtein: !dailyLog.hitProtein })
                  }
                />
                <HabitRow
                  index="03"
                  label={`Hit whole-food carb target (${metrics.carbGrams}g)`}
                  checked={dailyLog.hitWholeCarbs}
                  onToggle={() =>
                    updateDailyLog({ hitWholeCarbs: !dailyLog.hitWholeCarbs })
                  }
                />
                <HabitRow
                  index="04"
                  label="Avoided ultra-processed sugar & refined snacks"
                  checked={dailyLog.avoidedRefinedSugar}
                  onToggle={() =>
                    updateDailyLog({
                      avoidedRefinedSugar: !dailyLog.avoidedRefinedSugar,
                    })
                  }
                />
                <div className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-[14px] font-medium text-[#111111]">
                      Hydration intake
                    </p>
                    <p className="text-xs text-[#71717A]">
                      Target ~{((baseline.weightKg * 35) / 1000).toFixed(1)}L /
                      day
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateDailyLog({
                          hydrationLiters: Math.max(
                            0,
                            Number((dailyLog.hydrationLiters - 0.5).toFixed(1))
                          ),
                        })
                      }
                      className="h-7 w-7 rounded-full border border-black/[0.1] font-mono text-xs hover:bg-[#F7F6F2]"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-mono text-xs font-medium text-[#111111]">
                      {dailyLog.hydrationLiters.toFixed(1)}L
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateDailyLog({
                          hydrationLiters: Number(
                            (dailyLog.hydrationLiters + 0.5).toFixed(1)
                          ),
                          hydrationTargetMet:
                            dailyLog.hydrationLiters + 0.5 >= 2.5,
                        })
                      }
                      className="h-7 w-7 rounded-full border border-black/[0.1] font-mono text-xs hover:bg-[#F7F6F2]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Group 03: Movement, Breathwork & Risk Signals */}
            <div className="mt-8">
              <div className="pb-3 border-b border-black/[0.07]">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
                  03 · Movement, Yoga &amp; Signals
                </span>
              </div>

              <div className="divide-y divide-black/[0.05]">
                <HabitRow
                  index="05"
                  label="Completed planned workout, walk, or active movement"
                  checked={dailyLog.movementCompleted}
                  onToggle={() =>
                    updateDailyLog({
                      movementCompleted: !dailyLog.movementCompleted,
                    })
                  }
                />
                <HabitRow
                  index="06"
                  label="Completed daily yoga & breathing session"
                  checked={dailyLog.yogaBreathworkCompleted}
                  onToggle={() =>
                    updateDailyLog({
                      yogaBreathworkCompleted:
                        !dailyLog.yogaBreathworkCompleted,
                    })
                  }
                />
                <HabitRow
                  index="07"
                  label="Smoke-free today"
                  checked={dailyLog.smokeFree}
                  onToggle={() =>
                    updateDailyLog({ smokeFree: !dailyLog.smokeFree })
                  }
                />
                <HabitRow
                  index="08"
                  label="Alcohol-free today"
                  checked={dailyLog.alcoholFree}
                  onToggle={() =>
                    updateDailyLog({ alcoholFree: !dailyLog.alcoholFree })
                  }
                />
                <RatingDots
                  label="Cognitive focus & energy"
                  value={dailyLog.focusEnergy}
                  onChange={(n) => updateDailyLog({ focusEnergy: n })}
                />
                <RatingDots
                  label="Stress load"
                  value={dailyLog.stressLevel}
                  onChange={(n) => updateDailyLog({ stressLevel: n })}
                  highlightHigh
                />
              </div>

              {dailyLog.stressLevel >= 4 && (
                <div className="mt-4 flex items-center justify-between gap-4 border-l-2 border-[#D92D20] pl-4 py-1 text-xs">
                  <p className="text-[#52525B]">
                    Elevated stress today—5 minutes of slow nasal breathing is
                    queued in your{" "}
                    <Link
                      href="/recommendations"
                      className="font-medium text-[#111111] underline"
                    >
                      Daily Blueprint
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Occasional Quick Form (Minimalist Journal Card) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="editorial-card rounded-2xl bg-white p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                Weekly / Monthly Form
              </p>
              <h2 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#111111]">
                Periodic{" "}
                <span className="font-serif italic font-normal">
                  recalibration.
                </span>
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#71717A]">
                Update body measurements once a week or month to keep BMI, WHtR,
                and macro targets accurate.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="occ-weight"
                      className="block font-mono text-[11px] text-[#71717A]"
                    >
                      WEIGHT (KG)
                    </label>
                    <input
                      id="occ-weight"
                      type="number"
                      min={30}
                      max={250}
                      value={occasionalLog.currentWeightKg}
                      onChange={(e) => {
                        setOccasionalSaved(false);
                        updateOccasionalLog({
                          currentWeightKg: Number(e.target.value),
                        });
                      }}
                      className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-1.5 font-mono text-base font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="occ-waist"
                      className="block font-mono text-[11px] text-[#71717A]"
                    >
                      WAIST (CM)
                    </label>
                    <input
                      id="occ-waist"
                      type="number"
                      min={40}
                      max={200}
                      value={occasionalLog.waistCm}
                      onChange={(e) => {
                        setOccasionalSaved(false);
                        updateOccasionalLog({
                          waistCm: Number(e.target.value),
                        });
                      }}
                      className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-1.5 font-mono text-base font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <div>
                    <label
                      htmlFor="occ-crash"
                      className="block text-xs font-medium text-[#3F3F46]"
                    >
                      Afternoon energy crash
                    </label>
                    <select
                      id="occ-crash"
                      value={occasionalLog.afternoonCrash}
                      onChange={(e) => {
                        setOccasionalSaved(false);
                        updateOccasionalLog({
                          afternoonCrash: e.target
                            .value as OccasionalCheckin["afternoonCrash"],
                        });
                      }}
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#111111] focus:outline-none"
                    >
                      <option value="Rarely">Rarely</option>
                      <option value="Sometimes">Sometimes</option>
                      <option value="Often">Often</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="occ-stiffness"
                      className="block text-xs font-medium text-[#3F3F46]"
                    >
                      Joint stiffness
                    </label>
                    <select
                      id="occ-stiffness"
                      value={occasionalLog.jointStiffness}
                      onChange={(e) => {
                        setOccasionalSaved(false);
                        updateOccasionalLog({
                          jointStiffness: e.target
                            .value as OccasionalCheckin["jointStiffness"],
                        });
                      }}
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#111111] focus:outline-none"
                    >
                      <option value="None">None</option>
                      <option value="Mild">Mild</option>
                      <option value="Moderate">Moderate</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="occ-challenge"
                      className="block text-xs font-medium text-[#3F3F46]"
                    >
                      Dietary challenge
                    </label>
                    <select
                      id="occ-challenge"
                      value={occasionalLog.dietaryChallenge}
                      onChange={(e) => {
                        setOccasionalSaved(false);
                        updateOccasionalLog({
                          dietaryChallenge: e.target
                            .value as OccasionalCheckin["dietaryChallenge"],
                        });
                      }}
                      className="mt-1.5 w-full rounded-xl border border-black/[0.08] bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#111111] focus:outline-none"
                    >
                      <option value="None">None</option>
                      <option value="Struggling with protein">
                        Struggling with protein
                      </option>
                      <option value="Late-night snacking">
                        Late-night snacking
                      </option>
                      <option value="Low afternoon energy">
                        Low afternoon energy
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOccasionalSaved(true)}
                  className="mt-2 w-full rounded-xl bg-[#18181B] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
                >
                  Save Periodic Check-in
                </button>

                {occasionalSaved && (
                  <p className="font-mono text-[11px] text-[#16A34A]">
                    ✓ Synced — BMI {metrics.bmi} · {metrics.proteinGrams}g
                    protein
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
