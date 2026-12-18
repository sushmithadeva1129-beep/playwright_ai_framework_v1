# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-flow.spec.ts >> End-to-end shopping flow @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping-flow.spec.ts:9:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f8e1]:
  - navigation [ref=f8e2]:
    - generic [ref=f8e3]:
      - button "$ Currency " [ref=f8e7] [cursor=pointer]:
        - strong [ref=f8e8]: $
        - text: Currency
        - generic [ref=f8e9]: 
      - list [ref=f8e11]:
        - listitem [ref=f8e12]:
          - link "" [ref=f8e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f8e15]:
          - link " My Account" [ref=f8e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f8e17]: 
            - text: My Account
        - listitem [ref=f8e19]:
          - link " Wish List (0)" [ref=f8e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f8e21]: 
            - text: Wish List (0)
        - listitem [ref=f8e22]:
          - link " Shopping Cart" [ref=f8e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f8e24]: 
            - text: Shopping Cart
        - listitem [ref=f8e25]:
          - link " Checkout" [ref=f8e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f8e27]: 
            - text: Checkout
  - banner [ref=f8e28]:
    - generic [ref=f8e30]:
      - link [ref=f8e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f8e34]
      - generic [ref=f8e36]:
        - textbox "Search" [ref=f8e37]: MacBook
        - button "" [ref=f8e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f8e43] [cursor=pointer]:
        - generic [ref=f8e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f8e46]:
    - generic: 
    - list [ref=f8e48]:
      - listitem [ref=f8e49]:
        - link "Desktops" [ref=f8e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f8e51]:
        - link "Laptops & Notebooks" [ref=f8e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f8e53]:
        - link "Components" [ref=f8e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f8e55]:
        - link "Tablets" [ref=f8e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f8e57]:
        - link "Software" [ref=f8e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f8e59]:
        - link "Phones & PDAs" [ref=f8e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f8e61]:
        - link "Cameras" [ref=f8e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f8e63]:
        - link "MP3 Players" [ref=f8e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f8e65]:
    - list [ref=f8e66]:
      - listitem [ref=f8e67]:
        - link "" [ref=f8e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f8e70]:
        - link "Search" [ref=f8e71] [cursor=pointer]:
          - /url: index.php?route=product/search&search=MacBook
      - listitem [ref=f8e72]:
        - link "MacBook" [ref=f8e73] [cursor=pointer]:
          - /url: index.php?route=product/product&search=MacBook&product_id=43
    - generic [ref=f8e76]:
      - generic [ref=f8e77]:
        - list [ref=f8e78]:
          - listitem [ref=f8e79]:
            - link [ref=f8e80] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_1-500x500.jpg
              - img "MacBook" [ref=f8e81]
          - listitem [ref=f8e82]:
            - link [ref=f8e83] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_3-500x500.jpg
              - img "MacBook" [ref=f8e84]
          - listitem [ref=f8e85]:
            - link [ref=f8e86] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_2-500x500.jpg
              - img "MacBook" [ref=f8e87]
          - listitem [ref=f8e88]:
            - link [ref=f8e89] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_4-500x500.jpg
              - img "MacBook" [ref=f8e90]
          - listitem [ref=f8e91]:
            - link [ref=f8e92] [cursor=pointer]:
              - /url: image/cache/catalog/demo/macbook_5-500x500.jpg
              - img "MacBook" [ref=f8e93]
        - list [ref=f8e94]:
          - listitem [ref=f8e95]:
            - link "Description" [ref=f8e96]:
              - /url: "#tab-description"
          - listitem [ref=f8e97]:
            - link "Specification" [ref=f8e98] [cursor=pointer]:
              - /url: "#tab-specification"
          - listitem [ref=f8e99]:
            - link "Reviews (0)" [ref=f8e100] [cursor=pointer]:
              - /url: "#tab-review"
        - generic [ref=f8e101]:
          - generic [ref=f8e103]:
            - paragraph [ref=f8e104]: Intel Core 2 Duo processor
            - paragraph [ref=f8e105]: Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the new MacBook is the fastest ever.
            - paragraph [ref=f8e106]: 1GB memory, larger hard drives
            - paragraph [ref=f8e107]: The new MacBook now comes with 1GB of memory standard and larger hard drives for the entire line perfect for running more of your favorite applications and storing growing media collections.
            - paragraph [ref=f8e108]: Sleek, 1.08-inch-thin design
            - paragraph [ref=f8e109]: MacBook makes it easy to hit the road thanks to its tough polycarbonate case, built-in wireless technologies, and innovative MagSafe Power Adapter that releases automatically if someone accidentally trips on the cord.
            - paragraph [ref=f8e110]: Built-in iSight camera
            - paragraph [ref=f8e111]: Right out of the box, you can have a video chat with friends or family,2 record a video at your desk, or take fun pictures with Photo Booth
          - text: "* * *"
      - generic [ref=f8e112]:
        - generic [ref=f8e113]:
          - button "" [ref=f8e114] [cursor=pointer]
          - button "" [ref=f8e116] [cursor=pointer]
        - heading "MacBook" [level=1] [ref=f8e118]
        - list [ref=f8e119]:
          - listitem [ref=f8e120]:
            - text: "Brand:"
            - link "Apple" [ref=f8e121] [cursor=pointer]:
              - /url: index.php?route=product/manufacturer/info&manufacturer_id=8
          - listitem [ref=f8e122]: "Product Code: Product 16"
          - listitem [ref=f8e123]: "Reward Points: 600"
          - listitem [ref=f8e124]: "Availability: Out Of Stock"
        - list [ref=f8e125]:
          - listitem [ref=f8e126]:
            - heading "$602.00" [level=2] [ref=f8e127]
          - listitem [ref=f8e128]: "Ex Tax: $500.00"
        - generic [ref=f8e130]:
          - generic [ref=f8e131]: Qty
          - textbox "Qty" [ref=f8e132]: "1"
          - button "Add to Cart" [ref=f8e133] [cursor=pointer]
        - paragraph [ref=f8e135]:
          - generic [ref=f8e136]: 
          - generic [ref=f8e138]: 
          - generic [ref=f8e140]: 
          - generic [ref=f8e142]: 
          - generic [ref=f8e144]: 
          - link "0 reviews" [ref=f8e146] [cursor=pointer]:
            - /url: ""
          - text: /
          - link "Write a review" [ref=f8e147] [cursor=pointer]:
            - /url: ""
  - contentinfo [ref=f8e148]:
    - generic [ref=f8e149]:
      - generic [ref=f8e150]:
        - generic [ref=f8e151]:
          - heading "Information" [level=5] [ref=f8e152]
          - list [ref=f8e153]:
            - listitem [ref=f8e154]:
              - link "About Us" [ref=f8e155] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f8e156]:
              - link "Delivery Information" [ref=f8e157] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f8e158]:
              - link "Privacy Policy" [ref=f8e159] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f8e160]:
              - link "Terms & Conditions" [ref=f8e161] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f8e162]:
          - heading "Customer Service" [level=5] [ref=f8e163]
          - list [ref=f8e164]:
            - listitem [ref=f8e165]:
              - link "Contact Us" [ref=f8e166] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f8e167]:
              - link "Returns" [ref=f8e168] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f8e169]:
              - link "Site Map" [ref=f8e170] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f8e171]:
          - heading "Extras" [level=5] [ref=f8e172]
          - list [ref=f8e173]:
            - listitem [ref=f8e174]:
              - link "Brands" [ref=f8e175] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f8e176]:
              - link "Gift Certificates" [ref=f8e177] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f8e178]:
              - link "Affiliate" [ref=f8e179] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f8e180]:
              - link "Specials" [ref=f8e181] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f8e182]:
          - heading "My Account" [level=5] [ref=f8e183]
          - list [ref=f8e184]:
            - listitem [ref=f8e185]:
              - link "My Account" [ref=f8e186] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f8e187]:
              - link "Order History" [ref=f8e188] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f8e189]:
              - link "Wish List" [ref=f8e190] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f8e191]:
              - link "Newsletter" [ref=f8e192] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f8e193]
      - paragraph [ref=f8e194]:
        - text: Powered By
        - link "OpenCart" [ref=f8e195] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: TheTestingAcademy eCommerce © 2026
