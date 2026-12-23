"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  computeBaselineMetrics,
  type BaselineInput,
  type BaselineMetrics,
} from "@/lib/calculations";

export const HARDCODED_USER = {
  email: "jkmloom.zohomail.in",
  password: "Jatin@943040",
  name: "jatin kumar mehta",
} as const;

export interface AuthUser {
  name: string;
  email: string;
  provider: "email" | "google";
}

export interface UserBaseline extends BaselineInput {
  allergies: string[];
}

export interface DailyChecklist {
  date: string;
  sleepHours: number;
  sleepConsistent: boolean;
  sleepQuality: number; // 1-5
  hitProtein: boolean;
  hitWholeCarbs: boolean;
  avoidedRefinedSugar: boolean;
  hydrationLiters: number;
  hydrationTargetMet: boolean;
  movementCompleted: boolean;
  yogaBreathworkCompleted: boolean;
  smokeFree: boolean;
  alcoholFree: boolean;
  focusEnergy: number; // 1-5
  stressLevel: number; // 1-5
}

export interface OccasionalCheckin {
  lastUpdated: string;
  currentWeightKg: number;
  waistCm: number;
  stairsEndurance: number; // 1-5
  afternoonCrash: "Rarely" | "Sometimes" | "Often";
  jointStiffness: "None" | "Mild" | "Moderate";
  dietaryChallenge:
    | "None"
    | "Struggling with protein"
    | "Late-night snacking"
    | "Low afternoon energy";
}

export interface WeekStreakState {
  weekStart: string; // YYYY-MM-DD of Monday
  days: boolean[]; // [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  todayIndex: number; // 0=Mon..6=Sun (-1 before mount)
  totalWeeksCompleted: number;
}

interface HealzenicContextValue {
  user: AuthUser | null;
  hydrated: boolean;
  baseline: UserBaseline;
  metrics: BaselineMetrics;
  dailyLog: DailyChecklist;
  occasionalLog: OccasionalCheckin;
  weekStreak: WeekStreakState;
  loginWithCredentials: (
    email: string,
    password: string
  ) => { ok: boolean; error?: string };
  loginWithGoogle: () => void;
  signupUser: (name: string, email: string) => void;
  logout: () => void;
  updateBaseline: (next: Partial<UserBaseline>) => void;
  updateDailyLog: (next: Partial<DailyChecklist>) => void;
  updateOccasionalLog: (next: Partial<OccasionalCheckin>) => void;
  toggleWeekDay: (dayIndex: number) => void;
  resetAllData: () => void;
}

const DEFAULT_BASELINE: UserBaseline = {
  age: 25,
  sex: "male",
  heightCm: 175,
  weightKg: 70,
  waistCm: 80,
  diet: "veg",
  allergies: ["None"],
  lifestyle: "sedentary",
  wantsGym: true,
  goal: "longevity",
  smoking: "never",
};

const todayKey = () => new Date().toISOString().slice(0, 10);

export function getCurrentWeekStart(): string {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  return monday.toISOString().slice(0, 10);
}

export function getTodayWeekIndex(): number {
  const day = new Date().getDay();
  return day === 0 ? 6 : day - 1; // 0=Mon..6=Sun
}

const STATIC_WEEK_STREAK: WeekStreakState = {
  weekStart: "",
  days: [true, true, true, false, false, false, false],
  todayIndex: -1,
  totalWeeksCompleted: 3,
};

const DEFAULT_DAILY_LOG: DailyChecklist = {
  date: "Today",
  sleepHours: 7.5,
  sleepConsistent: true,
  sleepQuality: 4,
  hitProtein: true,
  hitWholeCarbs: true,
  avoidedRefinedSugar: false,
  hydrationLiters: 2.5,
  hydrationTargetMet: true,
  movementCompleted: true,
  yogaBreathworkCompleted: false,
  smokeFree: true,
  alcoholFree: true,
  focusEnergy: 4,
  stressLevel: 2,
};

const DEFAULT_OCCASIONAL_LOG: OccasionalCheckin = {
  lastUpdated: "Dec 2026",
  currentWeightKg: 70,
  waistCm: 80,
  stairsEndurance: 4,
  afternoonCrash: "Rarely",
  jointStiffness: "None",
  dietaryChallenge: "None",
};

const STORAGE_KEY = "healzenic_app_state_v1";

const HealzenicContext = createContext<HealzenicContextValue | null>(null);

