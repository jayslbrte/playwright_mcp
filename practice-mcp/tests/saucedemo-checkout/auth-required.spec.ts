import { test, expect } from '@playwright/test';

test.describe('SauceDemo checkout - authentication required', () => {
  test('Unauthenticated users cannot access checkout information', async ({ page }) => {
    // Direct navigation without a session should redirect to login.
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
  });
});
