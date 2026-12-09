import { test, expect } from '@playwright/test';

test('La página principal carga correctamente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await expect(page).toHaveURL('https://www.saucedemo.com/');

  await expect(
    page.getByText('Swag Labs')
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Login' })
  ).toBeVisible();
});