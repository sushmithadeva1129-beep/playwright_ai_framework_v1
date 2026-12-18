import { Locator, Page } from '@playwright/test';

export class AdminLoginPage {
    private readonly page: Page;
    private readonly usernameField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameField = page.getByRole('textbox', { name: 'Username' });
        this.passwordField = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    /** Logs in to the configured OpenCart admin portal. */
    async login(username: string, password: string): Promise<void> {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/route=common\/dashboard/, { timeout: 15_000 });
    }

    /** Closes the first-run security notification if it is displayed. */
    async closeSecurityNotificationIfPresent(): Promise<void> {
        const dialog = this.page.locator('#modal-security');
        if (await dialog.isVisible()) {
            await dialog.getByRole('button').filter({ hasText: /^$/ }).first().click();
        }
    }
}
