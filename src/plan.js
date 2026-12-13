export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const defaults = {
  name: "",
  goal: "Build strength",
  minutes: 45,
  days: [0, 2, 4],
  diet: "Everything",
  level: "New to the gym",
};
export const exercises = [
  {
    id: "squat",
    name: "Bodyweight Squat",
    reps: "8?12 reps",
  },
  {
    id: "push",
    name: "Push-up",
    reps: "8?12 reps",
  },
  {
    id: "row",
    name: "Seated Cable Rows",
    reps: "10?12 reps",
  },
  {
    id: "bridge",
    name: "Glute bridge",
    reps: "10?12 reps",
  },
  {
    id: "press",
    name: "Dumbbell Shoulder Press",
    reps: "8?10 reps",
  },
  {
    id: "calf",
    name: "Standing Calf Raises",
    reps: "12?15 reps",
  },
];
const upper = [
  {
    id: "Dumbbell_Bench_Press",
    name: "Dumbbell Bench Press",
    reps: "8-12 reps",
  },
  { id: "row", name: "Seated Cable Rows", reps: "8-12 reps" },
  {
    id: "Wide-Grip_Lat_Pulldown",
    name: "Wide-Grip Lat Pulldown",
    reps: "10-12 reps",
  },
  { id: "press", name: "Dumbbell Shoulder Press", reps: "8-12 reps" },
  {
    id: "Dumbbell_Bicep_Curl",
    name: "Dumbbell Bicep Curl",
    reps: "10-15 reps",
  },
];
const lower = [
  { id: "Leg_Press", name: "Leg Press", reps: "10-12 reps" },
  { id: "Dumbbell_Lunges", name: "Dumbbell Lunges", reps: "8-10 reps per leg" },
  { id: "bridge", name: "Glute bridge", reps: "12-15 reps" },
  { id: "calf", name: "Standing Calf Raises", reps: "12-15 reps" },
];
export function makePlan(profile) {
  const selected = [...new Set(profile.days)].sort((a, b) => a - b);
  const strengthDays = [];
  selected.forEach((i) => {
    if (
      strengthDays.length >= 4 ||
      (strengthDays.includes(i - 1) && strengthDays.includes(i - 2))
    )
      return;
    if (i === 6 && selected.includes(0)) return;
    strengthDays.push(i);
  });
  return DAYS.map((day, i) => {
    const base = {
      day,
      index: i,
      minutes: profile.minutes,
      sets: 0,
      exercises: [],
    };
    if (!selected.includes(i))
      return { ...base, type: "Rest", title: "Recharge & recover", minutes: 0 };
    const slot = strengthDays.indexOf(i);
    if (slot < 0)
      return { ...base, type: "Cardio", title: "Gym cardio & recovery" };
    const count = profile.minutes === 20 ? 3 : profile.minutes === 30 ? 4 : 5;
    const full =
      strengthDays.length === 3 && slot === 2 && i - strengthDays[slot - 1] > 1;
    const list = full
      ? [upper[2], lower[0], upper[0], lower[2], upper[1]]
      : slot % 2
        ? lower
        : upper;
    return {
      ...base,
      type: "Strength",
      title: full
        ? "Full body - gym foundations"
        : slot % 2
          ? "Lower body - legs & glutes"
          : "Upper body - push & pull",
      sets:
        profile.level === "Some experience" && profile.minutes >= 45 ? 3 : 2,
      exercises: list.slice(0, count),
    };
  });
}
export const meals = {
  Everything: [
    [
      "Banana overnight oats",
      "Oats, milk or fortified soy milk, banana, and chia seeds.",
      "Mix oats and milk, refrigerate overnight, then add sliced banana.",
      "Berry yogurt bowl",
      "Plain yogurt, oats, berries, and seeds.",
    ],
    [
      "Chicken & rice bowl",
      "Chicken, brown rice, broccoli, carrots, and olive oil.",
      "Cook chicken thoroughly; serve with rice and steamed vegetables.",
      "Tuna & chickpea salad",
      "Tuna, chickpeas, greens, tomatoes, and whole-grain bread.",
    ],
    [
      "Salmon dinner plate",
      "Salmon, sweet potato, and a generous side of greens.",
      "Bake salmon until cooked through. Roast sweet potato and serve with greens.",
      "Chicken vegetable soup",
      "Chicken, mixed vegetables, beans, and whole-grain bread.",
    ],
  ],
  Vegetarian: [
    [
      "Peanut butter banana oats",
      "Oats, fortified soy milk, banana, and peanut butter.",
      "Cook oats in soy milk, then top with banana and peanut butter.",
      "Berry soy yogurt bowl",
      "Fortified soy yogurt, berries, oats, and seeds.",
    ],
    [
      "Chickpea rainbow bowl",
      "Chickpeas, brown rice, cucumber, carrots, and tahini.",
      "Rinse chickpeas, cook rice, and assemble with vegetables and tahini.",
      "Lentil vegetable soup",
      "Lentils, tomatoes, carrots, spinach, and whole-grain bread.",
    ],
    [
      "Tofu vegetable stir-fry",
      "Tofu, broccoli, bell peppers, and brown rice.",
      "Pan-cook tofu, add vegetables, and serve with rice and a light soy sauce.",
      "Bean & sweet potato bowl",
      "Beans, roasted sweet potato, greens, and avocado.",
    ],
  ],
  "Filipino-inspired": [
    [
      "Eggs, rice & fruit",
      "Eggs, rice, sautéed tomatoes, and a banana.",
      "Cook eggs to your liking; serve with rice, tomatoes, and fresh fruit.",
      "Banana oatmeal",
      "Oats, milk or fortified soy milk, banana, and seeds.",
    ],
    [
      "Chicken tinola",
      "Chicken, sayote or green papaya, malunggay, ginger, and rice.",
      "Simmer chicken with ginger until cooked through; add vegetables and serve with rice.",
      "Ginisang monggo",
      "Mung beans, malunggay, tomatoes, tofu, and rice.",
    ],
    [
      "Grilled fish & vegetables",
      "Boneless fish, rice, steamed pechay, and tomato salad.",
      "Cook fish thoroughly and serve with rice and generous vegetables.",
      "Tofu adobo bowl",
      "Tofu, vinegar, light soy sauce, rice, and sautéed vegetables.",
    ],
  ],
};
export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
