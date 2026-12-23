# Healzenic — Pages, Content Structure & Tech Stack

## 1. Recommended Tech Stack (Optimized for Vercel & Open Source)

| Layer | Choice | Why |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, TypeScript)** | First-class support on Vercel, SSR/SSG for the public Open Library (great SEO), and API routes / Server Actions for app logic. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui** | Clean, professional, accessible components built fast; easy for open-source contributors to read and extend. |
| **Charts & Comparisons** | **Recharts** (or Tremor) | Lightweight, responsive charts for comparing current vs. previous month/year health metrics. |
| **Database & Auth** | **Supabase (PostgreSQL + Auth)** | Free tier friendly, seamless Vercel integration, Row-Level Security (RLS) for user health logs, and standard SQL for month/year aggregations. |
| **ORM** | **Drizzle ORM** (or Prisma) | Type-safe queries for PostgreSQL; Drizzle has zero cold-start overhead on Vercel Serverless/Edge. |
| **Validation** | **Zod** | Shared schemas between frontend forms/checklists and backend API validation. |
| **Deployment & CI** | **Vercel + GitHub Actions** | Instant preview deployments on PRs, zero-config production hosting, and automated lint/typecheck/test checks for contributors. |

---

## 2. Pages to Build & Their Contents

### 1. Landing Page (`/`) — *Public*
- **Hero Section:** Clear value proposition ("No smartwatch required. Science-backed daily check-ins for peak performance and longevity.").
- **Two clear CTAs:**
  - *Start Your Daily Check-in* (Sign up / Log in)
  - *Explore the Open Library* (Direct public access, no login)
- **How It Works (3 Steps):**
  1. Quick baseline profile (height, weight, diet type, lifestyle).
  2. 60-second daily checklist + occasional quick check-in forms.
  3. Personalized nutrition (protein/carbs), movement/gym/yoga plans, and month-over-month comparisons.
- **Open-Source Banner:** Link to GitHub repo, hackathon origin story, and transparency pledge.

### 2. Open Library (`/library` and `/library/[slug]`) — *Public, No Login*
- Searchable/filterable index of all research topics:
  - Formulas (BMI, WHtR, BMR/TDEE, Macro targets)
  - Diet Science (Non-Veg, Veg, Vegan)
  - Sleep & Circadian Rhythm
  - Gym vs. No-Gym & Yoga/Breathwork
  - Longevity & Risk Factors (Smoking, Stress, Hydration)
- Each article shows: Summary, Exact Formula/Logic used in Healzenic, Limitations, and Citations.

### 3. Onboarding / Baseline Setup (`/onboarding`) — *Authenticated*
- Quick multi-step form capturing static/semi-static profile data:
  - Age, biological sex (for BMR/macro equations), height, weight, optional waist circumference.
  - Diet preference (**Non-Veg**, **Veg**, **Vegan**).
  - Lifestyle type (desk job, moderate movement, physically active) & gym preference.
  - Smoking/alcohol baseline and primary goal (peak cognitive/physical performance, fat loss, muscle gain, longevity).

### 4. Daily Checklist & Quick Log (`/dashboard` or `/checkin`) — *Authenticated*
- **Today's 60-Second Checklist:**
  - Sleep hours & sleep/wake consistency
  - Water intake target met
  - Diet adherence & protein/carb goal check
  - Movement / workout / yoga / breathwork completed
  - Smoking-free / habit check & subjective energy/focus rating (1–5)
- **Occasional Quick Forms (Prompted weekly/monthly):**
  - Weight & waist update, resting mood/stress check, or lifestyle change prompt.

### 5. Personalized Recommendations Hub (`/recommendations`) — *Authenticated*
- **Macro & Nutrition Card:**
  - Exact daily **Protein (g)**, **Carbohydrates (g)**, and estimated **Calories / Fats** tailored to their goal (peak strength/intelligence + age elongation).
  - Practical meal/food ideas filtered strictly by their **Non-Veg / Veg / Vegan** choice.
- **Movement & Gym Advisor:**
  - Clear verdict: *"Based on your lifestyle, you [do / do not] need a gym."*
  - If they *want* to go to the gym anyway: tailored workout split & focus (e.g., 3-day full-body strength + Zone 2 cardio).
  - If no gym: home/outdoor routine.
- **Yoga & Breathing Routine:**
  - 10–15 minute daily yoga sequence + targeted breathing exercise (e.g., Box Breathing for focus/stress, Nadi Shodhana for recovery) matched to their sleep/stress inputs.

### 6. Progress & Historical Comparison (`/progress`) — *Authenticated*
- **Month-over-Month & Year-over-Year Comparison:**
  - Side-by-side comparison cards and trend charts: *This Month vs. Last Month* and *This Year vs. Last Year*.
  - Metrics compared: Average sleep duration, checklist consistency %, weight/BMI/WHtR trend, protein/carb adherence, smoking/habit streaks, and average energy/focus score.

### 7. Profile & Settings (`/settings`) — *Authenticated*
- Update baseline measurements, switch diet preference (Non-Veg / Veg / Vegan), toggle gym preference, and export personal data (JSON/CSV) or delete account.
