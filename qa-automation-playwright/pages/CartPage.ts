import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly itemNames: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  //Método para obtener los nombres de los productos en el carrito
  getItemNames(): Locator {
    return this.itemNames;
  }
  
}
