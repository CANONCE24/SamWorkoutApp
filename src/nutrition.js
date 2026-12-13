// Rounded generic estimates per 100 g. Preparation and brands change values.
export const foods = [
  {
    name: "rice",
    label: "Cooked white rice",
    kcal: 130,
    protein: 2.7,
    vegetarian: true,
  },
  {
    name: "chicken",
    label: "Cooked skinless chicken breast",
    kcal: 165,
    protein: 31,
    vegetarian: false,
  },
  {
    name: "egg",
    label: "Whole cooked egg",
    kcal: 155,
    protein: 12.6,
    vegetarian: true,
  },
  {
    name: "tofu",
    label: "Firm tofu",
    kcal: 144,
    protein: 17.3,
    vegetarian: true,
  },
  {
    name: "oats",
    label: "Dry oats",
    kcal: 379,
    protein: 13.2,
    vegetarian: true,
  },
  {
    name: "banana",
    label: "Banana without peel",
    kcal: 89,
    protein: 1.1,
    vegetarian: true,
  },
  {
    name: "milk",
    label: "Whole milk",
    kcal: 61,
    protein: 3.2,
    vegetarian: true,
  },
  {
    name: "lentils",
    label: "Cooked lentils",
    kcal: 116,
    protein: 9,
    vegetarian: true,
  },
  {
    name: "tuna",
    label: "Tuna in water, drained",
    kcal: 116,
    protein: 25.5,
    vegetarian: false,
  },
  {
    name: "broccoli",
    label: "Cooked broccoli",
    kcal: 35,
    protein: 2.4,
    vegetarian: true,
  },
  { name: "oil", label: "Olive oil", kcal: 884, protein: 0, vegetarian: true },
];
export function estimateMeal(text) {
  const parts = text
    .split(/[,\n+]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const items = [],
    errors = [];
  for (const part of parts) {
    const match = part.toLowerCase().match(/^(\d+(?:\.\d+)?)\s*g\s+(.+)$/);
    const food = match && foods.find((f) => f.name === match[2].trim());
    const grams = match ? Number(match[1]) : 0;
    if (!food || grams <= 0 || grams > 3000) {
      errors.push(
        `Check "${part}": use grams and a supported name, e.g. 150g rice.`,
      );
    } else
      items.push({
        ...food,
        grams,
        kcal: (food.kcal * grams) / 100,
        protein: (food.protein * grams) / 100,
      });
  }
  if (!parts.length) errors.push("Enter your foods and portions first.");
  return { items, errors, ...totals(items) };
}
export function totals(entries) {
  return entries.reduce(
    (sum, e) => ({ kcal: sum.kcal + e.kcal, protein: sum.protein + e.protein }),
    { kcal: 0, protein: 0 },
  );
}
export function validTargets(kcal, protein) {
  return (
    Number.isFinite(Number(kcal)) &&
    Number(kcal) >= 500 &&
    Number(kcal) <= 10000 &&
    Number.isFinite(Number(protein)) &&
    Number(protein) >= 10 &&
    Number(protein) <= 500
  );
}
export function mealAdvice(total, targets, diet) {
  if (!targets)
    return "Set your daily targets to compare your logged food. Targets are personal; this app does not infer your needs from a photo.";
  const energy = Math.max(0, targets.kcal - total.kcal);
  const protein = Math.max(0, targets.protein - total.protein);
  if (!energy && !protein)
    return "Your logged food meets both selected targets. These estimates do not assess all nutrients or whether a diet is right for you.";
  const candidate = foods.find(
    (f) => f.name === (diet === "Vegetarian" ? "tofu" : "chicken"),
  );
  const portion = Math.min(
    200,
    Math.max(50, Math.ceil(((protein / candidate.protein) * 100) / 10) * 10),
  );
  const suggestion =
    protein > 0
      ? `One option: ${portion}g ${candidate.label.toLowerCase()} adds about ${Math.round((candidate.kcal * portion) / 100)} kcal and ${Math.round((candidate.protein * portion) / 100)}g protein.`
      : "For more energy, consider rice, oats or fruit alongside your next meal.";
  return `${Math.round(energy)} kcal and ${Math.round(protein)}g protein remaining against your daily targets. ${suggestion} Adjust to appetite and check allergens; this is a daily gap, not an instruction to eat it all now.`;
}
