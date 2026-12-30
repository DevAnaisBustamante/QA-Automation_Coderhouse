import {test, expect} from '../fixtures/baseTest';
import {env} from '../config/env';

test.describe('SauceDemo - Login', () => {
    test('muestra el formulario de login', async ({loginPage}) => {
        await expect(loginPage.getUsernameInput()).toBeVisible();
        await expect(loginPage.getPasswordInput()).toBeVisible();
        await expect(loginPage.getLoginButton()).toBeVisible();
    });

    test('permite iniciar sesion con credenciales validas', async ({loginPage, inventoryPage, page}) => {
        await loginPage.login(env.qaUser, env.qaPassword);
        await expect(page).toHaveURL(/inventory\.html/);
        await expect(inventoryPage.getTitle()).toBeVisible();
    });

    test('muestra un mensaje de error al iniciar sesion con credenciales invalidas', async ({loginPage, page}) => {
        await loginPage.login(env.qaUser, 'invalid_password');

        await expect(loginPage.getErrorMessage()).toContainText('Username and password do not match');
        await expect(page).not.toHaveURL(/inventory\.html/);
    });

});