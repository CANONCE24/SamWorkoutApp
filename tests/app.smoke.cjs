const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") {
      errors.push(m.text());
      console.log("CONSOLE", m.text());
    }
  });
  try {
    await page.goto("http://localhost:8081");
    await page.getByLabel("Your first name").fill("Sam");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "20", exact: true }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page
      .getByRole("button", { name: "Filipino-inspired", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Build my plan", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Mon, Strength", exact: true })
      .click();
    await page.getByText("Upper body - push & pull", { exact: true }).waitFor();
    await page.screenshot({ path: "tests/dashboard.png", fullPage: true });
    await page
      .getByRole("button", { name: "Start workout", exact: true })
      .click();
    await page.getByRole("checkbox").first().click();
    await page.getByText(/Enter 1–100 reps/).waitFor();
    await page
      .getByLabel("Dumbbell Bench Press set 1 reps", { exact: true })
      .fill("10");
    await page
      .getByLabel("Dumbbell Bench Press set 1 complete", { exact: true })
      .click();
    await page.getByText("Skip rest →", { exact: true }).click();
    await page
      .getByLabel("Form guide for Dumbbell Bench Press", { exact: true })
      .click();
    await page.getByText("03 / Form check", { exact: true }).waitFor();
    await page.getByRole("button", { name: "2 · Finish", exact: true }).click();
    await page.screenshot({ path: "tests/exercise.png", fullPage: true });
    await page.getByLabel("Back", { exact: true }).click();
    await page.getByLabel("Minimize workout", { exact: true }).click();
    await page.getByRole("button", { name: "Resume workout", exact: true }).waitFor();
    await page.reload();
    await page
      .getByRole("button", { name: "Resume workout", exact: true })
      .click();
    assert.equal(
      await page
        .getByLabel("Dumbbell Bench Press set 1 reps", { exact: true })
        .inputValue(),
      "10",
    );
    await page
      .getByRole("button", { name: "Finish & save 1 sets", exact: true })
      .click();
    await page.getByText("Workout journal", { exact: true }).waitFor();
    await page.getByRole("tab", { name: /Fuel/ }).click();
    await page.getByText("Eggs, rice & fruit", { exact: true }).waitFor();
    await page.getByLabel("Swap breakfast", { exact: true }).click();
    await page.getByText("Banana oatmeal", { exact: true }).waitFor();
    await page
      .getByLabel("Daily calorie target (kcal)", { exact: true })
      .fill("2000");
    await page
      .getByLabel("Daily protein target (g)", { exact: true })
      .fill("100");
    await page
      .getByRole("button", { name: "Save targets", exact: true })
      .click();
    await page
      .getByLabel("Foods and portions", { exact: true })
      .fill("150g rice, 100g chicken");
    await page
      .getByRole("button", { name: "Calculate meal", exact: true })
      .click();
    await page
      .getByText("Estimated: 360 kcal · 35g protein", { exact: true })
      .waitFor();
    const mealChooser = page.waitForEvent("filechooser");
    await page
      .getByRole("button", { name: "Attach meal photo", exact: true })
      .click();
    await (await mealChooser).setFiles("assets/icon.png");
    await page.getByLabel("Meal photo preview", { exact: true }).waitFor();
    await page
      .getByRole("button", { name: "Confirm eaten & save", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Delete meal", exact: true })
      .waitFor();
    await page.reload();
    await page
      .getByRole("button", { name: "Delete meal", exact: true })
      .waitFor();
    await page.screenshot({ path: "tests/meals.png", fullPage: true });
    await page.getByRole("tab", { name: /Explore/ }).click();
    await page.getByLabel("Search exercises").fill("cable");
    await page.getByText("Seated Cable Rows", { exact: true }).waitFor();
    await page.getByLabel("Search exercises").fill("no-such-exercise");
    await page.getByText(/No matching movements/).waitFor();
    await page.reload();
    await page.getByRole("tab", { name: /Progress/ }).click();
    async function addCheckIn(date, weight) {
      await page
        .getByLabel("Check-in date (YYYY-MM-DD)", { exact: true })
        .fill(date);
      await page
        .getByLabel("Weight in kg (optional)", { exact: true })
        .fill(weight);
      const chooser = page.waitForEvent("filechooser");
      await page
        .getByRole("button", { name: "Choose progress photo", exact: true })
        .click();
      await (await chooser).setFiles("assets/icon.png");
      await page.getByLabel("Check-in preview", { exact: true }).waitFor();
      await page
        .getByRole("button", { name: "Save check-in", exact: true })
        .click();
      await page
        .getByRole("button", { name: `Delete check-in ${date}`, exact: true })
        .waitFor();
    }
    await addCheckIn("2026-01-01", "70");
    await addCheckIn("2026-02-01", "71");
    await page.getByText("31 days · 0 sessions", { exact: true }).waitFor();
    await page.reload();
    await page.getByText("31 days · 0 sessions", { exact: true }).waitFor();
    await page
      .getByText("10 total reps · 0 kg external volume", { exact: true })
      .waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "PASS: onboarding, workout logging/resume, guides, meal estimates and photo uploads, monthly photo comparison, search, and reload persistence; zero runtime errors.",
    );
  } catch (e) {
    await page.screenshot({ path: "tests/failure.png" });
    console.log((await page.locator("body").innerText()).slice(-4000));
    throw e;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
