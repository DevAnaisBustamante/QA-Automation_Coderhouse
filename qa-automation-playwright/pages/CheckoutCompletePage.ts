import { type Locator, type Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.completeHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  getCompleteHeader(): Locator {
    return this.completeHeader;
  }
}
