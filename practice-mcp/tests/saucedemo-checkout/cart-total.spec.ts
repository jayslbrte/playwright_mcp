import { test, expect } from '@playwright/test';

test.describe('SauceDemo checkout - cart total', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Cart displays a calculated total for its items', async ({ page }) => {
    // Add the products and open the cart.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    // The total should equal the sum of both unit prices.
    await expect(page.getByText('$39.98', { exact: true })).toBeVisible();
  });
});
