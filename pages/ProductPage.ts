import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly quantityField: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with stable OpenCart selectors
        this.quantityField = page.locator('#input-quantity');
        this.addToCartButton = page.locator('#button-cart');
    }

    /** Sets the quantity and adds the product to cart. */
    async addToCart(quantity: string): Promise<void> {
        await this.quantityField.fill(quantity);
        await this.addToCartButton.click();
        await this.page.locator('.alert-success').waitFor({ state: 'visible', timeout: 15_000 });
    }

    /** Verifies the product heading is displayed. */
    async isProductDisplayed(productName: string): Promise<boolean> {
        try {
            await this.page.getByRole('heading', { name: productName, exact: true }).waitFor({
                state: 'visible',
                timeout: 15_000,
            });
            return true;
        } catch {
            return false;
        }
    }
}
