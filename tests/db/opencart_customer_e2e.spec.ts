import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';
import dotenv from 'dotenv';

dotenv.config();

const requiresLocalOpenCartStack =
    !process.env.WEB_APP_URL?.includes('localhost') ||
    !process.env.ADMIN_APP_URL ||
    !process.env.DB_HOST ||
    !process.env.DB_NAME;

test.skip(
    Boolean(process.env.CI) && requiresLocalOpenCartStack,
    'DB E2E requires a provisioned local OpenCart frontend, admin portal, and MySQL database.',
);

test('Newly registered customer matches frontend, admin, and MySQL @master @db @e2e', async ({
    page,
    homePage,
    registrationPage,
    adminLoginPage,
    adminCustomersPage,
}) => {
    const timestamp = Date.now();
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `db_${timestamp}@example.com`;
    const password = RandomDataUtil.getPassword(12);

    await test.step('1) Register customer through the frontend', async () => {
        await homePage.openRegistration();
        await registrationPage.register(firstName, lastName, email, password);
        await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!' })).toBeVisible({ timeout: 15_000 });
    });

    await test.step('2) Verify customer in the admin portal', async () => {
        await page.goto(process.env.ADMIN_APP_URL || 'http://localhost/opencart/upload/admin/index.php');
        await adminLoginPage.login(process.env.ADMIN_USERNAME || '', process.env.ADMIN_PASSWORD || '');
        await adminLoginPage.closeSecurityNotificationIfPresent();
        await adminCustomersPage.openAndFilterByEmail(email);
        expect(await adminCustomersPage.hasUniqueCustomer(email), `Admin should contain exactly one customer for ${email}`).toBeTruthy();
        await adminCustomersPage.openCustomer(email);
        const adminCustomer = await adminCustomersPage.getCustomerDetails();
        expect(adminCustomer.firstName, 'Admin first name').toBe(firstName);
        expect(adminCustomer.lastName, 'Admin last name').toBe(lastName);
        expect(adminCustomer.email, 'Admin email').toBe(email);
        expect(adminCustomer.status, 'Admin customer status').toBe('1');
    });

    await test.step('3) Verify customer in MySQL', async () => {
        const [rows] = await executeQuery(
            'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
            [email],
        ) as any[];
        expect(rows.length, `Expected exactly one oc_customer row for ${email}`).toBe(1);
        const customer = rows[0];
        expect(customer.firstname, 'Database first name').toBe(firstName);
        expect(customer.lastname, 'Database last name').toBe(lastName);
        expect(customer.email, 'Database email').toBe(email);
        expect(Number(customer.status), 'Database customer status').toBe(1);
        expect(customer.date_added, 'Database date_added').toBeTruthy();
    });

    console.log('✅ Customer verified across frontend, admin, and MySQL.');
});
