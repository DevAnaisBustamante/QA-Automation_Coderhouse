import fs from 'node:fs';
import path from 'node:path';
import { test as baseTest } from './baseTest';
import { LoginPage } from '../pages/LoginPage';
import {env} from '../config/env';

type AuthWorkerFixtures = { authStatePath: string };

export const authtest = baseTest.extend<{}, AuthWorkerFixtures>({
    authStatePath: [
        async ({browser}, use, workerInfo) => {
            const filePath = path.join('playwright/.auth', `${workerInfo.workerIndex}.json`);
            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            const context = await browser.newContext({baseURL: workerInfo.project.use.baseURL});
            const page = await context.newPage();
            const loginPage = new LoginPage(page);
            await loginPage.goto();
            await loginPage.login(env.qaUser, env.qaPassword);
            await page.waitForURL(/inventory\.html/);
            await context.storageState({ path: filePath });
            await context.close();
            await use(filePath);
        },
        { scope: 'worker'},
    ],

    storageState: async ({ authStatePath }, use) => {
        await use(authStatePath);
    },

    inventoryPage: async ({ inventoryPage }, use) => {
        await inventoryPage.goto();
        await use(inventoryPage);
    },

});

export { expect } from '@playwright/test';
