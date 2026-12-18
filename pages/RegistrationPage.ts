import { Locator, Page } from '@playwright/test';

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly telephoneField: Locator;
    private readonly passwordField: Locator;
    private readonly passwordConfirmField: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly submitButton: Locator;
    private readonly successContinueLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles
        this.firstNameField = page.getByRole('textbox', { name: '* First Name' });
        this.lastNameField = page.getByRole('textbox', { name: '* Last Name' });
        this.emailField = page.getByRole('textbox', { name: '* E-Mail' });
        this.telephoneField = page.getByRole('textbox', { name: '* Telephone', exact: true });
        this.passwordField = page.getByRole('textbox', { name: '* Password', exact: true });
        this.passwordConfirmField = page.getByRole('textbox', { name: '* Password Confirm', exact: true });
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.submitButton = page.getByRole('button', { name: 'Continue' });
        this.successContinueLink = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /** Registers a customer and submits the form. */
    async register(firstName: string, lastName: string, email: string, password: string, telephone = '1234567890'): Promise<void> {
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.emailField.fill(email);
        if (await this.telephoneField.isVisible()) {
            await this.telephoneField.fill(telephone);
        }
        await this.passwordField.fill(password);
        if (await this.passwordConfirmField.isVisible()) {
            await this.passwordConfirmField.fill(password);
        }
        await this.privacyPolicyCheckbox.check();
        await this.submitButton.click();
    }

    /** Verifies the registration success page. */
    async isRegistrationSuccessful(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Your Account Has Been Created!' }).isVisible();
    }

    /** Continues from registration success to the account dashboard. */
    async continueToAccount(): Promise<void> {
        await this.successContinueLink.click();
    }
}
