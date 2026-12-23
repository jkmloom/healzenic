export type LibraryCategory =
  | "Body & Metabolism"
  | "Nutrition"
  | "Sleep & Circadian"
  | "Movement & Yoga"
  | "Longevity & Risks";

export interface LibraryArticle {
  slug: string;
  title: string;
  category: LibraryCategory;
  summary: string;
  updatedAt: string;
  readTime: string;
  image: string;
  whatItIs: string;
  formulaTitle: string;
  formulaCode: string;
  reasoningAndLimits: string[];
  references: string[];
}

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  "Body & Metabolism",
  "Nutrition",
  "Sleep & Circadian",
  "Movement & Yoga",
  "Longevity & Risks",
];

export const LIBRARY_ARTICLES: LibraryArticle[] = [
  {
    slug: "bmi-and-waist-to-height",
    title: "BMI & Waist-to-Height Ratio: Screening Without Sensors",
    category: "Body & Metabolism",
    summary:
      "Why pairing classic BMI with Waist-to-Height Ratio (WHtR) catches visceral fat risk that BMI alone misses.",
    updatedAt: "Dec 24, 2026",
    readTime: "4 min read",
    image: "/images/cellular-bone.jpg",
    whatItIs:
      "Body Mass Index (BMI) is a fast population-level weight-to-height screen, while Waist-to-Height Ratio (WHtR) estimates central adiposity—the metabolically active fat most strongly linked to cardiometabolic aging.",
    formulaTitle: "Body Composition Screening Equations",
    formulaCode: `BMI  = weight_kg / (height_m ^ 2)
WHtR = waist_cm / height_cm
Target Healthy WHtR: < 0.50 (keep waist < half your height)`,
    reasoningAndLimits: [
      "BMI alone can misclassify muscular individuals as overweight or miss 'normal-weight' visceral fat.",
      "Adding an optional monthly waist measurement (using a simple tape measure) dramatically improves risk signal without smart scales.",
      "Neither metric directly measures body fat percentage; we treat them as directional trends over months and years.",
    ],
    references: [
      "World Health Organization (WHO) — BMI & Waist Circumference Guidelines",
      "NICE (UK) — Waist-to-height ratio for central adiposity risk assessment",
      "Ashwell et al. — Waist-to-height ratio is a better screening tool than waist circumference and BMI",
    ],
  },
  {
    slug: "mifflin-st-jeor-tdee",
    title: "Mifflin-St Jeor BMR & Lifestyle Activity Multipliers",
    category: "Body & Metabolism",
    summary:
      "How we estimate daily energy expenditure from your job and movement habits—avoiding inaccurate cheap tracker calories.",
    updatedAt: "Dec 24, 2026",
    readTime: "5 min read",
    image: "/images/hero-silhouette.jpg",
    whatItIs:
      "Basal Metabolic Rate (BMR) estimates the calories your body burns at complete rest. Total Daily Energy Expenditure (TDEE) scales BMR using your real-world lifestyle activity level.",
    formulaTitle: "Mifflin-St Jeor Equation",
    formulaCode: `Male:   BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age) + 5
Female: BMR = (10 × weight_kg) + (6.25 × height_cm) - (5 × age) - 161

TDEE = BMR × ActivityMultiplier
  Sedentary (1.2) | Light (1.375) | Moderate (1.55) | Active (1.725)`,
    reasoningAndLimits: [
      "Validation studies show Mifflin-St Jeor predicts resting energy expenditure more reliably than the older Harris-Benedict formula.",
      "Budget fitness trackers routinely over- or under-estimate workout calories by 20–40%, causing users to miscalculate intake.",
      "Individual metabolism varies with thyroid status, lean mass, and genetics—so we recalibrate recommendations from your monthly weight trend.",
    ],
    references: [
      "Mifflin MD et al. (1990) — A new predictive equation for resting energy expenditure in healthy individuals (AJCN)",
      "Academy of Nutrition and Dietetics — Evidence Analysis Library on RMR equations",
    ],
  },
  {
    slug: "protein-carbs-longevity",
    title: "Protein & Carbs for Peak Cognition, Stamina & Longevity",
    category: "Nutrition",
    summary:
      "Calculating daily protein and whole-food carbohydrate targets to fuel brain clarity, strength, and healthy aging.",
    updatedAt: "Dec 24, 2026",
    readTime: "6 min read",
    image: "/images/botanical-light.jpg",
    whatItIs:
      "Adequate protein preserves skeletal muscle and prevents age-related sarcopenia, while unrefined, high-fiber carbohydrates supply steady glucose for cognitive performance and physical stamina.",
    formulaTitle: "Target Macronutrient Ranges",
    formulaCode: `Protein (g/day):
  Baseline Longevity:     1.0 – 1.2 g / kg body weight
  Strength / Peak Perf:   1.4 – 1.8 g / kg body weight

Carbohydrates (g/day):
  3.0 – 5.0 g / kg (scaled to activity & cognitive/stamina demand)
  Priority: Low-glycemic, fiber-rich whole foods (>30g fiber/day)`,
    reasoningAndLimits: [
      "The classic 0.8 g/kg RDA prevents deficiency, not decline; older adults and active individuals need higher protein to maintain lean tissue.",
      "Balancing muscle protein synthesis with overall metabolic health means prioritizing clean protein sources over ultra-processed meats.",
      "Refined sugars spike insulin and accelerate glycation; steady whole-food carbs protect both focus and insulin sensitivity.",
    ],
    references: [
      "PROT-AGE Study Group — Evidence-based recommendations for optimal dietary protein intake in older people",
      "International Society of Sports Nutrition (ISSN) — Position stand on protein and exercise",
      "NIH / Harvard T.H. Chan — Glycemic index, fiber, and cognitive/metabolic longevity",
    ],
  },
  {
    slug: "diet-categories-nonveg-veg-vegan",
    title: "Non-Veg, Veg & Vegan Implementations Without Guesswork",
    category: "Nutrition",
    summary:
      "How Healzenic adapts amino acid pairing, omega-3s, and micronutrient watchlists across all three diet categories.",
    updatedAt: "Dec 24, 2026",
    readTime: "5 min read",
    image: "/images/botanical-light.jpg",
    whatItIs:
      "Every user selects Non-Veg, Veg, or Vegan at onboarding. Healzenic filters all food and protein/carb guidance strictly to that category while flagging critical micronutrients.",
    formulaTitle: "Category-Specific Watchlists",
    formulaCode: `Non-Veg: Lean poultry, fatty fish (EPA/DHA), eggs, dairy + legumes
Veg:     Paneer, Greek yogurt/curd, soy/tofu, lentils + grain pairing
Vegan:   Tofu, tempeh, seitan, chickpeas, quinoa, hemp/chia seeds
         + Mandatory Watchlist: B12, Algae DHA/EPA, Iron, Zinc, Vit D`,
    reasoningAndLimits: [
      "Plant proteins often have slightly lower digestibility than animal proteins; Vegan targets include a ~10% leucine/protein buffer and complementary food pairing.",
      "Vitamin B12 and long-chain Omega-3 (DHA/EPA) are essential for neurological longevity and are explicitly highlighted for Vegan users.",
      "Recommendations use accessible, everyday regional staples rather than expensive specialty supplements.",
    ],
    references: [
      "Academy of Nutrition and Dietetics — Position on Vegetarian and Vegan Diets",
      "British Dietetic Association — Plant-based nutrition and B12/Omega-3 guidance",
    ],
  },
  {
    slug: "sleep-cycle-circadian",
    title: "Sleep Duration & Circadian Regularity Over Sleep Stages",
    category: "Sleep & Circadian",
    summary:
      "Why consistent sleep/wake timing and a 60-second morning hygiene check beat noisy wrist-worn sleep stage scores.",
    updatedAt: "Dec 24, 2026",
    readTime: "4 min read",
    image: "/images/neural-light.jpg",
    whatItIs:
      "Adults generally require 7–9 hours of sleep, but emerging longevity research shows sleep regularity—waking and sleeping within a consistent 45-minute window—strongly predicts cardiovascular and cognitive health.",
    formulaTitle: "Daily Circadian Consistency Metric",
    formulaCode: `Target Duration:   7.0 – 9.0 hours / night
Regularity Window: ±45 min of target bedtime & wake time
Hygiene Signals:   Caffeine cutoff (8h+ pre-bed), morning daylight, low late-screen`,
    reasoningAndLimits: [
      "Consumer wrist trackers frequently misclassify light vs. REM vs. deep sleep compared to polysomnography.",
      "Self-reported duration + wake regularity + morning grogginess score (1–5) gives a high-signal trend without inducing 'orthosomnia' (sleep-tracker anxiety).",
    ],
    references: [
      "Windred et al. (2024, SLEEP) — Sleep regularity is a stronger predictor of mortality risk than sleep duration",
      "CDC / AASM — Adult sleep duration consensus guidelines",
    ],
  },
  {
    slug: "gym-necessity-and-yoga",
    title: "Do You Need a Gym? Lifestyle Splits, Yoga & Breathwork",
    category: "Movement & Yoga",
    summary:
      "Our decision logic for when daily lifestyle movement is enough, what gym split fits if you want one, and daily yoga/pranayama.",
    updatedAt: "Dec 24, 2026",
    readTime: "6 min read",
    image: "/images/cellular-bone.jpg",
    whatItIs:
      "Healzenic evaluates your occupation's daily physical demand (NEAT) and goals to tell you honestly if a gym is necessary—and pairs every plan with joint-preserving yoga and nervous-system breathwork.",
    formulaTitle: "Lifestyle → Training Decision Tree",
    formulaCode: `1. Physically Active Job + General Longevity:
   -> Gym NOT required. Add 15–20m mobility/yoga + 2x bodyweight resistance.
2. Sedentary Desk Job OR Peak Strength Goal:
   -> Gym Recommended (or progressive home resistance).
   -> Split: 3x Full-Body Strength + Zone 2 Cardio (150m/wk).
3. Universal Daily Add-on:
   -> 10m Yoga (spine/hip mobility) + 5m Breathwork (Box / Nadi Shodhana).`,
    reasoningAndLimits: [
      "Zone 2 aerobic capacity (conversational pace) and progressive resistance training are the two strongest exercise predictors of healthspan.",
      "Slow diaphragmatic breathing and Nadi Shodhana stimulate vagal tone and reduce resting cortisol without requiring HRV wearables.",
      "Safety note: vigorous breath retention is contraindicated for uncontrolled hypertension or pregnancy; Healzenic defaults to gentle, safe pacing.",
    ],
    references: [
      "WHO Guidelines on Physical Activity and Sedentary Behaviour",
      "Mandsager et al. (JAMA) — Association of cardiorespiratory fitness with long-term mortality",
      "Zaccaro et al. — How breath-control can change your life: slow breathing psychophysiology",
    ],
  },
  {
    slug: "smoking-hydration-stress",
    title: "Smoking, Hydration & Chronic Stress: Quantifying Daily Drag",
    category: "Longevity & Risks",
    summary:
      "How everyday checklist streaks track vascular recovery, cognitive hydration, and stress load over months and years.",
    updatedAt: "Dec 24, 2026",
    readTime: "4 min read",
    image: "/images/neural-light.jpg",
    whatItIs:
      "Longevity is as much about removing biological drag as adding optimizations. Tracking smoke-free days, baseline hydration, and subjective stress lets you compare risk reduction month-over-month.",
    formulaTitle: "Baseline Risk & Recovery Signals",
    formulaCode: `Hydration Target: ~35 ml × weight_kg (adjusted for heat/training)
Smoke-Free Streak: Cumulative days -> vascular & lung recovery milestones
Stress Trigger:    Rating >= 4/5 -> prompts 5-min evening down-regulation breathwork`,
    reasoningAndLimits: [
      "Smoking accelerates endothelial aging and oxidative stress in a clear dose-response curve; every smoke-free month measurably lowers cardiovascular risk.",
      "Even mild dehydration (1–2%) degrades working memory and afternoon focus.",
    ],
    references: [
      "U.S. Surgeon General — Smoking Cessation Health Benefits Timeline",
      "National Academies — Dietary Reference Intakes for Water",
    ],
  },
];