```

# Test source

```ts
  1  | /**
  2  |  * Test Case: End-to-end OpenCart shopping journey
  3  |  * Tags: @master @sanity @regression @web
  4  |  */
  5  | import { test, expect } from '../../fixtures/pageFixtures';
  6  | import { RandomDataUtil } from '../../utils/dataGenerator';
  7  | import { Helper } from '../../utils/helper';
  8  | 
  9  | test('End-to-end shopping flow @master @sanity @regression @web', async ({
  10 |     page,
  11 |     homePage,
  12 |     registrationPage,
  13 |     loginPage,
  14 |     accountPage,
  15 |     searchResultsPage,
  16 |     productPage,
  17 |     cartPage,
  18 | }) => {
  19 |     const timestamp = Date.now();
  20 |     const [emailLocalPart] = RandomDataUtil.getEmail().split('@');
  21 |     const email = `${emailLocalPart}_${timestamp}@example.com`;
  22 |     const password = RandomDataUtil.getPassword(12);
  23 |     const firstName = RandomDataUtil.getFirstName();
  24 |     const lastName = RandomDataUtil.getLastName();
  25 |     const product = Helper.getProductDetails();
  26 | 
  27 |     await test.step('1-3) Register a unique customer', async () => {
  28 |         await homePage.openRegistration();
  29 |         await registrationPage.register(firstName, lastName, email, password);
  30 |         await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!' })).toBeVisible();
  31 |         await registrationPage.continueToAccount();
  32 |         expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  33 |     });
  34 | 
  35 |     await test.step('4) Log out', async () => {
  36 |         await homePage.logout();
  37 |         await expect(page.getByRole('heading', { name: 'Account Logout', exact: true })).toBeVisible();
  38 |     });
  39 | 
  40 |     await test.step('5-6) Log in again with newly created credentials', async () => {
  41 |         await homePage.openLogin();
  42 |         await loginPage.login(email, password);
  43 |         expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  44 |     });
  45 | 
  46 |     await test.step('7-9) Search, open, and add the product', async () => {
  47 |         await homePage.search(product.productName);
  48 |         expect(await searchResultsPage.hasProduct(product.productName)).toBeTruthy();
  49 |         await searchResultsPage.openProduct(product.productName);
> 50 |         expect(await productPage.isProductDisplayed(product.productName)).toBeTruthy();
     |                                                                           ^ Error: expect(received).toBeTruthy()
  51 |         await productPage.addToCart(product.productQuantity);
  52 |     });
  53 | 
  54 |     await test.step('10-14) Open cart and verify product, quantity, price, and total', async () => {
  55 |         await homePage.openShoppingCart();
  56 |         expect(await cartPage.hasProduct(product.productName)).toBeTruthy();
  57 |         expect(await cartPage.getQuantity()).toBe(product.productQuantity);
  58 |         expect(await cartPage.getProductPrice()).toBe(product.totalPrice);
  59 |         expect(await cartPage.getCartTotal()).toBe(product.totalPrice);
  60 |     });
  61 | 
  62 |     console.log('✅ End-to-end shopping flow completed successfully!');
  63 | });
  64 | 
```