import type { Page, Locator } from '@playwright/test';
import {env} from '../config/env';

export class TodoPage {
  private readonly newTodoInput: Locator;
  private readonly todoItems: Locator;

    constructor(private readonly page: Page) {
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list > li');
  } 

    async goto(): Promise<void> {
    await this.page.goto(env.todoURL);
    }

    async addTodoItem(todoText: string): Promise<void> {
    await this.newTodoInput.fill(todoText);
    await this.newTodoInput.press('Enter');
    }

    async completeTodo(text: string): Promise<void> {
        await this.getTodo(text).getByRole('checkbox').check();
    }

    getTodo(text: string): Locator {
        return this.todoItems.filter({hasText:text});
    }

    getTodos(): Locator {
        return this.todoItems;
    }

}