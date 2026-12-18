import { Locator, Page } from '@playwright/test';

export class AdminCustomersPage {
    private readonly page: Page;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailFilter = page.getByRole('textbox', { name: 'E-Mail', exact: true });
        this.filterButton = page.getByRole('button', { name: 'Filter', exact: true });
    }

    /** Opens the admin customers section and filters by email. */
    async openAndFilterByEmail(email: string): Promise<void> {
        await this.page.goto(`${process.env.ADMIN_APP_URL || 'http://localhost/opencart/upload/admin/index.php'}?route=customer/customer&user_token=${await this.userToken()}`);
        await this.emailFilter.fill(email);
        await this.filterButton.click();
    }

    private async userToken(): Promise<string> {
        const match = this.page.url().match(/user_token=([^&]+)/);
        return match ? match[1] : '';
    }

    /** Returns whether exactly one matching customer row is present. */
    async hasUniqueCustomer(email: string): Promise<boolean> {
        const rows = this.page.locator('table tbody tr').filter({ hasText: email });
        return await rows.count() === 1;
    }

    /** Opens the matching customer's edit page. */
    async openCustomer(email: string): Promise<void> {
        const row = this.page.locator('table tbody tr').filter({ hasText: email });
        await row.getByRole('link', { name: 'Edit' }).click();
    }

    /** Reads customer values from the edit form. */
    async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
        return {
            firstName: await this.page.locator('input[name="firstname"]').inputValue(),
            lastName: await this.page.locator('input[name="lastname"]').inputValue(),
            email: await this.page.locator('input[name="email"]').inputValue(),
            status: await this.page.locator('input[name="status"]:checked').count() > 0 ? '1' : '0',
        };
    }
}
