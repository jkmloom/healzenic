"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CornerDownRight,
  Info,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useHealzenic } from "@/context/HealzenicContext";
import {
  computeBaselineMetrics,
  type BiologicalSex,
  type DietPreference,
  type LifestyleLevel,
  type PrimaryGoal,
  type SmokingStatus,
} from "@/lib/calculations";
import { EDITORIAL_EASE } from "@/lib/motion";

const STEPS = [
  { id: 1, label: "Body & Biometrics" },
  { id: 2, label: "Diet & Restrictions" },
  { id: 3, label: "Lifestyle & Goals" },
] as const;

const DIET_OPTIONS: {
  value: DietPreference;
  title: string;
  desc: string;
}[] = [
  {
    value: "non-veg",
    title: "Non-Veg",
    desc: "Lean meats, fatty fish (omega-3s), eggs, dairy, and legumes.",
  },
  {
    value: "veg",
    title: "Veg",
    desc: "Dairy (paneer, Greek yogurt/curd), soy, lentils, and complete grain pairing.",
  },
  {
    value: "vegan",
    title: "Vegan",
    desc: "Tofu, tempeh, legumes, seeds (+10% protein buffer & B12/Omega-3 watchlist).",
  },
];

const ALLERGY_OPTIONS = ["None", "Dairy", "Nuts", "Gluten", "Soy"] as const;

const LIFESTYLE_OPTIONS: {
  value: LifestyleLevel;
  title: string;
  desc: string;
}[] = [
  {
    value: "sedentary",
    title: "Sedentary Desk",
    desc: "Mostly seated work, minimal daily walking.",
  },
  {
    value: "light",
    title: "Lightly Active",
    desc: "Desk work with regular short walks or light chores.",
  },
  {
    value: "moderate",
    title: "Moderately Active",
    desc: "On your feet often or consistent daily movement.",
  },
  {
    value: "physical",
    title: "Physically Demanding",
    desc: "Manual, athletic, or high-NEAT daily occupation.",
  },
];

const GOAL_OPTIONS: { value: PrimaryGoal; label: string }[] = [
  { value: "longevity", label: "Longevity & Healthy Aging" },
  { value: "strength", label: "Peak Strength & Stamina" },
  { value: "cognition", label: "Cognitive Focus & Clarity" },
  { value: "weight", label: "Body Composition / Weight" },
];

const SMOKING_OPTIONS: { value: SmokingStatus; label: string }[] = [
  { value: "never", label: "Never" },
  { value: "former", label: "Former" },
  { value: "occasional", label: "Occasional" },
  { value: "daily", label: "Daily" },
];

