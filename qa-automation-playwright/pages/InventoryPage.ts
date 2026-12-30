import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  private readonly title: Locator;
  private readonly backpackAddButton: Locator;
  private readonly bikeLightAddButton: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.backpackAddButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.bikeLightAddButton = page.getByTestId('add-to-cart-sauce-labs-bike-light');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }


  private productCard(productName: string): Locator {
    return this.page.getByTestId('inventory_item').filter({ hasText: productName });
  }

  async addToCart(productName: string): Promise<void> {
    const productCard = this.productCard(productName);
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async addTwoProducts(): Promise<void> {
    await this.backpackAddButton.click();
    await this.bikeLightAddButton.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  //Método para obtener el título de la página
  getTitle(): Locator {
    return this.title;
  }

  //Método para obtener el botón de agregar al carrito del producto "Sauce Labs Backpack"
  getBackpackAddButton(): Locator {
    return this.backpackAddButton;
  }

  //Método para obtener el botón de agregar al carrito del producto "Sauce Labs Bike Light"
  getBikeLightAddButton(): Locator {
    return this.bikeLightAddButton;
  }

  //Método para obtener el badge del carrito
  getCartBadge(): Locator {
    return this.cartBadge;
  }

  getRemoveButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }
}
