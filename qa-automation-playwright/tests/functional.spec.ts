import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

test('Login exitoso con credenciales válidas', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  await expect(
    page.getByText('Products')
  ).toBeVisible();
});

test('Agregar un producto al carrito', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', {
    name: 'Add to cart'
  }).first().click();

  await expect(
    page.locator('.shopping_cart_link .shopping_cart_badge')
  ).toHaveText('1');
});

test('Login inválido muestra mensaje de error', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('invalid_user');
  await page.getByPlaceholder('Password').fill('invalid_password');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Epic sadface')
  ).toBeVisible();
});