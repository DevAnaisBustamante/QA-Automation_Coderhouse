import { type Locator, type Page } from '@playwright/test';
import type { CheckoutData } from '../data/CheckoutData';

export class CheckoutPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly itemNames: Locator;
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.itemNames = page.getByTestId('inventory-item-name');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async fillCustomerInformation(
    data: CheckoutData,
  ): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.postalCodeInput.fill(data.postalCode);
  }

  getItemNames(): Locator {
    return this.itemNames;
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
