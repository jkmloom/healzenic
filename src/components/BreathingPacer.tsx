"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/motion";

const PHASES = [
  { label: "Inhale", seconds: 4, scale: 1.28 },
  { label: "Hold", seconds: 4, scale: 1.28 },
  { label: "Exhale", seconds: 4, scale: 0.86 },
  { label: "Hold", seconds: 4, scale: 0.86 },
] as const;

export function BreathingPacer() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(PHASES[0].seconds);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((curr) => {
          const next = (curr + 1) % PHASES.length;
          if (next === 0) setCycles((c) => c + 1);
          setSecondsLeft(PHASES[next].seconds);
          return next;
        });
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const currentPhase = PHASES[phaseIdx];

  const reset = () => {
    setRunning(false);
    setPhaseIdx(0);
    setSecondsLeft(PHASES[0].seconds);
    setCycles(0);
  };

  return (
    <div className="mt-5 rounded-xl border border-black/[0.07] bg-[#FAF9F6] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Animated Concentric Breathing Circle */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <motion.div
              animate={{
                scale: running ? currentPhase.scale : 1,
                opacity: running ? 0.22 : 0.1,
              }}
              transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
              className="absolute inset-1 rounded-full bg-[#111111]"
            />
            <motion.div
              animate={{
                scale: running ? currentPhase.scale * 0.88 : 0.92,
              }}
              transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/25 bg-white font-mono text-xs font-semibold text-[#111111]"
            >
              {running ? `${secondsLeft}s` : "4·4"}
            </motion.div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
              Guided Box Breathing · {cycles} cycles
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#111111]">
              {running ? (
                <>
                  {currentPhase.label}{" "}
                  <span className="font-serif italic font-normal text-[#52525B]">
                    slowly...
                  </span>
                </>
              ) : (
                "Press start for a 60-second nervous system reset"
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Start</span>
              </>
            )}
          </button>

          {(running || cycles > 0) && (
            <button
              type="button"
              onClick={reset}
              aria-label="Reset breathing pacer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/[0.09] bg-white text-[#52525B] hover:text-[#111111]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
