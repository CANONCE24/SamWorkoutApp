import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const source = await readFile(
  new URL("../src/plan.js", import.meta.url),
  "utf8",
);
const { makePlan, defaults, meals, localDate } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
);

test("all weekly availability combinations preserve availability and recovery", () => {
  for (let mask = 1; mask < 128; mask++) {
    const days = Array.from({ length: 7 }, (_, i) => i).filter(
      (i) => mask & (1 << i),
    );
    const plan = makePlan({ ...defaults, days });
    assert.equal(plan.length, 7);
    assert.equal(plan.filter((d) => d.type !== "Rest").length, days.length);
    assert.ok(plan.some((d) => d.type === "Strength"));
    assert.ok(plan.filter((d) => d.type === "Strength").length <= 4);
    plan.forEach((d, i) => {
      if (d.type === "Strength")
        assert.ok(
          !(
            plan[(i + 1) % 7].type === "Strength" &&
            plan[(i + 2) % 7].type === "Strength"
          ),
        );
    });
  }
});
test("short sessions have fewer exercises and beginner volume stays low", () => {
  const short = makePlan({ ...defaults, minutes: 20 })[0];
  const long = makePlan({ ...defaults, minutes: 45 })[0];
  assert.equal(short.exercises.length, 3);
  assert.equal(long.exercises.length, 5);
  assert.equal(long.sets, 2);
  assert.equal(makePlan({ ...defaults, level: "Some experience" })[0].sets, 3);
  assert.equal(
    new Set(long.exercises.map((e) => e.id)).size,
    long.exercises.length,
  );
});
test("all meals include alternatives and preparation guidance", () => {
  Object.values(meals).forEach((menu) => {
    assert.equal(menu.length, 3);
    menu.forEach((meal) => {
      assert.equal(meal.length, 5);
      meal.forEach((text) => assert.ok(text.length > 5));
    });
  });
});
test("journal dates use local calendar dates", () =>
  assert.equal(localDate(new Date(2026, 11, 13, 23, 59)), "2026-12-13"));

test("gym split starts upper, then lower, and uses a balanced third session", () => {
  const plan = makePlan(defaults).filter((d) => d.type === "Strength");
  assert.match(plan[0].title, /Upper body/);
  assert.match(plan[1].title, /Lower body/);
  assert.match(plan[2].title, /Full body/);
  assert.ok(plan[0].exercises.some((e) => e.id === "Dumbbell_Bench_Press"));
  assert.ok(plan[1].exercises.some((e) => e.id === "Leg_Press"));
  const adjacent = makePlan({ ...defaults, days: [0, 2, 3] });
  assert.match(adjacent[3].title, /Upper body/);
});

const nutritionSource = await readFile(
  new URL("../src/nutrition.js", import.meta.url),
  "utf8",
);
const { estimateMeal, totals, mealAdvice, validTargets } = await import(
  `data:text/javascript;base64,${Buffer.from(nutritionSource).toString("base64")}`
);
test("meal estimates scale portions and reject unknown or ambiguous foods", () => {
  const meal = estimateMeal("150g rice, 100g chicken");
  assert.equal(meal.kcal, 360);
  assert.equal(meal.protein, 35.05);
  assert.deepEqual(meal.errors, []);
  for (const text of [
    "",
    "rice",
    "1 cup rice",
    "0g chicken",
    "100g adobo",
    "-50g tofu",
    "5000g rice",
  ])
    assert.ok(estimateMeal(text).errors.length);
  assert.equal(totals([meal, meal]).kcal, 720);
});
test("target advice respects diet and does not prescribe missing targets", () => {
  assert.equal(validTargets("", ""), false);
  assert.equal(validTargets("2000", "100"), true);
  assert.equal(validTargets("Infinity", "100"), false);
  assert.match(
    mealAdvice(
      { kcal: 1000, protein: 20 },
      { kcal: 2000, protein: 100 },
      "Vegetarian",
    ),
    /tofu/,
  );
  assert.match(
    mealAdvice(
      { kcal: 2100, protein: 110 },
      { kcal: 2000, protein: 100 },
      "Everything",
    ),
    /meets both/,
  );
  assert.match(
    mealAdvice({ kcal: 0, protein: 0 }, null, "Everything"),
    /Set your daily targets/,
  );
});
