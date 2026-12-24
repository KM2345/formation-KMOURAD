import {Page, Locator} from '@playwright/test';

export class LoginPage {
    // Attributs : ce que la page possède
    page: Page;
    usernameImput: Locator; 
    passwordInput: Locator; 
    LoginButton: Locator;
    errorMessage: Locator;
    

    constructor (page: Page) {
        this.page = page;
        this.usernameImput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.LoginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]')
    }

async goto() {
    await this.page.goto('/');
}
async login(username: string, password: string) {
    await this.usernameImput.fill(username);
    await this.passwordInput.fill(password);
    await this.LoginButton.click();

}
}

