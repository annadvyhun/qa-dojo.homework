import { test, expect } from "@playwright/test";

test("TC-01 Should successfully order coffee", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Con Panna"]').click();
  await page.locator('[data-test="checkout"]').click();
  //await page.getByRole("textbox", { name: "Name" }).press("CapsLock");
  await page.getByRole("textbox", { name: "Name" }).fill("Anna");
  //await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("anna.test@test.com");
  await page.getByRole("checkbox", { name: "Promotion checkbox" }).check();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(
    page.getByRole("button", { name: "Thanks for your purchase." })
  ).toBeVisible();
  await page.goto("https://coffee-cart.app/");
  await page.goto("https://coffee-cart.app/");
});

test("TC-02 Should display added products in the cart", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Cafe_Latte"]').click();
  await page.locator('[data-test="Espresso_Con Panna"]').click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(page.getByText("Cafe Latte$16.00 x 1+-$16.00x")).toBeVisible();
  await expect(page.getByText("Espresso Con Panna$14.00 x 1")).toBeVisible();
  //await page.goto("https://coffee-cart.app/cart");
  //await page.goto("https://coffee-cart.app/cart");
});

test("TC-03 Should display empty cart after removing all products", async ({
  page,
}) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="Cappuccino"]').click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(
    page.getByText(
      "Cappuccino x 1+-Espresso x 1+-Espresso Macchiato x 1+-Total: $41.00Payment"
    )
  ).toBeVisible();
  await page.getByRole("button", { name: "Remove all Cappuccino" }).click();
  await page
    .getByRole("button", { name: "Remove all Espresso", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Remove all Espresso Macchiato" })
    .click();
  await expect(page.getByRole("paragraph")).toContainText(
    "No coffee, go add some."
  );
  //await page.goto("https://coffee-cart.app/cart");
  //await page.goto("https://coffee-cart.app/cart");
});

test("TC-04 Should update product quantity in the cart", async ({ page }) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(page.getByText("Espresso$10.00 x 1+-$10.00x")).toBeVisible();
  await expect(page.getByText("Espresso Macchiato$12.00 x 1")).toBeVisible();
  await page
    .getByRole("button", { name: "Add one Espresso", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Add one Espresso Macchiato" })
    .click();
  await expect(page.getByText("Espresso$10.00 x 2+-$20.00x")).toBeVisible();
  await expect(page.getByText("Espresso Macchiato$12.00 x 2")).toBeVisible();
  //await page.goto("https://coffee-cart.app/cart");
  //await page.goto("https://coffee-cart.app/cart");
});

test("TC-05 Should update quantity in cart after confirming popup", async ({
  page,
}) => {
  await page.goto("https://coffee-cart.app/");
  await page.locator('[data-test="Americano"]').click();
  await page.locator('[data-test="Americano"]').click();
  await page.locator('[data-test="Americano"]').click();
  await page.getByRole("button", { name: "Yes, of course!" }).click();
  await expect(page.getByLabel("Cart page")).toContainText("cart (4)");
});
