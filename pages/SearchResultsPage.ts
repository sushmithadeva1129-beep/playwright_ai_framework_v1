import { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly productLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productLink = page.locator('.product-thumb').getByRole('link', { name: 'MacBook', exact: true }).first();
    }

    /** Verifies that the requested product appears in search results. */
    async hasProduct(productName: string): Promise<boolean> {
        return this.page.locator('.product-thumb').getByRole('link', { name: productName, exact: true }).first().isVisible();
    }

    /** Opens a product from the search results. */
    async openProduct(productName: string): Promise<void> {
        await this.page.locator('.product-thumb').getByRole('link', { name: productName, exact: true }).first().click();
    }
}