export function HealzenicProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [baseline, setBaseline] = useState<UserBaseline>(DEFAULT_BASELINE);
  const [dailyLog, setDailyLog] = useState<DailyChecklist>(DEFAULT_DAILY_LOG);
  const [occasionalLog, setOccasionalLog] = useState<OccasionalCheckin>(
    DEFAULT_OCCASIONAL_LOG
  );
  const [weekStreak, setWeekStreak] =
    useState<WeekStreakState>(STATIC_WEEK_STREAK);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const currentWeek = getCurrentWeekStart();
      const todayIdx = getTodayWeekIndex();
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            user?: AuthUser | null;
            baseline?: UserBaseline;
            dailyLog?: DailyChecklist;
            occasionalLog?: OccasionalCheckin;
            weekStreak?: WeekStreakState;
          };
          if (parsed.user !== undefined) setUser(parsed.user);
          if (parsed.baseline) setBaseline(parsed.baseline);
          if (parsed.dailyLog) setDailyLog(parsed.dailyLog);
          else setDailyLog((prev) => ({ ...prev, date: todayKey() }));
          if (parsed.occasionalLog) setOccasionalLog(parsed.occasionalLog);

          // Automatically roll over streak every new week (Monday)
          if (parsed.weekStreak) {
            if (parsed.weekStreak.weekStart === currentWeek) {
              setWeekStreak({ ...parsed.weekStreak, todayIndex: todayIdx });
            } else {
              const prevCompleted =
                parsed.weekStreak.days.filter(Boolean).length;
              setWeekStreak({
                weekStart: currentWeek,
                days: [false, false, false, false, false, false, false],
                todayIndex: todayIdx,
                totalWeeksCompleted:
                  parsed.weekStreak.totalWeeksCompleted +
                  (prevCompleted >= 5 ? 1 : 0),
              });
            }
          } else {
            setWeekStreak((ws) => ({
              ...ws,
              weekStart: currentWeek,
              todayIndex: todayIdx,
            }));
          }
        } else {
          setDailyLog((prev) => ({ ...prev, date: todayKey() }));
          setWeekStreak((ws) => ({
            ...ws,
            weekStart: currentWeek,
            todayIndex: todayIdx,
          }));
        }
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          baseline,
          dailyLog,
          occasionalLog,
          weekStreak,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, user, baseline, dailyLog, occasionalLog, weekStreak]);

  const metrics = useMemo(() => computeBaselineMetrics(baseline), [baseline]);

  const loginWithCredentials = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (
      cleanEmail === HARDCODED_USER.email.toLowerCase() &&
      password === HARDCODED_USER.password
    ) {
      setUser({
        name: HARDCODED_USER.name,
        email: HARDCODED_USER.email,
        provider: "email",
      });
      return { ok: true };
    }
    return {
      ok: false,
      error:
        "Invalid credentials. Use jkmloom.zohomail.in / Jatin@943040 or Continue with Google.",
    };
  };

  const loginWithGoogle = () => {
    setUser({
      name: HARDCODED_USER.name,
      email: HARDCODED_USER.email,
      provider: "google",
    });
  };

  const signupUser = (name: string, email: string) => {
    setUser({
      name: name.trim() || HARDCODED_USER.name,
      email: email.trim() || HARDCODED_USER.email,
      provider: "email",
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateBaseline = (next: Partial<UserBaseline>) => {
    setBaseline((prev) => ({ ...prev, ...next }));
  };

  const updateDailyLog = (next: Partial<DailyChecklist>) => {
    setDailyLog((prev) => {
      const updated = { ...prev, ...next, date: todayKey() };
      const checks = [
        updated.sleepConsistent,
        updated.hitProtein,
        updated.hitWholeCarbs,
        updated.avoidedRefinedSugar,
        updated.hydrationTargetMet,
        updated.movementCompleted,
        updated.yogaBreathworkCompleted,
        updated.smokeFree,
        updated.alcoholFree,
      ].filter(Boolean).length;
      const todayIdx = getTodayWeekIndex();
      setWeekStreak((ws) => {
        const nextDays = [...ws.days];
        nextDays[todayIdx] = checks >= 5;
        return { ...ws, days: nextDays };
      });
      return updated;
    });
  };

  const toggleWeekDay = (dayIndex: number) => {
    setWeekStreak((ws) => {
      const nextDays = [...ws.days];
      nextDays[dayIndex] = !nextDays[dayIndex];
      return { ...ws, days: nextDays };
    });
  };

  const updateOccasionalLog = (next: Partial<OccasionalCheckin>) => {
    setOccasionalLog((prev) => ({ ...prev, ...next }));
    if (next.currentWeightKg !== undefined || next.waistCm !== undefined) {
      setBaseline((prev) => ({
        ...prev,
        ...(next.currentWeightKg !== undefined
          ? { weightKg: next.currentWeightKg }
          : {}),
        ...(next.waistCm !== undefined ? { waistCm: next.waistCm } : {}),
      }));
    }
  };

  const resetAllData = () => {
    setBaseline(DEFAULT_BASELINE);
    setDailyLog({ ...DEFAULT_DAILY_LOG, date: todayKey() });
    setOccasionalLog(DEFAULT_OCCASIONAL_LOG);
    setWeekStreak({
      ...STATIC_WEEK_STREAK,
      weekStart: getCurrentWeekStart(),
      todayIndex: getTodayWeekIndex(),
    });
  };

  return (
    <HealzenicContext.Provider
      value={{
        user,
        hydrated,
        baseline,
        metrics,
        dailyLog,
        occasionalLog,
        weekStreak,
        loginWithCredentials,
        loginWithGoogle,
        signupUser,
        logout,
        updateBaseline,
        updateDailyLog,
        updateOccasionalLog,
        toggleWeekDay,
        resetAllData,
      }}
    >
      {children}
    </HealzenicContext.Provider>
  );
}

export function useHealzenic() {
  const ctx = useContext(HealzenicContext);
  if (!ctx) {
    throw new Error("useHealzenic must be used inside HealzenicProvider");
  }
  return ctx;
}
