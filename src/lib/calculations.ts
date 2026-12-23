export type BiologicalSex = "male" | "female";
export type DietPreference = "non-veg" | "veg" | "vegan";
export type LifestyleLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "physical";
export type PrimaryGoal =
  | "longevity"
  | "strength"
  | "cognition"
  | "weight";
export type SmokingStatus = "never" | "former" | "occasional" | "daily";

export interface BaselineInput {
  age: number;
  sex: BiologicalSex;
  heightCm: number;
  weightKg: number;
  waistCm?: number;
  diet: DietPreference;
  lifestyle: LifestyleLevel;
  wantsGym: boolean;
  goal: PrimaryGoal;
  smoking: SmokingStatus;
}

export interface BaselineMetrics {
  bmi: number;
  bmiLabel: string;
  whtr: number | null;
  whtrLabel: string | null;
  bmr: number;
  tdee: number;
  proteinGrams: number;
  carbGrams: number;
  gymNeeded: boolean;
  gymVerdict: string;
}

const ACTIVITY_MULTIPLIERS: Record<LifestyleLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  physical: 1.725,
};

export function computeBaselineMetrics(input: BaselineInput): BaselineMetrics {
  const heightM = Math.max(input.heightCm / 100, 0.5);
  const bmi = Number((input.weightKg / (heightM * heightM)).toFixed(1));

  let bmiLabel = "Healthy range";
  if (bmi < 18.5) bmiLabel = "Underweight";
  else if (bmi >= 25 && bmi < 30) bmiLabel = "Overweight";
  else if (bmi >= 30) bmiLabel = "Elevated BMI";

  const whtr =
    input.waistCm && input.waistCm > 0
      ? Number((input.waistCm / input.heightCm).toFixed(2))
      : null;

  let whtrLabel: string | null = null;
  if (whtr !== null) {
    whtrLabel = whtr < 0.5 ? "Optimal (< 0.50)" : "Above 0.50 threshold";
  }

  // Mifflin-St Jeor Equation
  const sexOffset = input.sex === "male" ? 5 : -161;
  const bmr = Math.round(
    10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age + sexOffset
  );
  const tdee = Math.round(bmr * ACTIVITY_MULTIPLIERS[input.lifestyle]);

  // Protein & Carb targets tuned for goal + diet bioavailability buffer for vegan
  const dietBuffer = input.diet === "vegan" ? 1.1 : 1.0;
  const proteinPerKg =
    input.goal === "strength"
      ? 1.6
      : input.goal === "weight"
        ? 1.5
        : 1.25;
  const proteinGrams = Math.round(input.weightKg * proteinPerKg * dietBuffer);

  const carbPerKg =
    input.goal === "strength"
      ? 4.2
      : input.goal === "cognition"
        ? 3.8
        : input.goal === "weight"
          ? 2.8
          : 3.4;
  const carbGrams = Math.round(input.weightKg * carbPerKg);

  // Gym necessity logic from Open Library
  const gymNeeded =
    input.lifestyle === "sedentary" ||
    input.lifestyle === "light" ||
    input.goal === "strength";

  let gymVerdict =
    "Your daily lifestyle already provides strong baseline movement—home bodyweight + daily yoga is sufficient.";
  if (gymNeeded && input.wantsGym) {
    gymVerdict =
      "Recommended: 3x/week Full-Body Strength + Zone 2 Cardio, paired with daily yoga & breathwork.";
  } else if (gymNeeded && !input.wantsGym) {
    gymVerdict =
      "Beneficial for your lifestyle, though you can start with structured home resistance + brisk Zone 2 walks.";
  } else if (!gymNeeded && input.wantsGym) {
    gymVerdict =
      "Not strictly required for your active lifestyle, but if you enjoy the gym, focus on mobility + targeted strength.";
  }

  return {
    bmi,
    bmiLabel,
    whtr,
    whtrLabel,
    bmr,
    tdee,
    proteinGrams,
    carbGrams,
    gymNeeded,
    gymVerdict,
  };
}
