import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with stable selectors
        this.emailField = page.locator('#input-email');
        this.passwordField = page.locator('#input-password');
        this.continueButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    /** Logs in with customer credentials. */
    async login(email: string, password: string): Promise<void> {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.continueButton.waitFor({ state: 'visible' });
        await this.continueButton.click();
        await this.page.waitForURL(/route=account\/account/, { timeout: 15_000 });
    }
}
