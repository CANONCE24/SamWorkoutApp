const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(process.env.APP_URL || "http://localhost:8092");
    await page.getByLabel("Your first name").fill("Sam");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "Build my plan", exact: true }).click();
    await page.getByRole("tab", { name: /Fuel/ }).click();
    await page.getByRole("button", { name: "Browse 7-Eleven picks", exact: true }).click();
    await page.getByText("Hard-boiled eggs", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Up to ₱50", exact: true }).click();
    await page.getByText("Roasted peanuts", { exact: true }).waitFor();
    assert.equal(await page.getByText("Hard-boiled eggs", { exact: true }).count(), 0);
    await page.getByRole("button", { name: "20g+ protein", exact: true }).click();
    await page.getByText(/No picks match these filters/).waitFor();
    await page.getByRole("button", { name: "Up to ₱100", exact: true }).click();
    await page.getByText("Canned tuna", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Vegetarian", exact: true }).click();
    await page.getByText(/No picks match these filters/).waitFor();
    await page.getByRole("button", { name: "All protein picks", exact: true }).click();
    await page.getByText("Hard-boiled eggs", { exact: true }).waitFor();
    assert.equal(await page.getByText("Canned tuna", { exact: true }).count(), 0);
    await page.screenshot({ path: "tests/convenience-foods.png", fullPage: true });
    await page.getByRole("button", { name: "Hide 7-Eleven picks", exact: true }).click();
    assert.equal(await page.getByText("Hard-boiled eggs", { exact: true }).count(), 0);
    assert.deepEqual(errors, []);
    console.log("PASS: mobile food list, budget/protein filters, empty state, vegetarian filtering and collapse.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
