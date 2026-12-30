import { env } from '../config/env';
import { expect, test } from '../fixtures/baseTest';
import { validCheckoutData } from '../data/CheckoutData';

test('E2E: login, seleccion de productos y checkout exitoso', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  checkoutCompletePage,
}) => {
  await test.step('Iniciar sesion con credenciales validas', async () => {
    await loginPage.login(env.qaUser, env.qaPassword);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  await test.step('Agregar dos productos al carrito', async () => {
    await inventoryPage.addTwoProducts();
    await expect(inventoryPage.getCartBadge()).toHaveText('2');
  });

  await test.step('Validar los productos incorporados al carrito', async () => {
    await inventoryPage.openCart();
    await expect(cartPage.getItemNames()).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });

  await test.step('Completar los datos y finalizar la compra', async () => {
    await cartPage.startCheckout();
    await checkoutPage.fillCustomerInformation(
      validCheckoutData
    );
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.getItemNames()).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.getCompleteHeader()).toBeVisible();
  });
});
