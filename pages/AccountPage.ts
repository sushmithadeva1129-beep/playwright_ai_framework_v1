import { Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /** Verifies the account dashboard is displayed. */
    async isMyAccountPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { level: 2, name: 'My Account', exact: true }).isVisible();
    }
}
