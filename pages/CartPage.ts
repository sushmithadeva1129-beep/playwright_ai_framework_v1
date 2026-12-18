import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTable = page.getByRole('table').filter({ hasText: 'Product Name' }).first();
    }

    /** Verifies the requested product is in the cart. */
    async hasProduct(productName: string): Promise<boolean> {
        try {
            await this.cartTable.getByText(productName, { exact: true }).waitFor({
                state: 'visible',
                timeout: 15_000,
            });
            return true;
        } catch {
            return false;
        }
    }

    /** Verifies cart quantity. */
    async getQuantity(): Promise<string> {
        return (await this.cartTable.locator('input[name^="quantity"]').first().inputValue()).trim();
    }

    /** Verifies product unit price. */
    async getProductPrice(): Promise<string> {
        return (await this.cartTable.locator('tbody tr').first().locator('td').nth(4).innerText()).trim();
    }

    /** Verifies the applicable cart total. */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page.getByRole('row').filter({
            has: this.page.getByText('Total:', { exact: true }),
        });
        return (await totalRow.locator('td').last().innerText()).trim();
    }
}
