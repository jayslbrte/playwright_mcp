import { test, expect } from '@playwright/test';

test.describe('SauceDemo checkout - empty cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('An empty cart cannot proceed to checkout', async ({ page }) => {
    // Open the cart without adding any products.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // Checkout must be unavailable when the cart has no items.
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeDisabled();
  });
});
