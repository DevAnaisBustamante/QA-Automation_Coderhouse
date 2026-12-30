import { authtest as test, expect } from "../fixtures/authTest";

test.describe('SauceDemo - Inventario(sesion iniciada)', () => {
  test('muestra los productos del inventario', async ({ inventoryPage }) => {
    await expect(inventoryPage.getTitle()).toBeVisible();
  });

    test('agrega dos productos al carrito', async ({ inventoryPage }) => {
        await inventoryPage.addTwoProducts();
        await expect(inventoryPage.getCartBadge()).toHaveText('2');
    });
});