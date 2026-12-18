import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly accountControl: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchField: Locator;
    private readonly searchButton: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and stable page selectors
        const accountArea = page.locator('#top');
        this.accountControl = accountArea.getByRole('button', { name: 'My Account' })
            .or(accountArea.getByRole('link', { name: 'My Account' }));
        this.registerLink = page.locator('#top').getByRole('link', { name: 'Register' });
        this.loginLink = page.locator('#top').getByRole('link', { name: 'Login' });
        this.logoutLink = page.locator('#top').getByRole('link', { name: 'Logout' });
        this.searchField = page.getByPlaceholder('Search');
        this.searchButton = page.locator('#search button');
        this.shoppingCartLink = page.locator('#top').getByRole('link', { name: 'Shopping Cart' });
    }

    /** Opens My Account registration. */
    async openRegistration(): Promise<void> {
        await this.accountControl.click();
        await this.registerLink.click();
    }

    /** Opens My Account login. */
    async openLogin(): Promise<void> {
        await this.accountControl.click();
        await this.loginLink.click();
    }

    /** Logs out of the authenticated account. */
    async logout(): Promise<void> {
        await this.accountControl.click();
        await this.logoutLink.click();
    }

    /** Searches for a product from the header. */
    async search(productName: string): Promise<void> {
        await this.searchField.fill(productName);
        await this.searchField.press('Enter');
    }

    /** Opens the shopping cart. */
    async openShoppingCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }
}
