import {test, expect} from '@playwright/test';
import { LoginPage } from '../page/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';
// une fonction réutilisables--------------
test.describe('Login test ', () => {

    test ('Connexion utilisateur', { tag: '@smoke'},async ({page})=> {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    //await loginPage.login(connexion.username, connexion.password);
    await loginPage.login(connexion[0].username, connexion[0].password);

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', {exact: true})).toBeVisible();
});


//test ('connexion reussie', async ({page}) => {
    //await page.goto ('https://www.saucedemo.com');
    //await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    //await page.getByLabel('Password', { exact: true }).fill('secret_sauce');
    //await page.locator('[data-test="login-button"]').click();
    //await(page).toHaveURL ('https://www.saucedemo.com/inventory.html');
   // await page.locator('span.title:visible').click();


test('Connexion utilisateur bloqué', async ({page})=> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(connexion[1].username, connexion[1].password);
    await expect (loginPage.errorMessage).toContainText('Sorry, this user has been locked out')
    //await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
    //await page.getByLabel('Password', { exact: true }).fill('secret_sauce');
    //await page.locator('[data-test="login-button"]').click();
    //await page.locator(':text-is("Epic sadface: Sorry, this user has been locked out.")').click();
 });


test('Connexion mdp invalide',  { tag: '@smoke'},async ({page})=> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(connexion[2].username, connexion[2].password);
    //await page.goto ('https://www.saucedemo.com');
    //await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    //await page.getByLabel('Password', { exact: true }).fill('secret');
    await page.locator('#login-button').click();
    //await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('do not match any user');
 });


 // cas de test avec boucle pour tester plusieurs login et mdp
 test('login avec plusieurs utilisateurs', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(); 

    for (const user of users) {
        await loginPage.login(user.username, user.password);

        console.log(`Test de connexion pour l'utilisateur : ${user.username}et ${user.password}`);
        console.log(`Message d'erreur attendu: ${user.error}`);
    }
});
 });