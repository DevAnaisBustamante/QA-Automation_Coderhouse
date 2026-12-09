import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
});

test('TodoMVC carga con el campo para agregar tareas', async ({ page }) => {
  await expect(page).toHaveURL(/\/todomvc\/#\/$/);
  await expect(
    page.getByRole('heading', { name: 'todos', exact: true })
  ).toBeVisible();
  await expect(
    page.getByPlaceholder('What needs to be done?')
  ).toBeVisible();
});

test('Crear una tarea y verla en la lista', async ({ page }) => {
  const taskTitle = 'Preparar suite de pruebas';
  const newTodo = page.getByPlaceholder('What needs to be done?');

  await newTodo.fill(taskTitle);
  await newTodo.press('Enter');

  await expect(page.getByText(taskTitle, { exact: true })).toBeVisible();
});

test('Marcar una tarea como completada', async ({ page }) => {
  const taskTitle = 'Revisar resultados';
  const newTodo = page.getByPlaceholder('What needs to be done?');

  await newTodo.fill(taskTitle);
  await newTodo.press('Enter');

  const todoItem = page.getByRole('listitem').filter({ hasText: taskTitle });
  const completionCheckbox = todoItem.getByRole('checkbox');

  await completionCheckbox.check();

  await expect(completionCheckbox).toBeChecked();
});
