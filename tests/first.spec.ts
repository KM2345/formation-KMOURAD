import {test, expect} from '@playwright/test';
test ('la page de conexion s\'affiche', async ({page}) => {
    await page.goto ('https://www.saucedemo.com/');
    await page.locator('[data-test="login-button"]').click();
})
