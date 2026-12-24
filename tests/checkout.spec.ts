import {test, expect} from '@playwright/test';
import {LoginPage} from '../page/LoginPage';
import {InventoryPage} from '../page/InventoryPage';
import {CartePage} from '../page/CartePage';
import { CheckoutPage } from '../page/CheckoutPage';
import {uniqueName,uniqueLastName, randomPostalCode} from '../helpers/random';

test.describe('Tests du panier', () => {
    test('Checkout check', async ({page}) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartePage(page);
        const checkoutPage = new CheckoutPage(page);
        
        //login avec un utilisateur valide
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        // vérifier produit au panier
        await inventoryPage.addBackpackToCart();
        
        // Ouvrir le panier
        await inventoryPage.openCart();

        // Cliquer sur le bouton de checkout
        await cartPage.checkout();

        await checkoutPage.fillInformation(uniqueName('Client'), uniqueLastName('Client'), randomPostalCode());
      
        await checkoutPage.finish();

        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await checkoutPage.completeHeaderCheck();

    });
});