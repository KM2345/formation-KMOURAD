import {test, expect } from '../fixtures/pages';

test('connexion', async ({outilConnexion, inventoryPage, cartePage, checkoutPage}) => {
    await outilConnexion.goto();
    await outilConnexion.login('standard_user','secret_sauce');
    await expect(outilConnexion.page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.openCart();
    await expect(cartePage.items).toHaveCount(1);
    await cartePage.checkout();

    await checkoutPage.fillInformation('Jean', 'Dupont','75005');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');

});