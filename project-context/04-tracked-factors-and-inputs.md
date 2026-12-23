# Healzenic — Tracked Factors & User Inputs

To keep friction low while still generating reliable health, performance, and longevity insights without a fitness tracker, inputs are split into **three cadences**:
1. **Onboarding / Baseline Profile** (Set once, updated only when things change)
2. **Everyday Checklist** (Takes < 60 seconds daily)
3. **Occasional Quick Forms** (Weekly or Monthly check-ins)

---

## 1. Onboarding / Baseline Profile (Static & Semi-Static)

| Factor | Input Type | Purpose / Formula Used |
| :--- | :--- | :--- |
| **Age** | Number (years) | Used in Mifflin-St Jeor BMR, age-adjusted protein targets, and longevity benchmarks. |
| **Biological Sex** | Select (Male / Female) | Used in standard BMR equations (Mifflin-St Jeor) and body-composition reference ranges. |
| **Height** | Number (cm or ft/in) | Used for BMI, Waist-to-Height Ratio (WHtR), and ideal body weight ranges. |
| **Starting Weight** | Number (kg or lbs) | Used for BMI, BMR/TDEE, and protein/carb per-kg calculations. |
| **Waist Circumference** *(optional)* | Number (cm or in) | Used for Waist-to-Height Ratio to catch visceral fat risk missed by BMI. |
| **Diet Preference** | Select (**Non-Veg** / **Veg** / **Vegan**) | Filters all meal/food recommendations and adjusts protein bioavailability & micronutrient notes. |
| **Allergies / Restrictions** *(optional)* | Multi-select (Dairy, Nuts, Gluten, Soy, None) | Prevents unsafe food suggestions. |
| **Daily Lifestyle / Occupation** | Select (Sedentary Desk / Lightly Active / Moderately Active / Physically Demanding) | Estimates baseline NEAT & TDEE without a step counter; determines if a gym is necessary. |
| **Gym Preference** | Toggle / Select (No Gym / Have Access or Want to Join) | Determines whether to provide a home/lifestyle plan or a tailored gym workout split. |
| **Primary Goal** | Select (Longevity & Healthy Aging / Peak Strength & Stamina / Cognitive Focus / Weight Management) | Tunes calorie surplus/deficit and macro ratios (protein & carbs). |
| **Smoking / Tobacco Baseline** | Select (Never / Former / Occasional / Daily + cigarettes per day) | Baselines cardiovascular/oxidative risk and tracks smoke-free streaks. |

---

## 2. Everyday Checklist (Daily — Under 60 Seconds)

| Factor | Input Type | Purpose |
| :--- | :--- | :--- |
| **Sleep Duration** | Quick slider / number (hours, e.g., 7.5h) | Tracks sleep debt and cognitive/longevity recovery. |
| **Sleep & Wake Consistency** | Checkbox / Toggle (Slept & woke near target window?) | Measures circadian regularity (key for age elongation & focus). |
| **Sleep Quality** | 1–5 rating (Rested vs. Groggy) | Subjective recovery signal replacing wearable sleep-stage estimates. |
| **Nutrition & Macro Target** | Checklist (Hit protein goal? Hit whole-food carb goal? Avoided ultra-processed sugar?) | Tracks adherence without tedious calorie-by-calorie logging. |
| **Hydration** | Counter / Toggle (Met daily water target, e.g., 2.5–3L) | Supports cognitive performance and metabolic health. |
| **Daily Movement / Workout** | Checklist (Completed planned workout, walk, or active minutes?) | Tracks physical consistency and stamina progression. |
| **Yoga & Breathwork** | Checkbox (Completed daily yoga / breathing session?) | Tracks mobility and parasympathetic/stress recovery. |
| **Smoking / Alcohol Check** | Toggle (Smoke-free today? Alcohol-free today?) | Builds streaks and feeds monthly/yearly risk reduction comparisons. |
| **Cognitive Focus & Energy** | 1–5 quick rating | Measures subjective "peak performance" (mental clarity & physical stamina). |
| **Stress Level** | 1–5 quick rating | Triggers tailored breathing/yoga recommendations on high-stress days. |

---

## 3. Occasional Quick Forms (Weekly / Monthly)

| Factor | Cadence | Input Type | Purpose |
| :--- | :--- | :--- | :--- |
| **Current Weight** | Weekly / Bi-weekly | Number (kg or lbs) | Tracks body composition trend and recalculates protein/carb targets. |
| **Waist Circumference** | Monthly | Number (cm or in) | Updates Waist-to-Height Ratio for month-over-month comparison. |
| **Resting Energy & Stamina Check** | Monthly | Short 3-question rating (Stairs/endurance, afternoon crash, joint stiffness) | Evaluates functional fitness and age-elongation progress without sensors. |
| **Lifestyle / Schedule Shift** | Monthly | Quick confirm ("Has your job activity, diet type, or gym access changed?") | Keeps recommendations aligned with real-life changes. |
| **Dietary Challenges** | Monthly | Multi-select (Struggling with protein, late-night snacking, low energy, none) | Refines practical food swaps within Non-Veg / Veg / Vegan categories. |

---

## 4. Computed Outputs (Derived Automatically)
From the factors above, Healzenic computes and stores snapshots for **month-over-month** and **year-over-year** comparison:
- **BMI & Waist-to-Height Ratio (WHtR)**
- **Estimated BMR & TDEE**
- **Daily Protein Target (g)** & **Daily Carbohydrate Target (g)** (plus healthy fat & fiber guidance)
- **Gym Necessity Verdict** + **Custom Workout / Home Routine**
- **Daily Yoga & Breathing Prescription**
- **Monthly & Yearly Consistency Scores** (Sleep, Nutrition, Movement, Smoke-free days, Energy/Focus average)
