import {test,expect} from '../fixtures/baseTest';

test.describe('SauceDemo - TodoMVC', () => {
  test('debe comenzar sin tareas',async ({todoPage}) => {
    await expect(todoPage.getTodos()).toHaveCount(0);
  });

  test('debe permitir agregar una tarea', async ({todoPage}) => {
    await todoPage.addTodoItem('Comprar leche');
    await expect(todoPage.getTodos()).toHaveCount(1);
    await expect(todoPage.getTodo('Comprar leche')).toBeVisible();
  });

  test('debe permitir completar una tarea', async ({todoPage}) => {
    await todoPage.addTodoItem('Comprar pan');
    await todoPage.completeTodo('Comprar pan');

    const task = todoPage.getTodo('Comprar pan');
    await expect(task.getByRole('checkbox')).toBeChecked();
    await expect(task).toHaveClass(/completed/);
  });

});

