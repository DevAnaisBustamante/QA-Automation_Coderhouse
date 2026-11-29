import { test, expect } from '@playwright/test';

test('Sanity Test: la pagina de inicio de SauceDemo se carga correctamente', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(page.getByText('Swag Labs', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
