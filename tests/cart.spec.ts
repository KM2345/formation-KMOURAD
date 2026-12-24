import {test, expect} from '@playwright/test';
import { LoginPage } from '../page/LoginPage';
import { CartePage } from '../page/CartePage';
import { InventoryPage } from '../page/InventoryPage';

//test ('Ajout panier', async ({page}) => {
   // await page.goto ('https://www.saucedemo.com');
   // await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  //  await page.getByLabel('Password', { exact: true }).fill('secret_sauce');
  //  await page.locator('[data-test="login-button"]').click();
   // await page.locator('#add-to-cart-sauce-labs-backpack').click();
  //  await expect(page.getByText('1', { exact: true })).toBeVisible();
  //  await page.getByRole('button', { name: 'Cart, 1 items' }).click();
   // await expect(page.locator('div.cart_quantity')).toHaveText('1');
  //  await expect(page.locator('.cart_item')).toBeVisible();
  //  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toHaveText('Sauce Labs Backpack');
  //  await expect(page.getByText('$29.99', { exact: true })).toHaveText('$29.99');
 //   await expect(page.getByRole('button', { name: 'Remove' })).toHaveText('Remove');
    
//});

test ('Ajout panier', async ({page}) => {
    const loginpage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartePage = new CartePage(page);

// connexion
    await loginpage.goto();
    await loginpage.login("standard_user", "secret_sauce");

// ajout produit au panier
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

// ouvrire le panier et vérifier que le produit est présent
    await inventoryPage.openCart();
    await expect(cartePage.items).toHaveCount(1);
    
});