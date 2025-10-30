import { test, expect } from "@playwright/test";

test("Successful Sign Up with valid data", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
  await page.getByRole("textbox", { name: "Username" }).fill("annna2025");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("annna.test@maildrop.cc");
  await page.getByRole("textbox", { name: "Password" }).fill("Pa$$word");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.locator("#app")).toContainText("annna2025");
  await page.getByRole("link", { name: "annna2025" }).click();
  await expect(
    page
      .locator("#app div")
      .filter({ hasText: "annna2025 Edit Profile" })
      .nth(1)
  ).toBeVisible();
});

test("Sign Up with already registered email", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("TestName");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("annna.test@maildrop.cc");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page
    .getByRole("textbox", { name: "Password" })
    .fill("Testnamepa$$word");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByText("email is already taken.")).toBeVisible();
  await expect(page.locator("#app")).toContainText("email is already taken.");
});

test("should show validation error for invalid email", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");

  await page.getByRole("textbox", { name: "Username" }).fill("Newtest");
  await page.getByRole("textbox", { name: "Email" }).fill("newtest@maildrop");
  await page.getByRole("textbox", { name: "Password" }).fill("newtestPa$$word");
  await page.getByRole("button", { name: "Sign up" }).click();

  const errorMessage = page.getByText("email is invalid");
  await expect(errorMessage).toBeVisible();
});
