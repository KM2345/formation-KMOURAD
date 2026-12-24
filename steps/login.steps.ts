import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages';

// on donne nos fictures à cucumber
const { Given, When, Then } = createBdd(test);

Given('I am on the login page', async ({ outilConnexion }) => {
    await outilConnexion.goto();
});

When ('I enter my username {string}', async({ outilConnexion }, username: string) => {
    await outilConnexion.usernameImput.fill(username);
});

When ('I enter my password {string}', async({ outilConnexion }, password: string) => {
    await outilConnexion.passwordInput.fill(password);
});

When ('I click the login Button', async({ outilConnexion }) => {
    await outilConnexion.LoginButton.click();
});

Then ('I should see the products page', async({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
});

Then('I should see an error message {string}', async ({ outilConnexion }, message: string) => {
  await expect(outilConnexion.errorMessage).toContainText(message);
});