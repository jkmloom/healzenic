"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Download, LogOut, RotateCcw } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useHealzenic } from "@/context/HealzenicContext";
import type { DietPreference, PrimaryGoal } from "@/lib/calculations";

export default function SettingsPage() {
  const router = useRouter();
  const {
    user,
    baseline,
    metrics,
    dailyLog,
    occasionalLog,
    updateBaseline,
    logout,
    resetAllData,
  } = useHealzenic();

  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const exportFile = (format: "json" | "csv") => {
    const payload = { user, baseline, metrics, dailyLog, occasionalLog };
    let content = "";
    let mime = "application/json";

    if (format === "json") {
      content = JSON.stringify(payload, null, 2);
    } else {
      mime = "text/csv";
      content = [
        "field,value",
        `name,${user?.name ?? "guest"}`,
        `email,${user?.email ?? "guest"}`,
        `diet,${baseline.diet}`,
        `weight_kg,${baseline.weightKg}`,
        `height_cm,${baseline.heightCm}`,
        `bmi,${metrics.bmi}`,
        `protein_g,${metrics.proteinGrams}`,
        `carbs_g,${metrics.carbGrams}`,
        `tdee_kcal,${metrics.tdee}`,
        `sleep_hours,${dailyLog.sleepHours}`,
      ].join("\n");
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `healzenic-export.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Header */}
        <div className="flex flex-col gap-4 pb-8 border-b border-black/[0.08] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
              Profile &amp; Data Ownership
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Account{" "}
              <span className="font-serif italic font-normal">settings.</span>
            </h1>
          </div>

          {user && (
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#FAF9F6]"
            >
              <LogOut className="h-3.5 w-3.5 text-[#71717A]" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {/* Single Clean Editorial Sheet */}
        <div className="mt-10 editorial-card rounded-2xl bg-white p-6 sm:p-9 divide-y divide-black/[0.07]">
          {/* Section 1: Identity */}
          <section className="pb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                01 · Identity
              </p>
              <p className="mt-2 text-lg font-medium capitalize text-[#111111]">
                {user ? user.name : "Guest Preview"}
              </p>
              <p className="mt-0.5 font-mono text-xs text-[#71717A]">
                {user
                  ? `${user.email} · ${user.provider} auth`
                  : "Not signed in"}
              </p>
            </div>
            {!user && (
              <Link
                href="/auth?mode=login"
                className="inline-flex items-center rounded-xl bg-[#18181B] px-4 py-2 text-xs font-medium text-white"
              >
                Sign In
              </Link>
            )}
          </section>

          {/* Section 2: Baseline & Preferences */}
          <section className="py-7">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              02 · Baseline &amp; Preferences
            </p>

            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-[11px] text-[#71717A]">
                  WEIGHT (KG)
                </label>
                <input
                  type="number"
                  value={baseline.weightKg}
                  onChange={(e) => {
                    updateBaseline({ weightKg: Number(e.target.value) });
                    setSavedNotice("Baseline updated.");
                  }}
                  className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-1.5 font-mono text-base font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#71717A]">
                  HEIGHT (CM)
                </label>
                <input
                  type="number"
                  value={baseline.heightCm}
                  onChange={(e) => {
                    updateBaseline({ heightCm: Number(e.target.value) });
                    setSavedNotice("Baseline updated.");
                  }}
                  className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-1.5 font-mono text-base font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#71717A]">
                  DIET CATEGORY
                </label>
                <select
                  value={baseline.diet}
                  onChange={(e) => {
                    updateBaseline({
                      diet: e.target.value as DietPreference,
                    });
                    setSavedNotice("Diet preference updated.");
                  }}
                  className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-2 text-sm font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  <option value="non-veg">Non-Veg</option>
                  <option value="veg">Veg</option>
                  <option value="vegan">Vegan</option>
                </select>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[11px] text-[#71717A]">
                  PRIMARY GOAL
                </label>
                <select
                  value={baseline.goal}
                  onChange={(e) => {
                    updateBaseline({ goal: e.target.value as PrimaryGoal });
                    setSavedNotice("Goal updated.");
                  }}
                  className="mt-1.5 w-full border-b border-black/[0.15] bg-transparent py-2 text-sm font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  <option value="longevity">Longevity &amp; Healthy Aging</option>
                  <option value="strength">Peak Strength &amp; Stamina</option>
                  <option value="cognition">Cognitive Focus</option>
                  <option value="weight">Body Composition / Weight</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => {
                    updateBaseline({ wantsGym: !baseline.wantsGym });
                    setSavedNotice("Gym preference updated.");
                  }}
                  className="w-full flex items-center justify-between border-b border-black/[0.15] py-2 text-left text-sm font-medium text-[#111111]"
                >
                  <span>Gym Access</span>
                  <span className="font-mono text-xs text-[#71717A]">
                    {baseline.wantsGym ? "Yes (Gym Plan)" : "No (Home Plan)"}
                  </span>
                </button>
              </div>
            </div>

            {savedNotice && (
              <p className="mt-4 font-mono text-xs text-[#16A34A]">
                ✓ {savedNotice}
              </p>
            )}
          </section>

          {/* Section 3: Data Export & Reset */}
          <section className="pt-7">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              03 · Data Export
            </p>
            <p className="mt-2 text-xs text-[#71717A]">
              Your health logs belong to you. Download your baseline and daily
              check-ins anytime.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => exportFile("json")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#18181B] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => exportFile("csv")}
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#FAF9F6]"
              >
                <Download className="h-3.5 w-3.5 text-[#71717A]" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  setSavedNotice("Demo health logs reset to defaults.");
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] bg-white px-4 py-2 text-xs font-medium text-[#71717A] transition-colors hover:text-[#111111]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo Logs</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
