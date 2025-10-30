import { test, expect } from "@playwright/test";

test("Successful sign-in with valid credentials", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("annna.test@maildrop.cc");
  await page.getByRole("textbox", { name: "Password" }).fill("Pa$$word");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("#app")).toContainText("annna2025");
  await expect(page.getByRole("link", { name: "annna2025" })).toBeVisible();
});

test("test", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("annna.test@maildrop.cc");
  await page.getByRole("textbox", { name: "Password" }).fill("Pa$$word");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("#app")).toContainText("annna2025");
  await expect(page.getByRole("link", { name: "annna2025" })).toBeVisible();
  await page.getByRole("link", { name: "annna2025" }).click();
  await page.getByRole("link", { name: " Edit Profile Settings" }).click();
  await expect(
    page.getByRole("button", { name: "Or click here to logout." })
  ).toBeVisible();
  await page.getByRole("button", { name: "Or click here to logout." }).click();
  await expect(page.getByRole("link", { name: " Sign up" })).toBeVisible();
});

test("Sign  in with invalid password", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("anna.tes@maildrop.cc");
  await page.getByRole("textbox", { name: "Password" }).fill("Pa$$word");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("#app")).toContainText(
    "email or password is invalid"
  );
  await expect(page.getByText("email or password is invalid")).toBeVisible();
});