export default function OnboardingPage() {
  const { updateBaseline } = useHealzenic();
  const [step, setStep] = useState<number>(1);
  const [completed, setCompleted] = useState(false);

  // Step 1: Body & Biometrics
  const [age, setAge] = useState<number>(26);
  const [sex, setSex] = useState<BiologicalSex>("male");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  const [heightCm, setHeightCm] = useState<number>(175);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [weightInput, setWeightInput] = useState<number>(70);
  const [waistCm, setWaistCm] = useState<string>("80");

  // Step 2: Diet & Restrictions
  const [diet, setDiet] = useState<DietPreference>("veg");
  const [allergies, setAllergies] = useState<string[]>(["None"]);

  // Step 3: Lifestyle, Gym & Goals
  const [lifestyle, setLifestyle] = useState<LifestyleLevel>("sedentary");
  const [wantsGym, setWantsGym] = useState<boolean>(false);
  const [goal, setGoal] = useState<PrimaryGoal>("longevity");
  const [smoking, setSmoking] = useState<SmokingStatus>("never");

  const resolvedHeightCm =
    heightUnit === "cm"
      ? heightCm
      : Math.round((heightFt * 12 + heightIn) * 2.54);

  const resolvedWeightKg =
    weightUnit === "kg" ? weightInput : Number((weightInput * 0.453592).toFixed(1));

  const resolvedWaistCm = waistCm.trim() ? Number(waistCm) : undefined;

  const metrics = useMemo(
    () =>
      computeBaselineMetrics({
        age: Math.max(14, Math.min(100, age || 26)),
        sex,
        heightCm: Math.max(100, resolvedHeightCm || 170),
        weightKg: Math.max(30, resolvedWeightKg || 70),
        waistCm:
          resolvedWaistCm && resolvedWaistCm > 0 ? resolvedWaistCm : undefined,
        diet,
        lifestyle,
        wantsGym,
        goal,
        smoking,
      }),
    [
      age,
      sex,
      resolvedHeightCm,
      resolvedWeightKg,
      resolvedWaistCm,
      diet,
      lifestyle,
      wantsGym,
      goal,
      smoking,
    ]
  );

  const toggleAllergy = (item: string) => {
    if (item === "None") {
      setAllergies(["None"]);
      return;
    }
    setAllergies((prev) => {
      const withoutNone = prev.filter((a) => a !== "None");
      if (withoutNone.includes(item)) {
        const next = withoutNone.filter((a) => a !== item);
        return next.length === 0 ? ["None"] : next;
      }
      return [...withoutNone, item];
    });
  };

  const progressPercent = completed ? 100 : (step / STEPS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Page Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#52525B] border border-black/[0.07]">
            Step 3 · Baseline Profile Setup
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#111111]">
            Calibrate your{" "}
            <span className="font-serif italic font-normal">baseline.</span>
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525B]">
            Set your static profile once. Watch your protein, carb, and gym
            recommendations update live using our Open Library formulas.
          </p>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Multi-Step Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card rounded-2xl p-6 sm:p-8">
              {/* Step Indicator & Animated Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  {STEPS.map((s) => {
                    const isCurrent = step === s.id && !completed;
                    const isDone = step > s.id || completed;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setCompleted(false);
                          setStep(s.id);
                        }}
                        className={`flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors ${
                          isCurrent
                            ? "bg-[#18181B] text-white font-medium"
                            : isDone
                              ? "text-[#111111] font-medium"
                              : "text-[#A1A1AA]"
                        }`}
                      >
                        <span className="font-mono text-[11px]">
                          0{s.id}
                        </span>
                        <span className="hidden sm:inline">{s.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#F4F4F5]">
                  <motion.div
                    className="h-full rounded-full bg-[#18181B]"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  />
                </div>
              </div>

              {/* Step Content */}
              <AnimatePresence mode="wait">
                {completed ? (
                  <motion.div
                    key="completed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="py-4"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                      Baseline profile calibrated.
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      Your targets ({metrics.proteinGrams}g protein ·{" "}
                      {metrics.carbGrams}g carbs · {metrics.tdee} kcal TDEE) are
                      ready. Next up in development: wiring Supabase persistence
                      and building the 60-second Daily Checklist (`/dashboard`).
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setCompleted(false);
                          setStep(1);
                        }}
                        className="rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F7F6F2]"
                      >
                        Adjust Inputs
                      </button>
                      <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#18181B] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
                      >
                        <span>Go to Daily Checklist</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/recommendations"
                        className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F7F6F2]"
                      >
                        <span>View Recommendations</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Age */}
                      <div>
                        <label
                          htmlFor="age"
                          className="block text-xs font-medium text-[#111111]"
                        >
                          Age (years)
                        </label>
                        <input
                          id="age"
                          type="number"
                          min={14}
                          max={100}
                          value={age}
                          onChange={(e) => setAge(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] focus:border-black/30 focus:outline-none"
                        />
                      </div>

                      {/* Biological Sex */}
                      <div>
                        <span className="block text-xs font-medium text-[#111111]">
                          Biological Sex{" "}
                          <span className="font-normal text-[#A1A1AA]">
                            (for BMR formula)
                          </span>
                        </span>
                        <div className="mt-1.5 grid grid-cols-2 rounded-xl bg-[#F4F4F5] p-1">
                          {(["male", "female"] as const).map((option) => {
                            const active = sex === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setSex(option)}
                                className={`relative rounded-lg py-2 text-xs font-medium capitalize transition-colors ${
                                  active ? "text-[#111111]" : "text-[#52525B]"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="sex-pill"
                                    transition={{
                                      duration: 0.25,
                                      ease: EDITORIAL_EASE,
                                    }}
                                    className="absolute inset-0 rounded-lg bg-white shadow-xs"
                                  />
                                )}
                                <span className="relative z-10">{option}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Height */}
                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-[#111111]">
                          Height
                        </label>
                        <div className="flex rounded-lg bg-[#F4F4F5] p-0.5 text-[11px]">
                          {(["cm", "ft"] as const).map((u) => (
                            <button
                              key={u}
                              type="button"
                              onClick={() => setHeightUnit(u)}
                              className={`rounded-md px-2 py-0.5 font-mono transition-colors ${
                                heightUnit === u
                                  ? "bg-white text-[#111111] shadow-xs"
                                  : "text-[#52525B]"
                              }`}
                            >
                              {u === "cm" ? "cm" : "ft / in"}
                            </button>
                          ))}
                        </div>
                      </div>

                      {heightUnit === "cm" ? (
                        <input
                          type="number"
                          min={100}
                          max={240}
                          value={heightCm}
                          onChange={(e) => setHeightCm(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] focus:border-black/30 focus:outline-none"
                        />
                      ) : (
                        <div className="mt-1.5 grid grid-cols-2 gap-3">
                          <div className="relative">
                            <input
                              type="number"
                              min={3}
                              max={8}
                              value={heightFt}
                              onChange={(e) =>
                                setHeightFt(Number(e.target.value))
                              }
                              className="w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] focus:border-black/30 focus:outline-none"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#A1A1AA]">
                              ft
                            </span>
                          </div>
                          <div className="relative">
                            <input
                              type="number"
                              min={0}
                              max={11}
                              value={heightIn}
                              onChange={(e) =>
                                setHeightIn(Number(e.target.value))
                              }
                              className="w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] focus:border-black/30 focus:outline-none"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[#A1A1AA]">
                              in
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Weight & Optional Waist */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="weight"
                            className="text-xs font-medium text-[#111111]"
                          >
                            Weight
                          </label>
                          <div className="flex rounded-lg bg-[#F4F4F5] p-0.5 text-[11px]">
                            {(["kg", "lbs"] as const).map((u) => (
                              <button
                                key={u}
                                type="button"
                                onClick={() => setWeightUnit(u)}
                                className={`rounded-md px-2 py-0.5 font-mono transition-colors ${
                                  weightUnit === u
                                    ? "bg-white text-[#111111] shadow-xs"
                                    : "text-[#52525B]"
                                }`}
                              >
                                {u}
                              </button>
                            ))}
                          </div>
                        </div>
                        <input
                          id="weight"
                          type="number"
                          min={30}
                          max={300}
                          value={weightInput}
                          onChange={(e) =>
                            setWeightInput(Number(e.target.value))
                          }
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] focus:border-black/30 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="waist"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#111111]"
                        >
                          <span>Waist (cm)</span>
                          <span className="font-normal text-[#A1A1AA]">
                            Optional
                          </span>
                        </label>
                        <input
                          id="waist"
                          type="number"
                          min={40}
                          max={200}
                          value={waistCm}
                          onChange={(e) => setWaistCm(e.target.value)}
                          placeholder="e.g. 80"
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-black/30 focus:outline-none"
                        />
                      </div>
                    </div>

                    <p className="flex items-start gap-2 rounded-xl bg-[#F7F6F2] p-3 text-xs text-[#52525B]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <span>
                        Adding waist circumference lets us compute
                        Waist-to-Height Ratio (WHtR &lt; 0.50), catching visceral
                        fat risk that BMI alone misses.
                      </span>
                    </p>
                  </motion.div>
                ) : step === 2 ? (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#111111]">
                        Diet Preference
                      </span>
                      <div className="mt-2.5 grid gap-3">
                        {DIET_OPTIONS.map((option) => {
                          const active = diet === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setDiet(option.value)}
                              className={`flex items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                                active
                                  ? "border-[#18181B] bg-[#F7F6F2]"
                                  : "border-black/[0.08] bg-white hover:border-black/20"
                              }`}
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#111111]">
                                  {option.title}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                  {option.desc}
                                </p>
                              </div>
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  active
                                    ? "border-[#18181B] bg-[#18181B] text-white"
                                    : "border-black/15"
                                }`}
                              >
                                {active && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#111111]">
                        Allergies / Food Restrictions
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {ALLERGY_OPTIONS.map((item) => {
                          const active = allergies.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleAllergy(item)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? "bg-[#18181B] text-white"
                                  : "border border-black/[0.08] bg-white text-[#52525B] hover:text-[#111111]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    {/* Lifestyle */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111]">
                        Daily Lifestyle / Occupation
                      </span>
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                        {LIFESTYLE_OPTIONS.map((item) => {
                          const active = lifestyle === item.value;
                          return (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => setLifestyle(item.value)}
                              className={`rounded-xl border p-3.5 text-left transition-all ${
                                active
                                  ? "border-[#18181B] bg-[#F7F6F2]"
                                  : "border-black/[0.08] bg-white hover:border-black/20"
                              }`}
                            >
                              <p className="text-xs font-semibold text-[#111111]">
                                {item.title}
                              </p>
                              <p className="mt-1 text-[11.5px] leading-snug text-[#52525B]">
                                {item.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Gym Preference */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111]">
                        Gym Access &amp; Preference
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setWantsGym(false)}
                          className={`rounded-xl border p-3 text-left text-xs transition-all ${
                            !wantsGym
                              ? "border-[#18181B] bg-[#F7F6F2] font-semibold text-[#111111]"
                              : "border-black/[0.08] bg-white text-[#52525B]"
                          }`}
                        >
                          No Gym (Home &amp; Outdoor)
                        </button>
                        <button
                          type="button"
                          onClick={() => setWantsGym(true)}
                          className={`rounded-xl border p-3 text-left text-xs transition-all ${
                            wantsGym
                              ? "border-[#18181B] bg-[#F7F6F2] font-semibold text-[#111111]"
                              : "border-black/[0.08] bg-white text-[#52525B]"
                          }`}
                        >
                          Want / Have Gym Access
                        </button>
                      </div>
                    </div>

                    {/* Primary Goal & Smoking */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="primary-goal"
                          className="block text-xs font-medium text-[#111111]"
                        >
                          Primary Goal
                        </label>
                        <select
                          id="primary-goal"
                          value={goal}
                          onChange={(e) =>
                            setGoal(e.target.value as PrimaryGoal)
                          }
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3 py-2.5 text-xs font-medium text-[#111111] focus:border-black/30 focus:outline-none"
                        >
                          {GOAL_OPTIONS.map((g) => (
                            <option key={g.value} value={g.value}>
                              {g.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="smoking-status"
                          className="block text-xs font-medium text-[#111111]"
                        >
                          Smoking / Tobacco Baseline
                        </label>
                        <select
                          id="smoking-status"
                          value={smoking}
                          onChange={(e) =>
                            setSmoking(e.target.value as SmokingStatus)
                          }
                          className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3 py-2.5 text-xs font-medium text-[#111111] focus:border-black/30 focus:outline-none"
                        >
                          {SMOKING_OPTIONS.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step Navigation Footer */}
              {!completed && (
                <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[#52525B] transition-colors hover:text-[#111111] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>

                  {step < STEPS.length ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(3, s + 1))}
                      className="group inline-flex items-center gap-2 rounded-xl bg-[#18181B] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        updateBaseline({
                          age: Math.max(14, Math.min(100, age || 26)),
                          sex,
                          heightCm: Math.max(100, resolvedHeightCm || 170),
                          weightKg: Math.max(30, resolvedWeightKg || 70),
                          waistCm:
                            resolvedWaistCm && resolvedWaistCm > 0
                              ? resolvedWaistCm
                              : undefined,
                          diet,
                          allergies,
                          lifestyle,
                          wantsGym,
                          goal,
                          smoking,
                        });
                        setCompleted(true);
                      }}
                      className="group inline-flex items-center gap-2 rounded-xl bg-[#D92D20] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#B42318]"
                    >
                      <span>Save Baseline</span>
                      <CornerDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Live Baseline Preview Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="editorial-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Live Preview
                  </p>
                  <h2 className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                    Your Baseline Snapshot
                  </h2>
                </div>
                <span className="rounded-full bg-[#F4F4F5] px-2.5 py-1 font-mono text-[11px] font-medium capitalize text-[#111111]">
                  {diet}
                </span>
              </div>

              {/* Primary Macros */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F7F6F2] p-4 border border-black/[0.04]">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525B]">
                    Daily Protein
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#111111]">
                    {metrics.proteinGrams}g
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F6F2] p-4 border border-black/[0.04]">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#52525B]">
                    Daily Carbs
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#111111]">
                    {metrics.carbGrams}g
                  </p>
                </div>
              </div>

              {/* Metabolic & Body Metrics */}
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-black/[0.06] px-3.5 py-2.5">
                  <span className="text-[#52525B]">Estimated BMR / TDEE</span>
                  <span className="font-mono font-medium text-[#111111]">
                    {metrics.bmr} / {metrics.tdee} kcal
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-black/[0.06] px-3.5 py-2.5">
                  <span className="text-[#52525B]">BMI</span>
                  <span className="font-mono font-medium text-[#111111]">
                    {metrics.bmi} · {metrics.bmiLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-black/[0.06] px-3.5 py-2.5">
                  <span className="text-[#52525B]">Waist-to-Height (WHtR)</span>
                  <span className="font-mono font-medium text-[#111111]">
                    {metrics.whtr !== null
                      ? `${metrics.whtr} · ${metrics.whtrLabel}`
                      : "Enter waist (optional)"}
                  </span>
                </div>
              </div>

              {/* Gym Necessity Verdict */}
              <div className="mt-5 rounded-xl bg-[#18181B] p-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">
                    Gym Necessity Verdict
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                      metrics.gymNeeded
                        ? "bg-[#D92D20] text-white"
                        : "bg-[#DCFCE7] text-[#16A34A]"
                    }`}
                  >
                    {metrics.gymNeeded ? "Recommended" : "Optional"}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  {metrics.gymVerdict}
                </p>
              </div>

              <div className="mt-4 text-right">
                <Link
                  href="/library/mifflin-st-jeor-tdee"
                  className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#52525B] hover:text-[#111111]"
                >
                  <span>How are these calculated?</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
