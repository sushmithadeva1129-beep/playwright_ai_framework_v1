# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\opencart_customer_e2e.spec.ts >> Newly registered customer matches frontend, admin, and MySQL @master @db @e2e
- Location: tests\db\opencart_customer_e2e.spec.ts:5:1

# Error details

```
Error: Admin should contain exactly one customer for db_1797587405518@example.com

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - banner [ref=f5e3]:
    - generic [ref=f5e4]:
      - link [ref=f5e5] [cursor=pointer]:
        - /url: index.php?route=common/dashboard&user_token=e250c2c0582703f1e4e30aeba50643fc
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
            - /url: index.php?route=common/logout&user_token=e250c2c0582703f1e4e30aeba50643fc
  - navigation [ref=f5e22]:
    - generic [ref=f5e23]: Navigation
    - list [ref=f5e25]:
      - listitem [ref=f5e26]:
        - link "Dashboard" [ref=f5e27] [cursor=pointer]:
          - /url: index.php?route=common/dashboard&user_token=e250c2c0582703f1e4e30aeba50643fc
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
          - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc
        - button "Delete" [ref=f5e76] [cursor=pointer]
      - heading "Customers" [level=1] [ref=f5e78]
      - list [ref=f5e79]:
        - listitem [ref=f5e80]:
          - link "Home" [ref=f5e81] [cursor=pointer]:
            - /url: index.php?route=common/dashboard&user_token=e250c2c0582703f1e4e30aeba50643fc
        - listitem [ref=f5e82]:
          - text: 
          - link "Customers" [ref=f5e83] [cursor=pointer]:
            - /url: index.php?route=customer/customer&user_token=e250c2c0582703f1e4e30aeba50643fc
    - generic [ref=f5e85]:
      - generic [ref=f5e87]:
        - generic [ref=f5e88]: Filter
        - generic [ref=f5e91]:
          - generic [ref=f5e92]:
            - generic [ref=f5e93]: Customer Name
            - textbox "Customer Name" [ref=f5e94]
          - generic [ref=f5e95]:
            - generic [ref=f5e96]: E-Mail
            - textbox "E-Mail" [ref=f5e97]: db_1797587405518@example.com
            - list [ref=f5e98]:
              - listitem [ref=f5e99]
          - generic [ref=f5e100]:
            - generic [ref=f5e101]: Customer Group
            - combobox "Customer Group" [ref=f5e102]:
              - option [selected]
              - option "Default"
              - option "Retail"
              - option "Wholesale"
          - generic [ref=f5e103]:
            - generic [ref=f5e104]: Status
            - combobox "Status" [ref=f5e105]:
              - option [selected]
              - option "Enabled"
              - option "Disabled"
          - generic [ref=f5e106]:
            - generic [ref=f5e107]: IP
            - textbox "IP" [ref=f5e108]
          - generic [ref=f5e109]:
            - generic [ref=f5e110]: Date From
            - textbox "Date From" [ref=f5e111]
          - generic [ref=f5e112]:
            - generic [ref=f5e113]: Date To
            - textbox "Date To" [ref=f5e114]
          - generic [ref=f5e115]:
            - button "Filter" [active] [ref=f5e116] [cursor=pointer]
            - button "Reset" [ref=f5e118] [cursor=pointer]
      - generic [ref=f5e121]:
        - generic [ref=f5e122]: Customer List
        - generic [ref=f5e125]:
          - table [ref=f5e127]:
            - rowgroup [ref=f5e128]:
              - row [ref=f5e129]:
                - columnheader [ref=f5e130]:
                  - checkbox [ref=f5e131]
                - columnheader "Customer Name " [ref=f5e132]:
                  - link "Customer Name " [ref=f5e133] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&sort=name&order=DESC
                - columnheader "E-Mail" [ref=f5e134]:
                  - link "E-Mail" [ref=f5e135] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&sort=c.email&order=DESC
                - columnheader "Customer Group" [ref=f5e136]:
                  - link "Customer Group" [ref=f5e137] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&sort=customer_group&order=DESC
                - columnheader "Date Added" [ref=f5e138]:
                  - link "Date Added" [ref=f5e139] [cursor=pointer]:
                    - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&sort=c.date_added&order=DESC
                - columnheader "Action" [ref=f5e140]
            - rowgroup [ref=f5e141]:
              - row [ref=f5e142]:
                - cell [ref=f5e143]:
                  - checkbox [ref=f5e144]
                - cell "Allene McLaughlin" [ref=f5e145]
                - cell "sheridan39_1797572026369@example.com" [ref=f5e146]
                - cell "Default" [ref=f5e147]
                - cell "18/12/2026" [ref=f5e148]
                - cell [ref=f5e149]:
                  - generic [ref=f5e150]:
                    - link "Edit" [ref=f5e151] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=1
                    - button [ref=f5e153] [cursor=pointer]
              - row [ref=f5e155]:
                - cell [ref=f5e156]:
                  - checkbox [ref=f5e157]
                - cell "Citlalli Wolf" [ref=f5e158]
                - cell "db_1797579485479@example.com" [ref=f5e159]
                - cell "Default" [ref=f5e160]
                - cell "18/12/2026" [ref=f5e161]
                - cell [ref=f5e162]:
                  - generic [ref=f5e163]:
                    - link "Edit" [ref=f5e164] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=16
                    - button [ref=f5e166] [cursor=pointer]
              - row [ref=f5e168]:
                - cell [ref=f5e169]:
                  - checkbox [ref=f5e170]
                - cell "Daniela Purdy" [ref=f5e171]
                - cell "mya24_1797577885846@example.com" [ref=f5e172]
                - cell "Default" [ref=f5e173]
                - cell "18/12/2026" [ref=f5e174]
                - cell [ref=f5e175]:
                  - generic [ref=f5e176]:
                    - link "Edit" [ref=f5e177] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=12
                    - button [ref=f5e179] [cursor=pointer]
              - row [ref=f5e181]:
                - cell [ref=f5e182]:
                  - checkbox [ref=f5e183]
                - cell "Elvie Crooks" [ref=f5e184]
                - cell "beatrice.schumm76_1797572419639@example.com" [ref=f5e185]
                - cell "Default" [ref=f5e186]
                - cell "18/12/2026" [ref=f5e187]
                - cell [ref=f5e188]:
                  - generic [ref=f5e189]:
                    - link "Edit" [ref=f5e190] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=3
                    - button [ref=f5e192] [cursor=pointer]
              - row [ref=f5e194]:
                - cell [ref=f5e195]:
                  - checkbox [ref=f5e196]
                - cell "Gage Beatty" [ref=f5e197]
                - cell "jordane.champlin10_1797572824091@example.com" [ref=f5e198]
                - cell "Default" [ref=f5e199]
                - cell "18/12/2026" [ref=f5e200]
                - cell [ref=f5e201]:
                  - generic [ref=f5e202]:
                    - link "Edit" [ref=f5e203] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=10
                    - button [ref=f5e205] [cursor=pointer]
              - row [ref=f5e207]:
                - cell [ref=f5e208]:
                  - checkbox [ref=f5e209]
                - cell "Garret Grimes" [ref=f5e210]
                - cell "db_1797579623601@example.com" [ref=f5e211]
                - cell "Default" [ref=f5e212]
                - cell "18/12/2026" [ref=f5e213]
                - cell [ref=f5e214]:
                  - generic [ref=f5e215]:
                    - link "Edit" [ref=f5e216] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=17
                    - button [ref=f5e218] [cursor=pointer]
              - row [ref=f5e220]:
                - cell [ref=f5e221]:
                  - checkbox [ref=f5e222]
                - cell "Giles King" [ref=f5e223]
                - cell "db_1797579803582@example.com" [ref=f5e224]
                - cell "Default" [ref=f5e225]
                - cell "18/12/2026" [ref=f5e226]
                - cell [ref=f5e227]:
                  - generic [ref=f5e228]:
                    - link "Edit" [ref=f5e229] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=18
                    - button [ref=f5e231] [cursor=pointer]
              - row [ref=f5e233]:
                - cell [ref=f5e234]:
                  - checkbox [ref=f5e235]
                - cell "Jayme Mohr" [ref=f5e236]
                - cell "db_1797579354490@example.com" [ref=f5e237]
                - cell "Default" [ref=f5e238]
                - cell "18/12/2026" [ref=f5e239]
                - cell [ref=f5e240]:
                  - generic [ref=f5e241]:
                    - link "Edit" [ref=f5e242] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=15
                    - button [ref=f5e244] [cursor=pointer]
              - row [ref=f5e246]:
                - cell [ref=f5e247]:
                  - checkbox [ref=f5e248]
                - cell "Jennifer Monahan" [ref=f5e249]
                - cell "db_1797586023887@example.com" [ref=f5e250]
                - cell "Default" [ref=f5e251]
                - cell "18/12/2026" [ref=f5e252]
                - cell [ref=f5e253]:
                  - generic [ref=f5e254]:
                    - link "Edit" [ref=f5e255] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=20
                    - button [ref=f5e257] [cursor=pointer]
              - row [ref=f5e259]:
                - cell [ref=f5e260]:
                  - checkbox [ref=f5e261]
                - cell "Jerrell Gleason" [ref=f5e262]
                - cell "roma.feeney_1797572554122@example.com" [ref=f5e263]
                - cell "Default" [ref=f5e264]
                - cell "18/12/2026" [ref=f5e265]
                - cell [ref=f5e266]:
                  - generic [ref=f5e267]:
                    - link "Edit" [ref=f5e268] [cursor=pointer]:
                      - /url: index.php?route=customer/customer.form&user_token=e250c2c0582703f1e4e30aeba50643fc&customer_id=6
                    - button [ref=f5e270] [cursor=pointer]
          - generic [ref=f5e272]:
            - list [ref=f5e274]:
              - listitem [ref=f5e275]:
                - generic [ref=f5e276]: "1"
              - listitem [ref=f5e277]:
                - link "2" [ref=f5e278] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&page=2
              - listitem [ref=f5e279]:
                - link "3" [ref=f5e280] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&page=3
              - listitem [ref=f5e281]:
                - link ">" [ref=f5e282] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&page=2
              - listitem [ref=f5e283]:
                - link ">|" [ref=f5e284] [cursor=pointer]:
                  - /url: index.php?route=customer/customer.list&user_token=e250c2c0582703f1e4e30aeba50643fc&page=3
            - generic [ref=f5e285]: Showing 1 to 10 of 21 (3 Pages)
  - contentinfo [ref=f5e286]:
    - link "OpenCart" [ref=f5e287] [cursor=pointer]:
      - /url: https://www.opencart.com/
    - text: © 2009-2026 All Rights Reserved.Version 4.1.0.4
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pageFixtures';
  2  | import { RandomDataUtil } from '../../utils/dataGenerator';
  3  | import { executeQuery } from '../../utils/dbClient';
  4  | 
  5  | test('Newly registered customer matches frontend, admin, and MySQL @master @db @e2e', async ({
  6  |     page,
  7  |     homePage,
  8  |     registrationPage,
  9  |     adminLoginPage,
  10 |     adminCustomersPage,
  11 | }) => {
  12 |     const timestamp = Date.now();
  13 |     const firstName = RandomDataUtil.getFirstName();
  14 |     const lastName = RandomDataUtil.getLastName();
  15 |     const email = `db_${timestamp}@example.com`;
  16 |     const password = RandomDataUtil.getPassword(12);
  17 | 
  18 |     await test.step('1) Register customer through the frontend', async () => {
  19 |         await homePage.openRegistration();
  20 |         await registrationPage.register(firstName, lastName, email, password);
  21 |         await expect(page.getByRole('heading', { name: 'Your Account Has Been Created!' })).toBeVisible({ timeout: 15_000 });
  22 |     });
  23 | 
  24 |     await test.step('2) Verify customer in the admin portal', async () => {
  25 |         await page.goto(process.env.ADMIN_APP_URL || 'http://localhost/opencart/upload/admin/index.php');
  26 |         await adminLoginPage.login(process.env.ADMIN_USERNAME || '', process.env.ADMIN_PASSWORD || '');
  27 |         await adminLoginPage.closeSecurityNotificationIfPresent();
  28 |         await adminCustomersPage.openAndFilterByEmail(email);
> 29 |         expect(await adminCustomersPage.hasUniqueCustomer(email), `Admin should contain exactly one customer for ${email}`).toBeTruthy();
     |                                                                                                                             ^ Error: Admin should contain exactly one customer for db_1797587405518@example.com
  30 |         await adminCustomersPage.openCustomer(email);
  31 |         const adminCustomer = await adminCustomersPage.getCustomerDetails();
  32 |         expect(adminCustomer.firstName, 'Admin first name').toBe(firstName);
  33 |         expect(adminCustomer.lastName, 'Admin last name').toBe(lastName);
  34 |         expect(adminCustomer.email, 'Admin email').toBe(email);
  35 |         expect(adminCustomer.status, 'Admin customer status').toBe('1');
  36 |     });
  37 | 
  38 |     await test.step('3) Verify customer in MySQL', async () => {
  39 |         const [rows] = await executeQuery(
  40 |             'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
  41 |             [email],
  42 |         ) as any[];
  43 |         expect(rows.length, `Expected exactly one oc_customer row for ${email}`).toBe(1);
  44 |         const customer = rows[0];
  45 |         expect(customer.firstname, 'Database first name').toBe(firstName);
  46 |         expect(customer.lastname, 'Database last name').toBe(lastName);
  47 |         expect(customer.email, 'Database email').toBe(email);
  48 |         expect(Number(customer.status), 'Database customer status').toBe(1);
  49 |         expect(customer.date_added, 'Database date_added').toBeTruthy();
  50 |     });
  51 | 
  52 |     console.log('✅ Customer verified across frontend, admin, and MySQL.');
  53 | });
  54 | 
```