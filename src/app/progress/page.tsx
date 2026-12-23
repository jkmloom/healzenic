"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useHealzenic } from "@/context/HealzenicContext";
import { EDITORIAL_EASE, fadeUp, staggerContainer } from "@/lib/motion";

type ComparisonPeriod = "month" | "year";

const MONTHLY_DATA = [
  { label: "Wk 1", current: 74, previous: 62, sleepCurr: 7.2, sleepPrev: 6.5 },
  { label: "Wk 2", current: 79, previous: 65, sleepCurr: 7.4, sleepPrev: 6.6 },
  { label: "Wk 3", current: 84, previous: 68, sleepCurr: 7.6, sleepPrev: 6.7 },
  { label: "Wk 4", current: 88, previous: 70, sleepCurr: 7.8, sleepPrev: 6.8 },
];

const YEARLY_DATA = [
  { label: "Q1", current: 72, previous: 58, sleepCurr: 7.0, sleepPrev: 6.3 },
  { label: "Q2", current: 78, previous: 63, sleepCurr: 7.3, sleepPrev: 6.5 },
  { label: "Q3", current: 83, previous: 67, sleepCurr: 7.5, sleepPrev: 6.7 },
  { label: "Q4", current: 87, previous: 71, sleepCurr: 7.7, sleepPrev: 6.8 },
];

