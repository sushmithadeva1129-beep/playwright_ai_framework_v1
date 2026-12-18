# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\opencart_customer_e2e.spec.ts >> Newly registered customer matches frontend, admin, and MySQL @master @db @e2e
- Location: tests\db\opencart_customer_e2e.spec.ts:5:1

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.fill: Test timeout of 90000ms exceeded.
Call log:
  - waiting for locator('#filter-email')

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - banner [ref=f5e3]:
    - generic [ref=f5e4]:
      - link [ref=f5e5] [cursor=pointer]:
        - /url: index.php?route=common/dashboard&user_token=4ca09abedece82998b70f7adaba8e1ec
        - img "OpenCart" [ref=f5e6]
      - list [ref=f5e7]:
        - listitem [ref=f5e8]:
          - link [ref=f5e9] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f5e11]:
          - link [ref=f5e12] [cursor=pointer]:
            - /url: en-gb
            - img "English" [ref=f5e13]
        - listitem [ref=f5e14]:
          - link [ref=f5e15] [cursor=pointer]:
            - /url: "#"
            - img "John Doe" [ref=f5e16]
            - generic [ref=f5e17]: John Doe
        - listitem [ref=f5e19]:
          - link "Logout" [ref=f5e20] [cursor=pointer]:
            - /url: index.php?route=common/logout&user_token=4ca09abedece82998b70f7adaba8e1ec
  - navigation [ref=f5e22]:
    - generic [ref=f5e23]: Navigation
    - list [ref=f5e25]:
      - listitem [ref=f5e26]:
        - link "Dashboard" [ref=f5e27] [cursor=pointer]:
          - /url: index.php?route=common/dashboard&user_token=4ca09abedece82998b70f7adaba8e1ec
      - listitem [ref=f5e29]:
        - link "Catalog " [ref=f5e30] [cursor=pointer]:
          - /url: "#collapse-1"
        - text:                 
      - listitem [ref=f5e32]:
        - link "CMS " [ref=f5e33] [cursor=pointer]:
          - /url: "#collapse-2"
        - text:    
      - listitem [ref=f5e35]:
        - link "Extensions " [ref=f5e36] [cursor=pointer]:
          - /url: "#collapse-3"
        - text:       
      - listitem [ref=f5e38]:
        - link "Design " [ref=f5e39] [cursor=pointer]:
          - /url: "#collapse-4"
        - text:     
      - listitem [ref=f5e41]:
        - link "Sales " [ref=f5e42] [cursor=pointer]:
          - /url: "#collapse-5"
        - text:   
      - listitem [ref=f5e44]:
        - link "Customers " [ref=f5e45] [cursor=pointer]:
          - /url: "#collapse-6"
        - text:     
      - listitem [ref=f5e47]:
        - link "Marketing " [ref=f5e48] [cursor=pointer]:
          - /url: "#collapse-7"
        - text:    
      - listitem [ref=f5e50]:
        - link "System " [ref=f5e51] [cursor=pointer]:
          - /url: "#collapse-8"
        - text:                                   
      - listitem [ref=f5e53]:
        - link "Reports " [ref=f5e54] [cursor=pointer]:
          - /url: "#collapse-9"
        - text:   
    - list [ref=f5e57]:
      - listitem [ref=f5e58]:
        - generic [ref=f5e59]:
          - text: Orders Completed
          - generic [ref=f5e60]: 0%
        - generic [ref=f5e61]:
          - progressbar:
            - generic: 0%
      - listitem [ref=f5e62]:
        - generic [ref=f5e63]:
          - text: Orders Processing
          - generic [ref=f5e64]: 0%
        - generic [ref=f5e65]:
          - progressbar:
            - generic: 0%
      - listitem [ref=f5e66]:
        - generic [ref=f5e67]:
          - text: Other Statuses
          - generic [ref=f5e68]: 0%
        - generic [ref=f5e69]:
          - progressbar:
            - generic: 0%
  - generic [ref=f5e70]:
    - generic [ref=f5e72]:
      - generic [ref=f5e73]:
        - link "Add New" [ref=f5e74] [cursor=pointer]:
          - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec
        - button "Delete" [ref=f5e76] [cursor=pointer]
      - heading "Customers" [level=1] [ref=f5e78]
      - list [ref=f5e79]:
        - listitem [ref=f5e80]:
          - link "Home" [ref=f5e81] [cursor=pointer]:
            - /url: index.php?route=common/dashboard&user_token=4ca09abedece82998b70f7adaba8e1ec
        - listitem [ref=f5e82]:
          - text: 
          - link "Customers" [ref=f5e83] [cursor=pointer]:
            - /url: index.php?route=customer/customer&user_token=4ca09abedece82998b70f7adaba8e1ec
    - generic [ref=f5e85]:
      - generic [ref=f5e87]:
        - generic [ref=f5e88]: Filter
        - generic [ref=f5e91]:
          - generic [ref=f5e92]:
            - generic [ref=f5e93]: Customer Name
            - textbox "Customer Name" [ref=f5e94]
          - generic [ref=f5e95]:
            - generic [ref=f5e96]: E-Mail
            - textbox "E-Mail" [ref=f5e97]
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Customer Group
            - combobox "Customer Group" [ref=f5e100]:
              - option [selected]
              - option "Default"
              - option "Retail"
              - option "Wholesale"
          - generic [ref=f5e101]:
            - generic [ref=f5e102]: Status
            - combobox "Status" [ref=f5e103]:
              - option [selected]
              - option "Enabled"
              - option "Disabled"
          - generic [ref=f5e104]:
            - generic [ref=f5e105]: IP
            - textbox "IP" [ref=f5e106]
          - generic [ref=f5e107]:
            - generic [ref=f5e108]: Date From
            - textbox "Date From" [ref=f5e109]
          - generic [ref=f5e110]:
            - generic [ref=f5e111]: Date To
            - textbox "Date To" [ref=f5e112]
          - generic [ref=f5e113]:
            - button "Filter" [ref=f5e114] [cursor=pointer]
            - button "Reset" [ref=f5e116] [cursor=pointer]
      - generic [ref=f5e119]:
        - generic [ref=f5e120]: Customer List
        - generic [ref=f5e123]:
          - table [ref=f5e125]:
            - rowgroup [ref=f5e126]:
              - row [ref=f5e127]:
                - columnheader [ref=f5e128]:
                  - checkbox [ref=f5e129]
                - columnheader "Customer Name " [ref=f5e130]:
                  - link "Customer Name " [ref=f5e131] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&sort=name&order=DESC
                - columnheader "E-Mail" [ref=f5e132]:
                  - link "E-Mail" [ref=f5e133] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&sort=c.email&order=DESC
                - columnheader "Customer Group" [ref=f5e134]:
                  - link "Customer Group" [ref=f5e135] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&sort=customer_group&order=DESC
                - columnheader "Date Added" [ref=f5e136]:
                  - link "Date Added" [ref=f5e137] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&sort=c.date_added&order=DESC
                - columnheader "Action" [ref=f5e138]
            - rowgroup [ref=f5e139]:
              - row [ref=f5e140]:
                - cell [ref=f5e141]:
                  - checkbox [ref=f5e142]
                - cell "Allene McLaughlin" [ref=f5e143]
                - cell "sheridan39_1797572026369@example.com" [ref=f5e144]
                - cell "Default" [ref=f5e145]
                - cell "18/12/2026" [ref=f5e146]
                - cell [ref=f5e147]:
                  - generic [ref=f5e148]:
                    - link "Edit" [ref=f5e149] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=1
                    - button [ref=f5e151] [cursor=pointer]
              - row [ref=f5e153]:
                - cell [ref=f5e154]:
                  - checkbox [ref=f5e155]
                - cell "Citlalli Wolf" [ref=f5e156]
                - cell "db_1797579485479@example.com" [ref=f5e157]
                - cell "Default" [ref=f5e158]
                - cell "18/12/2026" [ref=f5e159]
                - cell [ref=f5e160]:
                  - generic [ref=f5e161]:
                    - link "Edit" [ref=f5e162] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=16
                    - button [ref=f5e164] [cursor=pointer]
              - row [ref=f5e166]:
                - cell [ref=f5e167]:
                  - checkbox [ref=f5e168]
                - cell "Daniela Purdy" [ref=f5e169]
                - cell "mya24_1797577885846@example.com" [ref=f5e170]
                - cell "Default" [ref=f5e171]
                - cell "18/12/2026" [ref=f5e172]
                - cell [ref=f5e173]:
                  - generic [ref=f5e174]:
                    - link "Edit" [ref=f5e175] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=12
                    - button [ref=f5e177] [cursor=pointer]
              - row [ref=f5e179]:
                - cell [ref=f5e180]:
                  - checkbox [ref=f5e181]
                - cell "Elvie Crooks" [ref=f5e182]
                - cell "beatrice.schumm76_1797572419639@example.com" [ref=f5e183]
                - cell "Default" [ref=f5e184]
                - cell "18/12/2026" [ref=f5e185]
                - cell [ref=f5e186]:
                  - generic [ref=f5e187]:
                    - link "Edit" [ref=f5e188] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=3
                    - button [ref=f5e190] [cursor=pointer]
              - row [ref=f5e192]:
                - cell [ref=f5e193]:
                  - checkbox [ref=f5e194]
                - cell "Gage Beatty" [ref=f5e195]
                - cell "jordane.champlin10_1797572824091@example.com" [ref=f5e196]
                - cell "Default" [ref=f5e197]
                - cell "18/12/2026" [ref=f5e198]
                - cell [ref=f5e199]:
                  - generic [ref=f5e200]:
                    - link "Edit" [ref=f5e201] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=10
                    - button [ref=f5e203] [cursor=pointer]
              - row [ref=f5e205]:
                - cell [ref=f5e206]:
                  - checkbox [ref=f5e207]
                - cell "Jayme Mohr" [ref=f5e208]
                - cell "db_1797579354490@example.com" [ref=f5e209]
                - cell "Default" [ref=f5e210]
                - cell "18/12/2026" [ref=f5e211]
                - cell [ref=f5e212]:
                  - generic [ref=f5e213]:
                    - link "Edit" [ref=f5e214] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=15
                    - button [ref=f5e216] [cursor=pointer]
              - row [ref=f5e218]:
                - cell [ref=f5e219]:
                  - checkbox [ref=f5e220]
                - cell "Jerrell Gleason" [ref=f5e221]
                - cell "roma.feeney_1797572554122@example.com" [ref=f5e222]
                - cell "Default" [ref=f5e223]
                - cell "18/12/2026" [ref=f5e224]
                - cell [ref=f5e225]:
                  - generic [ref=f5e226]:
                    - link "Edit" [ref=f5e227] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=6
                    - button [ref=f5e229] [cursor=pointer]
              - row [ref=f5e231]:
                - cell [ref=f5e232]:
                  - checkbox [ref=f5e233]
                - cell "Joseph O'Connell" [ref=f5e234]
                - cell "db_1797579198889@example.com" [ref=f5e235]
                - cell "Default" [ref=f5e236]
                - cell "18/12/2026" [ref=f5e237]
                - cell [ref=f5e238]:
                  - generic [ref=f5e239]:
                    - link "Edit" [ref=f5e240] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=14
                    - button [ref=f5e242] [cursor=pointer]
              - row [ref=f5e244]:
                - cell [ref=f5e245]:
                  - checkbox [ref=f5e246]
                - cell "Julia Stokes" [ref=f5e247]
                - cell "shaylee_beer_1797577868974@example.com" [ref=f5e248]
                - cell "Default" [ref=f5e249]
                - cell "18/12/2026" [ref=f5e250]
                - cell [ref=f5e251]:
                  - generic [ref=f5e252]:
                    - link "Edit" [ref=f5e253] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=11
                    - button [ref=f5e255] [cursor=pointer]
              - row [ref=f5e257]:
                - cell [ref=f5e258]:
                  - checkbox [ref=f5e259]
                - cell "Lynda Mills" [ref=f5e260]
                - cell "myrtie.heathcote_1797578116100@example.com" [ref=f5e261]
                - cell "Default" [ref=f5e262]
                - cell "18/12/2026" [ref=f5e263]
                - cell [ref=f5e264]:
                  - generic [ref=f5e265]:
                    - link "Edit" [ref=f5e266] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=4ca09abedece82998b70f7adaba8e1ec&customer_id=13
                    - button [ref=f5e268] [cursor=pointer]
          - generic [ref=f5e270]:
            - list [ref=f5e272]:
              - listitem [ref=f5e273]:
                - generic [ref=f5e274]: "1"
              - listitem [ref=f5e275]:
                - link "2" [ref=f5e276] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&page=2
              - listitem [ref=f5e277]:
                - link ">" [ref=f5e278] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&page=2
              - listitem [ref=f5e279]:
                - link ">|" [ref=f5e280] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=4ca09abedece82998b70f7adaba8e1ec&page=2
            - generic [ref=f5e281]: Showing 1 to 10 of 16 (2 Pages)
  - contentinfo [ref=f5e282]:
    - link "OpenCart" [ref=f5e283] [cursor=pointer]:
      - /url: https://www.opencart.com/
    - text: © 2009-2026 All Rights Reserved.Version 4.1.0.4
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export class AdminCustomersPage {
  4  |     private readonly page: Page;
  5  |     private readonly emailFilter: Locator;
  6  |     private readonly filterButton: Locator;
  7  | 
  8  |     constructor(page: Page) {
  9  |         this.page = page;
  10 |         this.emailFilter = page.locator('#filter-email');
  11 |         this.filterButton = page.locator('#button-filter');
  12 |     }
  13 | 
  14 |     /** Opens the admin customers section and filters by email. */
  15 |     async openAndFilterByEmail(email: string): Promise<void> {
  16 |         await this.page.goto(`${process.env.ADMIN_APP_URL || 'http://localhost/opencart/upload/admin/index.php'}?route=customer/customer&user_token=${await this.userToken()}`);
> 17 |         await this.emailFilter.fill(email);
     |                                ^ Error: locator.fill: Test timeout of 90000ms exceeded.
  18 |         await this.filterButton.click();
  19 |     }
  20 | 
  21 |     private async userToken(): Promise<string> {
  22 |         const match = this.page.url().match(/user_token=([^&]+)/);
  23 |         return match ? match[1] : '';
  24 |     }
  25 | 
  26 |     /** Returns whether exactly one matching customer row is present. */
  27 |     async hasUniqueCustomer(email: string): Promise<boolean> {
  28 |         const rows = this.page.locator('table tbody tr').filter({ hasText: email });
  29 |         return await rows.count() === 1;
  30 |     }
  31 | 
  32 |     /** Opens the matching customer's edit page. */
  33 |     async openCustomer(email: string): Promise<void> {
  34 |         const row = this.page.locator('table tbody tr').filter({ hasText: email });
  35 |         await row.getByRole('link', { name: 'Edit' }).click();
  36 |     }
  37 | 
  38 |     /** Reads customer values from the edit form. */
  39 |     async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
  40 |         return {
  41 |             firstName: await this.page.locator('input[name="firstname"]').inputValue(),
  42 |             lastName: await this.page.locator('input[name="lastname"]').inputValue(),
  43 |             email: await this.page.locator('input[name="email"]').inputValue(),
  44 |             status: await this.page.locator('select[name="status"]').inputValue(),
  45 |         };
  46 |     }
  47 | }
  48 | 
```