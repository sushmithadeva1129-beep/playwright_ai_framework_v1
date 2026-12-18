/**
 * Test Case: End-to-end OpenCart shopping journey
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow @master @sanity @regression @web', async ({
    page,
    homePage,
    registrationPage,
    loginPage,
    accountPage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    const timestamp = Date.now();
    const [emailLocalPart] = RandomDataUtil.getEmail().split('@');
    const email = `${emailLocalPart}_${timestamp}@example.com`;
    const password = RandomDataUtil.getPassword(12);
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const product = Helper.getProductDetails();

    await test.step('1-3) Register a unique customer', async () => {
        await homePage.openRegistration();
        await registrationPage.register(firstName, lastName, email, password);
        await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!' })).toBeVisible();
        await registrationPage.continueToAccount();
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('4) Log out', async () => {
        await homePage.logout();
        await expect(page.getByRole('heading', { name: 'Account Logout', exact: true })).toBeVisible();
    });

    await test.step('5-6) Log in again with newly created credentials', async () => {
        await homePage.openLogin();
        await loginPage.login(email, password);
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('7-9) Search, open, and add the product', async () => {
        await homePage.search(product.productName);
        expect(await searchResultsPage.hasProduct(product.productName)).toBeTruthy();
        await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductDisplayed(product.productName)).toBeTruthy();
        await productPage.addToCart(product.productQuantity);
    });

    await test.step('10-14) Open cart and verify product, quantity, price, and total', async () => {
        await homePage.openShoppingCart();
        expect(await cartPage.hasProduct(product.productName)).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe(product.productQuantity);
        expect(await cartPage.getProductPrice()).toBe(product.totalPrice);
        expect(await cartPage.getCartTotal()).toBe(product.totalPrice);
    });

    console.log('✅ End-to-end shopping flow completed successfully!');
});