export default function ProgressPage() {
  const { baseline, metrics, dailyLog } = useHealzenic();
  const [period, setPeriod] = useState<ComparisonPeriod>("month");
  const [selectedMetric, setSelectedMetric] = useState<string>(
    "Checklist Consistency"
  );

  const chartData = period === "month" ? MONTHLY_DATA : YEARLY_DATA;
  const currentLabel = period === "month" ? "This Month" : "This Year";
  const prevLabel = period === "month" ? "Last Month" : "Last Year";

  const rows = [
    {
      metric: "Checklist Consistency",
      current: period === "month" ? "84%" : "80%",
      previous: period === "month" ? "66%" : "65%",
      delta: period === "month" ? "+18%" : "+15%",
    },
    {
      metric: "Avg. Sleep Duration",
      current: `${((dailyLog.sleepHours + 7.5) / 2).toFixed(1)}h`,
      previous: period === "month" ? "6.7h" : "6.6h",
      delta: "+0.8h",
    },
    {
      metric: "Protein & Carb Adherence",
      current: period === "month" ? "82%" : "77%",
      previous: period === "month" ? "61%" : "59%",
      delta: "+21%",
    },
    {
      metric: "Smoke-Free Days",
      current: period === "month" ? "30 / 30" : "358 / 365",
      previous: period === "month" ? "26 / 30" : "310 / 365",
      delta: period === "month" ? "+4 days" : "+48 days",
    },
    {
      metric: "Cognitive Focus & Energy",
      current: `${((dailyLog.focusEnergy + 4.1) / 2).toFixed(1)} / 5`,
      previous: "3.4 / 5",
      delta: "+0.7",
    },
    {
      metric: "BMI · Waist-to-Height",
      current: `${metrics.bmi} · ${metrics.whtr ?? "0.46"}`,
      previous: `${(metrics.bmi + 0.6).toFixed(1)} · 0.48`,
      delta: "−0.6 BMI",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        {/* Header & Period Switcher */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5 pb-8 border-b border-black/[0.08] sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#71717A]">
              Longitudinal Ledger · {baseline.weightKg}kg Baseline
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Historical{" "}
              <span className="font-serif italic font-normal">comparison.</span>
            </h1>
            <p className="mt-2 text-sm text-[#52525B]">
              {currentLabel} measured directly against{" "}
              {prevLabel.toLowerCase()}—no wearable required.
            </p>
          </motion.div>

          {/* layoutId Period Toggle */}
          <motion.div
            variants={fadeUp}
            className="inline-grid grid-cols-2 rounded-xl bg-white p-1 border border-black/[0.07] shadow-xs"
          >
            {(
              [
                { id: "month", label: "Month vs. Month" },
                { id: "year", label: "Year vs. Year" },
              ] as const
            ).map((tab) => {
              const active = period === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPeriod(tab.id)}
                  className={`relative rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-[#71717A] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="progress-period-pill"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-lg bg-[#18181B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Motivating Trajectory Banner */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-[#18181B] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/60">
              Trajectory Signal · {selectedMetric}
            </p>
            <p className="mt-1 text-base font-medium">
              {period === "month"
                ? "You logged ~25 aligned days this month—up 5 full days from last month."
                : "Your year-over-year consistency climbed +15%, adding ~54 aligned days."}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white">
            {period === "month" ? "+18% Momentum" : "+15% YoY"}
          </span>
        </div>

        {/* Clean Editorial Comparison Ledger Table */}
        <section className="mt-6 editorial-card rounded-2xl bg-white px-6 py-4 sm:px-8">
          <div className="grid grid-cols-12 items-center py-3 border-b border-black/[0.07] font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
            <span className="col-span-5 sm:col-span-5">Metric</span>
            <span className="col-span-3 text-right">{currentLabel}</span>
            <span className="hidden sm:block sm:col-span-2 text-right">
              {prevLabel}
            </span>
            <span className="col-span-4 sm:col-span-2 text-right">Delta</span>
          </div>

          <div className="divide-y divide-black/[0.05]">
            {rows.map((row) => {
              const active = selectedMetric === row.metric;
              return (
                <button
                  key={row.metric}
                  type="button"
                  onClick={() => setSelectedMetric(row.metric)}
                  className={`grid w-full grid-cols-12 items-center py-4 text-left text-sm transition-colors rounded-lg px-2 -mx-2 ${
                    active ? "bg-[#FAF9F6]" : "hover:bg-[#FAF9F6]/60"
                  }`}
                >
                  <span className="col-span-5 sm:col-span-5 font-medium text-[#111111]">
                    {row.metric}
                  </span>
                  <span className="col-span-3 text-right font-mono font-semibold text-[#111111]">
                    {row.current}
                  </span>
                  <span className="hidden sm:block sm:col-span-2 text-right font-mono text-xs text-[#71717A]">
                    {row.previous}
                  </span>
                  <span className="col-span-4 sm:col-span-2 text-right font-mono text-xs font-medium text-[#16A34A]">
                    {row.delta}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recharts Visual Comparisons */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="editorial-card rounded-2xl bg-white p-6 sm:p-8">
            <div className="mb-6 pb-4 border-b border-black/[0.06]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                Habits
              </p>
              <h2 className="mt-1 text-base font-medium tracking-[-0.015em] text-[#111111]">
                Checklist Consistency (%)
              </h2>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barGap={6}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#ECECE8"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12, fill: "#71717A" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#A1A1AA" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid rgba(0,0,0,0.08)",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="previous"
                    name={prevLabel}
                    fill="#E4E4E7"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="current"
                    name={currentLabel}
                    fill="#18181B"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="editorial-card rounded-2xl bg-white p-6 sm:p-8">
            <div className="mb-6 pb-4 border-b border-black/[0.06]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                Circadian
              </p>
              <h2 className="mt-1 text-base font-medium tracking-[-0.015em] text-[#111111]">
                Sleep Duration Trajectory (hrs)
              </h2>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#ECECE8"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12, fill: "#71717A" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[5.5, 8.5]}
                    tick={{ fontSize: 11, fill: "#A1A1AA" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid rgba(0,0,0,0.08)",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sleepPrev"
                    name={prevLabel}
                    stroke="#A1A1AA"
                    fill="#F4F4F5"
                    strokeWidth={1.75}
                  />
                  <Area
                    type="monotone"
                    dataKey="sleepCurr"
                    name={currentLabel}
                    stroke="#111111"
                    fill="#E4E4E7"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
