# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-flow.spec.ts >> End-to-end shopping flow @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping-flow.spec.ts:9:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('#search button')

```

# Page snapshot

```yaml
- generic [ref=f6e1]:
  - navigation [ref=f6e2]:
    - generic [ref=f6e4]:
      - list [ref=f6e6]:
        - listitem [ref=f6e7]:
          - button [ref=f6e10] [cursor=pointer]:
            - strong [ref=f6e11]: $
            - text: Currency
        - listitem
      - list [ref=f6e14]:
        - listitem [ref=f6e15]:
          - link "123456789" [ref=f6e16] [cursor=pointer]:
            - /url: index.php?route=information/contact&language=en-gb
        - listitem [ref=f6e18]:
          - button "My Account" [ref=f6e20] [cursor=pointer]
        - listitem [ref=f6e23]:
          - link "Wish List (0)" [ref=f6e24] [cursor=pointer]:
            - /url: index.php?route=account/wishlist&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
        - listitem [ref=f6e26]:
          - link "Shopping Cart" [ref=f6e27] [cursor=pointer]:
            - /url: index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f6e29]:
          - link "Checkout" [ref=f6e30] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f6e32]:
    - generic [ref=f6e34]:
      - link [ref=f6e37] [cursor=pointer]:
        - /url: index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f6e38]
      - generic [ref=f6e40]:
        - textbox "Search" [active] [ref=f6e41]: MacBook
        - button [ref=f6e42] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f6e46] [cursor=pointer]
  - main [ref=f6e48]:
    - navigation [ref=f6e50]:
      - list [ref=f6e52]:
        - listitem [ref=f6e53]:
          - link "Desktops" [ref=f6e54] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f6e55]:
          - link "Laptops & Notebooks" [ref=f6e56] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f6e57]:
          - link "Components" [ref=f6e58] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f6e59]:
          - link "Tablets" [ref=f6e60] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f6e61]:
          - link "Software" [ref=f6e62] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f6e63]:
          - link "Phones & PDAs" [ref=f6e64] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f6e65]:
          - link "Cameras" [ref=f6e66] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f6e67]:
          - link "MP3 Players" [ref=f6e68] [cursor=pointer]:
            - /url: index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f6e69]:
      - list [ref=f6e70]:
        - listitem [ref=f6e71]:
          - link [ref=f6e72] [cursor=pointer]:
            - /url: index.php?route=common/home&language=en-gb
        - listitem [ref=f6e74]:
          - link "Account" [ref=f6e75] [cursor=pointer]:
            - /url: index.php?route=account/account&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
      - generic [ref=f6e76]:
        - generic [ref=f6e77]:
          - heading "My Account" [level=1] [ref=f6e78]
          - list [ref=f6e79]:
            - listitem [ref=f6e80]:
              - link "Edit your account information" [ref=f6e81] [cursor=pointer]:
                - /url: index.php?route=account/edit&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e82]:
              - link "Change your password" [ref=f6e83] [cursor=pointer]:
                - /url: index.php?route=account/password&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e84]:
              - link "Stored payment methods" [ref=f6e85] [cursor=pointer]:
                - /url: index.php?route=account/payment_method&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e86]:
              - link "Modify your address book entries" [ref=f6e87] [cursor=pointer]:
                - /url: index.php?route=account/address&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e88]:
              - link "Modify your wish list" [ref=f6e89] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
          - heading "My Orders" [level=2] [ref=f6e90]
          - list [ref=f6e91]:
            - listitem [ref=f6e92]:
              - link "View your order history" [ref=f6e93] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e94]:
              - link "Subscriptions" [ref=f6e95] [cursor=pointer]:
                - /url: index.php?route=account/subscription&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e96]:
              - link "Downloads" [ref=f6e97] [cursor=pointer]:
                - /url: index.php?route=account/download&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e98]:
              - link "Your Reward Points" [ref=f6e99] [cursor=pointer]:
                - /url: index.php?route=account/reward&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e100]:
              - link "View your return requests" [ref=f6e101] [cursor=pointer]:
                - /url: index.php?route=account/returns&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e102]:
              - link "Your Transactions" [ref=f6e103] [cursor=pointer]:
                - /url: index.php?route=account/transaction&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
          - heading "My Affiliate Account" [level=2] [ref=f6e104]
          - list [ref=f6e105]:
            - listitem [ref=f6e106]:
              - link "Register for an affiliate account" [ref=f6e107] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
          - heading "Newsletter" [level=2] [ref=f6e108]
          - list [ref=f6e109]:
            - listitem [ref=f6e110]:
              - link "Subscribe / unsubscribe to newsletter" [ref=f6e111] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
        - complementary [ref=f6e112]:
          - generic [ref=f6e113]:
            - link "My Account" [ref=f6e114] [cursor=pointer]:
              - /url: index.php?route=account/account&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Edit Account" [ref=f6e115] [cursor=pointer]:
              - /url: index.php?route=account/edit&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Password" [ref=f6e116] [cursor=pointer]:
              - /url: index.php?route=account/password&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Payment Methods" [ref=f6e117] [cursor=pointer]:
              - /url: index.php?route=account/payment_method&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Address Book" [ref=f6e118] [cursor=pointer]:
              - /url: index.php?route=account/address&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Wish List" [ref=f6e119] [cursor=pointer]:
              - /url: index.php?route=account/wishlist&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Order History" [ref=f6e120] [cursor=pointer]:
              - /url: index.php?route=account/order&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Downloads" [ref=f6e121] [cursor=pointer]:
              - /url: index.php?route=account/download&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Subscriptions" [ref=f6e122] [cursor=pointer]:
              - /url: index.php?route=account/subscription&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Reward Points" [ref=f6e123] [cursor=pointer]:
              - /url: index.php?route=account/reward&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Returns" [ref=f6e124] [cursor=pointer]:
              - /url: index.php?route=account/returns&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Transactions" [ref=f6e125] [cursor=pointer]:
              - /url: index.php?route=account/transaction&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Newsletter" [ref=f6e126] [cursor=pointer]:
              - /url: index.php?route=account/newsletter&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - link "Logout" [ref=f6e127] [cursor=pointer]:
              - /url: index.php?route=account/logout&language=en-gb
  - contentinfo [ref=f6e128]:
    - generic [ref=f6e129]:
      - generic [ref=f6e130]:
        - generic [ref=f6e131]:
          - heading "Information" [level=5] [ref=f6e132]
          - list [ref=f6e133]:
            - listitem [ref=f6e134]:
              - link "Terms & Conditions" [ref=f6e135] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f6e136]:
              - link "Delivery Information" [ref=f6e137] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f6e138]:
              - link "About Us" [ref=f6e139] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f6e140]:
              - link "Privacy Policy" [ref=f6e141] [cursor=pointer]:
                - /url: index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f6e142]:
          - heading "Customer Service" [level=5] [ref=f6e143]
          - list [ref=f6e144]:
            - listitem [ref=f6e145]:
              - link "Contact Us" [ref=f6e146] [cursor=pointer]:
                - /url: index.php?route=information/contact&language=en-gb
            - listitem [ref=f6e147]:
              - link "Returns" [ref=f6e148] [cursor=pointer]:
                - /url: index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f6e149]:
              - link "Site Map" [ref=f6e150] [cursor=pointer]:
                - /url: index.php?route=information/sitemap&language=en-gb
        - generic [ref=f6e151]:
          - heading "Extras" [level=5] [ref=f6e152]
          - list [ref=f6e153]:
            - listitem [ref=f6e154]:
              - link "Brands" [ref=f6e155] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f6e156]:
              - link "Affiliate" [ref=f6e157] [cursor=pointer]:
                - /url: index.php?route=account/affiliate&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e158]:
              - link "Specials" [ref=f6e159] [cursor=pointer]:
                - /url: index.php?route=product/special&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
        - generic [ref=f6e160]:
          - heading "My Account" [level=5] [ref=f6e161]
          - list [ref=f6e162]:
            - listitem [ref=f6e163]:
              - link "My Account" [ref=f6e164] [cursor=pointer]:
                - /url: index.php?route=account/account&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e165]:
              - link "Order History" [ref=f6e166] [cursor=pointer]:
                - /url: index.php?route=account/order&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e167]:
              - link "Wish List" [ref=f6e168] [cursor=pointer]:
                - /url: index.php?route=account/wishlist&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
            - listitem [ref=f6e169]:
              - link "Newsletter" [ref=f6e170] [cursor=pointer]:
                - /url: index.php?route=account/newsletter&language=en-gb&customer_token=6d3e318a8f5919021cc4bb2aae
      - separator [ref=f6e171]
      - paragraph [ref=f6e172]:
        - text: Powered By
        - link "OpenCart" [ref=f6e173] [cursor=pointer]:
          - /url: https://www.opencart.com/
        - text: Your Store © 2026
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export class HomePage {
  4  |     private readonly page: Page;
  5  | 
  6  |     // Locators
  7  |     private readonly accountButton: Locator;
  8  |     private readonly registerLink: Locator;
  9  |     private readonly loginLink: Locator;
  10 |     private readonly logoutLink: Locator;
  11 |     private readonly searchField: Locator;
  12 |     private readonly searchButton: Locator;
  13 |     private readonly shoppingCartLink: Locator;
  14 | 
  15 |     constructor(page: Page) {
  16 |         this.page = page;
  17 | 
  18 |         // Initialize locators with accessible roles and stable page selectors
  19 |         this.accountButton = page.getByRole('button', { name: 'My Account' });
  20 |         this.registerLink = page.locator('#top').getByRole('link', { name: 'Register' });
  21 |         this.loginLink = page.locator('#top').getByRole('link', { name: 'Login' });
  22 |         this.logoutLink = page.locator('#top').getByRole('link', { name: 'Logout' });
  23 |         this.searchField = page.getByPlaceholder('Search');
  24 |         this.searchButton = page.locator('#search button');
  25 |         this.shoppingCartLink = page.locator('#top').getByRole('link', { name: 'Shopping Cart' });
  26 |     }
  27 | 
  28 |     /** Opens My Account registration. */
  29 |     async openRegistration(): Promise<void> {
  30 |         await this.accountButton.click();
  31 |         await this.registerLink.click();
  32 |     }
  33 | 
  34 |     /** Opens My Account login. */
  35 |     async openLogin(): Promise<void> {
  36 |         await this.accountButton.click();
  37 |         await this.loginLink.click();
  38 |     }
  39 | 
  40 |     /** Logs out of the authenticated account. */
  41 |     async logout(): Promise<void> {
  42 |         await this.accountButton.click();
  43 |         await this.logoutLink.click();
  44 |     }
  45 | 
  46 |     /** Searches for a product from the header. */
  47 |     async search(productName: string): Promise<void> {
  48 |         await this.searchField.fill(productName);
> 49 |         await this.searchButton.click();
     |                                 ^ Error: locator.click: Test timeout of 60000ms exceeded.
  50 |     }
  51 | 
  52 |     /** Opens the shopping cart. */
  53 |     async openShoppingCart(): Promise<void> {
  54 |         await this.shoppingCartLink.click();
  55 |     }
  56 | }
  57 | 
```