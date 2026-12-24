//import {test as base} from '@playwright/test';
import { test as base } from 'playwright-bdd';
import { LoginPage } from "../page/LoginPage";
import { InventoryPage } from '../page/InventoryPage';
import { CartePage } from '../page/CartePage';
import { CheckoutPage } from '../page/CheckoutPage';

// La liste de nos fixtures et leur type
type MyFixtures = {
    outilConnexion: LoginPage;
    inventoryPage: InventoryPage;
    cartePage: CartePage;
    checkoutPage: CheckoutPage; 
}; 

// on étend le test Playwright
export const test = base.extend<MyFixtures>({
    outilConnexion: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
    cartePage: async ({ page }, use) => {
        await use(new CartePage(page))
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page))
    },
});

// On ré-exporte expect pour tout importer d'ici
export { expect } from '@playwright/test';