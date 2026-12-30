import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly productsHeading: Locator;
  private readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.productsHeading = page.getByText('Products', { exact: true });
    this.errorMessage = page.locator(
      '[data-test="error"]'
    );
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  //Método para obtener el input de usuario
  getUsernameInput(): Locator {
    return this.usernameInput;
  }

  //Método para obtener el input de contraseña
  getPasswordInput(): Locator {
    return this.passwordInput;
  }

  //Método para obtener el botón de login
  getLoginButton(): Locator {
    return this.loginButton;
  }

  //Método para obtener el heading de productos
  getProductsHeading(): Locator {
    return this.productsHeading;
  }

  //Método para obtener el mensaje de error
  getErrorMessage(): Locator {
    return this.errorMessage;
  }
}
