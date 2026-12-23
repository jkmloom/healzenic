"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, CornerDownRight, Eye, EyeOff } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HARDCODED_USER, useHealzenic } from "@/context/HealzenicContext";
import { EDITORIAL_EASE, fadeUp } from "@/lib/motion";

type AuthMode = "login" | "signup";

function GoogleGlyph() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function AuthCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithCredentials, loginWithGoogle, signupUser } = useHealzenic();

  const mode: AuthMode =
    searchParams.get("mode") === "signup" ? "signup" : "login";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState<string>(HARDCODED_USER.email);
  const [password, setPassword] = useState<string>(HARDCODED_USER.password);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleModeChange = (nextMode: AuthMode) => {
    setError(null);
    router.replace(`/auth?mode=${nextMode}`, { scroll: false });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "login") {
      const res = loginWithCredentials(email, password);
      if (!res.ok) {
        setError(res.error ?? "Unable to sign in.");
        return;
      }
      router.push("/dashboard");
    } else {
      signupUser(fullName, email);
      router.push("/onboarding");
    }
  };

  const handleGoogleLogin = () => {
    setError(null);
    loginWithGoogle();
    router.push("/dashboard");
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="mx-auto w-full max-w-md"
    >
      <div className="editorial-card rounded-2xl p-6 sm:p-8">
        {/* Mode Switcher with layoutId pill */}
        <div className="grid grid-cols-2 rounded-xl bg-[#F4F4F5] p-1">
          {(["login", "signup"] as const).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleModeChange(tab)}
                className={`relative rounded-lg py-2 text-xs font-medium transition-colors ${
                  active ? "text-[#111111]" : "text-[#52525B] hover:text-[#111111]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  {tab === "login" ? "Sign In" : "Create Account"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Heading */}
        <div className="mt-6">
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[#111111]">
            {mode === "login" ? (
              <>
                Welcome{" "}
                <span className="font-serif italic font-normal">back.</span>
              </>
            ) : (
              <>
                Start your{" "}
                <span className="font-serif italic font-normal">baseline.</span>
              </>
            )}
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#52525B]">
            {mode === "login"
              ? "Continue your 60-second daily check-in and monthly comparisons."
              : "No smartwatch required. Track nutrition, sleep, and longevity openly."}
          </p>
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-black/[0.1] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] shadow-xs transition-colors hover:bg-[#F7F6F2]"
        >
          <GoogleGlyph />
          <span>Continue with Google</span>
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-black/[0.07]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
            or with credentials
          </span>
          <div className="h-px flex-1 bg-black/[0.07]" />
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#D92D20]/25 bg-[#FEF3F2] p-3 text-xs text-[#B42318]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label
                htmlFor="full-name"
                className="block text-xs font-medium text-[#111111]"
              >
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="jatin kumar mehta"
                className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-black/30 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-[#111111]"
            >
              Email / ID
            </label>
            <input
              id="email"
              type="text"
              inputMode="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={HARDCODED_USER.email}
              className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-black/30 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-[#111111]"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-black/[0.09] bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#111111] placeholder:text-[#A1A1AA] focus:border-black/30 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#111111]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#18181B] px-4 py-3 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#27272A]"
          >
            <span>
              {mode === "login"
                ? "Continue to Check-in"
                : "Create Account & Setup Baseline"}
            </span>
            <CornerDownRight className="h-4 w-4 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </form>

        <p className="mt-5 text-center text-[11.5px] leading-relaxed text-[#A1A1AA]">
          Open-source &amp; privacy-first. Just browsing the science?{" "}
          <Link
            href="/library"
            className="font-medium text-[#111111] hover:underline"
          >
            Read the Open Library
          </Link>{" "}
          with no account needed.
        </p>
      </div>
    </motion.div>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <Suspense
          fallback={
            <div className="h-96 w-full max-w-md rounded-2xl bg-white/60 animate-pulse" />
          }
        >
          <AuthCard />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
