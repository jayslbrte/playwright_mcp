import { test, expect } from '@playwright/test';

test.describe('SauceDemo checkout - invalid data', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
  });

  test('Checkout rejects special characters in customer and postal fields', async ({ page }) => {
    // Fill every field with invalid special-character-only data.
    await page.locator('[data-test="firstName"]').fill('!@#$');
    await page.locator('[data-test="lastName"]').fill('<>?/');
    await page.locator('[data-test="postalCode"]').fill('!@#');
    await page.locator('[data-test="continue"]').click();

    // Invalid values must be rejected without advancing to the overview.
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
