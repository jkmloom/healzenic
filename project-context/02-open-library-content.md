# Healzenic — Open Library Content Specification

The **Open Library** (`/library`) is a **public, no-login-required** knowledge base built directly into Healzenic. Its purpose is to document every formula, physiological assumption, recommendation rule, and peer-reviewed research rationale behind the app.

---

## 1. Purpose & Principles of the Open Library
- **Zero paywall, zero login:** Anyone (users, doctors, contributors) can inspect how Healzenic calculates scores and recommendations.
- **Plain-language + Technical clarity:** Each entry should have:
  1. *What it is* (plain summary)
  2. *The exact formula or rule* used in the app
  3. *Why we chose it & its limitations* (especially since we don't use wearables)
  4. *Primary research / institutional references* (WHO, NIH, PubMed studies, ACSM, etc.)

---

## 2. Core Sections to Include

### A. Body Composition & Metabolic Baselines
- **BMI (Body Mass Index):**
  - Formula: $\text{weight (kg)} / \text{height (m)}^2$
  - Reasoning & Limitations: Useful population-level screening tool, but does not distinguish muscle from fat. Explain how we pair it with waist circumference / Waist-to-Height Ratio (WHtR) to avoid misclassifying muscular users.
- **Waist-to-Height Ratio (WHtR):**
  - Rule of thumb: Keep waist circumference $< 0.5 \times \text{height}$ (central adiposity & cardiometabolic risk indicator).
- **BMR & TDEE (Mifflin-St Jeor Equation):**
  - Why Mifflin-St Jeor is preferred over Harris-Benedict for general populations.
  - Activity multipliers (Sedentary to Very Active) mapped to user-reported lifestyle rather than inaccurate wearable step counts.

### B. Nutrition: Protein, Carbohydrates & Longevity
- **Protein Requirements for Peak Strength, Stamina & Healthy Aging:**
  - Baseline RDA ($0.8\text{ g/kg}$) vs. optimal targets for active individuals and age-related muscle preservation / sarcopenia prevention ($1.2\text{--}1.8\text{ g/kg}$ depending on activity and goal).
  - *Longevity nuance:* Balancing mTOR stimulation (muscle maintenance) with overall caloric/metabolic health.
- **Carbohydrate Requirements for Cognitive & Physical Performance:**
  - Brain glucose utilization, glycogen replenishment for stamina, and prioritizing low-glycemic, high-fiber whole-food carbs over refined sugars to protect insulin sensitivity (a key driver of biological aging).
- **Diet Category Implementations:**
  - **Non-Veg:** Lean meats, fish (omega-3s for brain & cardiovascular longevity), eggs, dairy, legumes.
  - **Veg:** Dairy (paneer, Greek yogurt/curd), eggs (if ovo-lacto, clearly noted), soy, lentils, legumes, nuts/seeds, complete amino acid pairing.
  - **Vegan:** Soy/tofu/tempeh, seitan, lentils, chickpeas, quinoa, hemp/chia/pumpkin seeds, and explicit **micronutrient watchlists** (Vitamin B12, Omega-3 ALA/DHA-EPA algae, Iron, Zinc, Vitamin D).

### C. Sleep Cycle & Circadian Health
- **Duration & Consistency:** Research on 7–9 hours for adults and the impact of *sleep regularity* (consistent wake/sleep times) on cognitive function, hormone regulation, and cellular repair.
- **Sleep Hygiene Checklist Rationale:** Caffeine cutoff timing, evening screen/blue-light exposure, meal timing before bed, and morning sunlight exposure.

### D. Movement, Gym Necessity & Exercise Programming
- **Do You Need a Gym?**
  - Research on NEAT (Non-Exercise Activity Thermogenesis), walking, bodyweight resistance, and cardiovascular health. Showing when daily lifestyle + home bodyweight/yoga is sufficient vs. when progressive overload in a gym adds distinct value.
- **Gym Workout Frameworks (for users who choose the gym):**
  - **Zone 2 Cardio + VO2 Max:** Strongest epidemiological links to lifespan and mitochondrial health.
  - **Resistance / Strength Training:** Bone density, insulin sensitivity, and functional longevity.
  - Split recommendations matched to user schedule and recovery capacity.

### E. Yoga & Breathing Exercises (Pranayama / Breathwork)
- **Yoga:** Mobility, joint health, balance (fall/injury prevention as we age), and parasympathetic activation.
- **Breathing Exercises:**
  - *Box Breathing / Slow Diaphragmatic Breathing:* Vagus nerve stimulation, cortisol reduction, heart rate variability (HRV) support.
  - *Nadi Shodhana (Alternate Nostril) / Bhramari:* Stress modulation and focus/cognitive clarity.
  - *Safety notes:* Contraindications for breath-retention or vigorous breathwork (e.g., hypertension, pregnancy).

### F. Lifestyle Risk Factors (Smoking, Alcohol, Stress, Hydration)
- **Smoking / Nicotine:** Dose-response relationship with vascular aging, lung capacity, and oxidative stress; recovery timeline milestones after quitting.
- **Hydration:** Baseline fluid intake guidelines adjusted for climate and activity, and its effect on cognitive alertness and kidney/metabolic health.
- **Chronic Stress:** Cortisol's impact on telomere attrition, sleep, and visceral fat.

### G. Methodology & Limitations Disclosure
- An honest, upfront section explaining:
  - What self-reported data can and cannot tell you.
  - Why Healzenic is an **educational & wellness companion, not a medical diagnostic tool**.
  - How our composite "Health & Longevity Score" is weighted and why every weight is open to community debate on GitHub.
