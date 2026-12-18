# Playwright + TypeScript AI Automation Framework: Complete Beginner Guide

## Building a Test Automation Framework with Playwright, TypeScript and AI Coding Agents

This guide walks you step by step through setting up a complete automated testing framework (Web + API + DB) using Playwright and TypeScript, with an AI coding agent (GitHub Copilot, Claude Code, CommandCode, OpenCode) and the Playwright AI test agents (Planner, Generator, Healer) doing most of the typing.

The running example project is called `OpenCart_Playwright`, but the same approach works for any project.

> **Source note:** Steps 1 to 2, the package list, and the `.env` / `playwright.config.ts` contents follow your screenshots. Steps 3 to 13 and the agent sections were not fully visible, so I wrote them following the same pattern. Compare them with the instructor's document and adjust where needed.

---

## How to Read This Document

- **PROMPT** sections contain text you copy and paste into your AI coding agent.
- **Code** sections contain file contents or commands you type or paste into your project.
- **Note** sections call out important warnings or clarifications.
- **Why this matters** sections explain the purpose of a step.
- Steps marked **Manual** are done by you. Steps marked **Using Prompt** can be handed to your AI agent.

---

## Glossary: Key Terms

| Term | Meaning |
|---|---|
| **Node.js** | Lets you run JavaScript/TypeScript outside a browser. Required to install and run Playwright. |
| **npm** | Node Package Manager. Installs code libraries (packages). |
| **Playwright** | Browser automation and test framework by Microsoft. |
| **TypeScript** | JavaScript with types. Catches mistakes before you run the code. |
| **POM** | Page Object Model. One class per page, holding locators and actions. |
| **Fixture** | Reusable setup code that Playwright injects into tests. |
| **MCP** | Model Context Protocol. Lets an AI agent control tools (like a browser). |
| **Agent** | An AI helper with a specific job (planner, generator, healer). |
| **Allure** | A rich, visual test report. |
| **Schema (Ajv)** | A rule set that checks the shape of JSON data. |

---

## 1. Prerequisites

Install these once per machine:

1. **Node.js (LTS)**: https://nodejs.org (check with `node -v` and `npm -v`)
2. **VS Code**: https://code.visualstudio.com
3. **GitHub Copilot** extension (or another AI coding agent)
4. **Git** (optional but recommended)
5. **MySQL** (only if you will run DB tests)

### Dependencies to install

```bash
npm init playwright@latest

npm install dotenv
npm install @faker-js/faker
npm install luxon
npm install ajv csv-parse xlsx
npm install @axe-core/playwright
npm install allure-playwright
npm install -D @types/node
npx playwright install
npm install mysql2
```

### Quick Reference: What Each Package Is For

1. `dotenv`: loads settings from your `.env` file into your code.
2. `@faker-js/faker`: generates realistic fake test data (names, emails, addresses).
3. `luxon`: handles dates and times.
4. `ajv`, `csv-parse`, `xlsx`: validate JSON data and read CSV/Excel test-data files.
5. `@axe-core/playwright`: adds accessibility checks to your tests.
6. `allure-playwright`: produces the Allure report.
7. `@types/node`: gives TypeScript awareness of Node.js built-ins.
8. `playwright install`: downloads the actual browsers Playwright controls.
9. `mysql2`: lets your tests connect to a MySQL database.

### One-click setup: `env_setup.bat`

Put the commands above in a file named `env_setup.bat` and run it from the terminal:

```bat
@echo off
call npm install dotenv
call npm install @faker-js/faker
call npm install luxon
call npm install ajv csv-parse xlsx
call npm install @axe-core/playwright
call npm install allure-playwright
call npm install -D @types/node
call npx playwright install
call npm install mysql2
echo Setup complete.
```

> **Note:** You only need to run `env_setup.bat` once per machine, or again later if new dependencies are added.

---

## 2. Step by Step: Building the Framework

Follow these 13 steps in order.

---

### Step 1: Create the Project Folder Structure

**Manual or Using Prompt**

> **Why this matters:** A consistent folder structure keeps configuration, test data, page objects and reports separated and easy to find as the project grows.

**PROMPT: copy/paste this to your AI coding agent**

```
Create the required folder and file structure for the project root `OpenCart_Playwright`.

Use the target structure shown in the supplied project context/document.

Requirements:
- Create only the required folders and placeholder files.
- Preserve all existing project files unless they must be created or updated.
- Do not delete or overwrite existing implementation files unnecessarily.
- Keep the structure organized for Playwright + TypeScript automation covering Web, API, and DB testing.
- Use the existing project naming conventions.
- After creating the structure, show the final directory tree and briefly identify any files that were newly created.
```

**Target structure**

```
OpenCart_Playwright/
├── .env
├── .gitignore
├── api/
│   ├── endpoints/
│   └── schemas/
├── custom-report/
├── fixtures/
├── pages/
├── prompts/
├── tests/
│   ├── web/
│   ├── api/
│   └── db/
├── testdata/
├── utils/
├── allure-results/
├── reports/
└── test-results/
```

---

### Step 2: Add or Update Configuration Files

Three configuration files control how the framework behaves:

- `playwright.config.ts`: Playwright test-runner settings
- `tsconfig.json`: TypeScript settings
- `.env`: environment values and secrets

**PROMPT: copy/paste this to your AI coding agent**

```
Create or update the configuration files for the Playwright + TypeScript framework:
playwright.config.ts, tsconfig.json and .env.

Requirements:
- Create the files if they do not already exist.
- Preserve unrelated existing configuration unless it conflicts with the required settings.
- Apply the requested settings exactly.
- Keep the configuration valid for a Playwright + TypeScript automation framework.
- Preserve the existing project structure and naming conventions.
- Do not hard-code new credentials or secrets beyond the values explicitly provided.
- After making the changes, summarize the files created or updated and the important settings applied.
```

> **Note:** Create new files if they don't already exist, then add the settings shown below.

#### `playwright.config.ts`

This file tells Playwright how to run your tests: timeouts, browsers, retries, reporters, traces, screenshots and videos.

```ts
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  timeout: 30 * 1000,            // 30000 ms (30 secs)
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],                                   // Detailed console output
    //['line'],                                 // One-line progress output
    //['dot'],                                  // Minimal console output
    ['html', { open: 'never', outputFolder: 'reports' }],   // HTML report
    //['json', { outputFile: 'reports/results.json' }],     // JSON report
    //['junit', { outputFile: 'reports/results.xml' }],     // JUnit XML report
    ['./utils/CustomReporter.ts'],              // Custom reporter
    ['allure-playwright', { outputFolder: 'allure-results' }] // Allure report
  ],
  use: {
    baseURL: process.env.WEB_APP_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless:false,
    viewport;{width:1200,height:720},
    ignoreHTTPSErrors:true,
    permission;['geolocation'],
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
```

> The part of the file below `use: {` was cut off in the screenshot; the values after `screenshot` are my completion.

#### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "skipLibCheck": true,
    "outDir": "./dist",
    "baseUrl": "."
  },
  "include": ["**/*.ts"],
  "exclude": ["node_modules"]
}
```

#### `.env`

This file stores URLs, login credentials and other settings your tests need, separately from your code.

> **Note:** Values below are demo/practice values. Replace them with your own project's values and **never commit real secrets** to source control.

```env
# ENVIRONMENT
APP_ENV=qa            # qa | prod | dev

### WEB APP CONFIGURATION ###
# WEB APP URL
WEB_APP_URL=http://localhost/opencart/upload/
#WEB_APP_URL=https://tutorialsninja.com/demo/
#WEB_APP_URL=https://awesomeqa.com/ui/
#WEB_APP_URL=https://naveenautomationlabs.com/opencart
#APP_URL=https://opencart.abstracta.us/

# WEB APP Login Credentials
APP_EMAIL=your_email@example.com
APP_PASSWORD=your_password

# PRODUCT DETAILS
PRODUCT_NAME=MacBook
PRODUCT_QUANTITY=1
TOTAL_PRICE=$602.00

### API CONFIGURATION ###
# API BASE URL
API_BASE_URL=https://fakestoreapi.com
USERNAME=your_api_username
PASSWORD=your_api_password
USER_ID=1

### DB CONFIGURATION ###
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=opencart
```

Also add this to `.gitignore`:

```
node_modules/
.env
test-results/
reports/
allure-results/
allure-report/
```

---

### Step 3: Create Utility Classes

**Using Prompt**

> **Why this matters:** Utilities hold shared helpers (config, logging, random data, dates) so tests stay short and clean.

**PROMPT**

```
Create reusable TypeScript utilities in the `utils/` folder:

1. ConfigReader.ts: reads values from .env using dotenv and exposes typed getters
   (webUrl, email, password, apiBaseUrl, dbConfig).
2. RandomDataGenerator.ts: uses @faker-js/faker to generate first name, last name,
   email, phone, password and address.
3. DateUtil.ts: uses luxon to return the current date/time in common formats.
4. Logger.ts: simple console logger with info/warn/error levels and timestamps.
5. CustomReporter.ts: implements Playwright's Reporter interface and prints a
   summary (passed/failed/skipped, total duration) at the end of the run.

Requirements:
- Use TypeScript with strict typing.
- Do not hard-code credentials; read everything from .env.
- Preserve existing files and naming conventions.
- Summarize the files created at the end.
```

Example `utils/ConfigReader.ts`:

```ts
import dotenv from 'dotenv';
dotenv.config();

export class ConfigReader {
  static get webUrl(): string { return process.env.WEB_APP_URL ?? ''; }
  static get email(): string { return process.env.APP_EMAIL ?? ''; }
  static get password(): string { return process.env.APP_PASSWORD ?? ''; }
  static get apiBaseUrl(): string { return process.env.API_BASE_URL ?? ''; }
  static get db() {
    return {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };
  }
}
```

Example `utils/RandomDataGenerator.ts`:

```ts
import { faker } from '@faker-js/faker';

export class RandomDataGenerator {
  static firstName() { return faker.person.firstName(); }
  static lastName() { return faker.person.lastName(); }
  static email() { return faker.internet.email(); }
  static phone() { return faker.phone.number(); }
  static password() { return faker.internet.password({ length: 10 }); }
}
```

---

### Step 4: Create Custom Fixtures

**Using Prompt**

> **Why this matters:** Fixtures create page objects and shared setup automatically, so each test just asks for what it needs.

**PROMPT**

```
Create a custom Playwright fixture file `fixtures/baseTest.ts` that extends
@playwright/test and provides ready-to-use instances of these page objects:
HomePage, LoginPage, RegistrationPage, ProductPage, CartPage, CheckoutPage.

Also export `expect`. Tests should import { test, expect } from this file.
```

Example:

```ts
import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

type Pages = { homePage: HomePage; loginPage: LoginPage };

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
});

export { expect };
```

---

### Step 5: Create Page Object Classes (POM)

**Using Prompt**

**PROMPT**

```
Generate Page Object classes in the `pages/` folder for the OpenCart application.

Requirements:
- Use TypeScript and the Page Object Model design pattern.
- Create a separate class for each page: HomePage, LoginPage, RegistrationPage,
  ProductPage, CartPage, CheckoutPage, AccountPage.
- Keep locators and reusable page actions inside the page classes.
- Do NOT put assertions or business scenarios in page classes.
- Use Playwright's built-in locators (getByRole, getByLabel, getByText, getByPlaceholder).
- Write clean, readable, maintainable code.
```

Example `pages/LoginPage.ts`:

```ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByPlaceholder('E-Mail Address');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

---

### Step 6: Add Test Data

**Using Prompt**

Store test data in the `testdata/` folder as JSON, CSV or Excel.

**PROMPT**

```
Create test data files in `testdata/`:
- login.json (valid and invalid credentials, read from placeholders)
- products.csv (product name, quantity, expected price)
- registration.xlsx structure description (and a utility `utils/DataReader.ts`
  that reads JSON, CSV (csv-parse) and Excel (xlsx) files into typed objects).
```

---

### Step 7: Write Web UI Tests

**Using Prompt**

**PROMPT**

```
Write Playwright tests in `tests/web/` using the fixtures from fixtures/baseTest.ts
and the page objects.

Scenarios:
1. Login with valid credentials.
2. Login with invalid credentials shows an error.
3. Search for a product and add it to the cart.
4. Verify the cart total matches TOTAL_PRICE in .env.
5. Complete the checkout flow.

Requirements:
- Assertions and business scenarios stay inside the .spec.ts files.
- Use test.describe, clear test names, and tags such as @smoke / @regression.
- Read data from .env and testdata/.
```

Example `tests/web/login.spec.ts`:

```ts
import { test, expect } from '../../fixtures/baseTest';
import { ConfigReader } from '../../utils/ConfigReader';

test.describe('Login', () => {
  test('valid user can log in @smoke', async ({ page, loginPage }) => {
    await page.goto(ConfigReader.webUrl + 'index.php?route=account/login');
    await loginPage.login(ConfigReader.email, ConfigReader.password);
    await expect(page).toHaveURL(/account\/account/);
  });
});
```

---

### Step 8: Write API Tests (with Schema Validation)

**Using Prompt**

**PROMPT**

```
Create API tests in `tests/api/` using Playwright's `request` context and
@playwright/test.

Use API_BASE_URL (https://fakestoreapi.com) from .env.

Scenarios:
- GET /products/1: status 200; keys id, title, price, category, description;
  validate data types with an Ajv JSON schema stored in api/schemas/.
- GET /products: status 200 and array length > 0.
- POST /auth/login: valid credentials return a token.
- POST /products, PUT /products/1, DELETE /products/1.

Also create reusable endpoint helper classes in api/endpoints/.
Log the product title and price to the console.
```

Example `api/schemas/product.schema.ts`:

```ts
export const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'category', 'description'],
  properties: {
    id: { type: 'number' },
    title: { type: 'string' },
    price: { type: 'number' },
    category: { type: 'string' },
    description: { type: 'string' },
  },
};
```

Example `tests/api/product.spec.ts`:

```ts
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { productSchema } from '../../api/schemas/product.schema';

test('GET product by id returns valid product', async ({ request }) => {
  const response = await request.get(`${process.env.API_BASE_URL}/products/1`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  const validate = new Ajv().compile(productSchema);
  expect(validate(body)).toBeTruthy();

  console.log(`Title: ${body.title}, Price: ${body.price}`);
});
```

---

### Step 9: Write Database Tests

**Using Prompt**

**PROMPT**

```
Create a MySQL helper `utils/DBUtil.ts` using mysql2/promise that connects using
the DB_* values from .env and exposes `query(sql, params)` and `close()`.

Then create tests in `tests/db/` that:
- verify a newly registered user exists in the customer table,
- verify an order record exists after checkout.
Always close the connection in afterAll.
```

---

### Step 10: Add Accessibility Checks

**Using Prompt**

**PROMPT**

```
Add an accessibility test in `tests/web/accessibility.spec.ts` using
@axe-core/playwright. Scan the home page and the login page, and fail the test
if serious or critical violations are found. Attach the violations as JSON to
the test report.
```

---

### Step 11: Configure Reports (HTML, Custom, Allure)

**Manual**

The reporters are already declared in `playwright.config.ts`. Use these commands:

```bash
# Run all tests
npx playwright test

# Open the built-in HTML report
npx playwright show-report reports

# Generate and open the Allure report
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

> **Note:** Allure's command-line tool needs Java installed, or install it with `npm install -D allure-commandline`.

---

### Step 12: Store Your Prompts

**Manual**

Save reusable prompts as `.md` files in the `prompts/` folder (for example `prompts/create-page-object.md`, `prompts/api-test.md`). This keeps your team's prompts consistent and version-controlled.

---

### Step 13: Run, Review and Maintain

**Manual**

Useful commands:

```bash
npx playwright test                          # run everything
npx playwright test tests/web                # run only web tests
npx playwright test tests/api                # run only API tests
npx playwright test --headed                 # see the browser
npx playwright test --grep @smoke            # run tagged tests
npx playwright test --project=chromium       # one browser
npx playwright test --debug                  # debug mode
npx playwright codegen http://localhost/opencart/upload/   # record a test
```

Add a CI workflow at `.github/workflows/playwright.yml` to run tests on every push:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
        env:
          CI: true
          WEB_APP_URL: ${{ secrets.WEB_APP_URL }}
          APP_EMAIL: ${{ secrets.APP_EMAIL }}
          APP_PASSWORD: ${{ secrets.APP_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: reports
          path: |
            reports/
            allure-results/
```

---

## 3. Adding AI Agents with Playwright MCP

Playwright MCP lets an AI agent open a real browser, explore your app, and write tests from what it sees.

### 3.1 Set up the MCP server

Create `.vscode/mcp.json`:

```json
{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Open the file in VS Code and click **Start** above the server entry. Playwright MCP needs no API key.

### 3.2 Initialize the Playwright test agents

```bash
npx playwright init-agents --loop=vscode
```

This creates three agent files in `.github/agents/`, a `specs/` folder for test plans, and a `tests/seed.spec.ts` seed file:

- `playwright-test-planner.agent.md`
- `playwright-test-generator.agent.md`
- `playwright-test-healer.agent.md`

> If the command differs in your Playwright version, check the official Playwright docs (Agents section) or the instructor's repository.

### 3.3 Agent 1: Planner

**Purpose:** explores your web app and writes a test plan in Markdown.

Select the agent `playwright-test-planner` in the Copilot chat (Agent mode) and send:

```
Explore the user interface of the web application at
https://www.saucedemo.com

Based on your exploration, create a test plan covering the five core user
operations that a typical end user would perform on this e-commerce demo site.
```

For this framework, replace the URL with your own `WEB_APP_URL`. The plan is saved in `specs/`.

### 3.4 Agent 2: Generator

**Purpose:** turns the test plan into runnable Playwright tests.

Select `playwright-test-generator`, attach the plan file, and use one of these prompts:

**Prompt 1: all scenarios**

```
Generate Playwright tests for all the scenarios provided in the test plan.
```

**Prompt 2: one scenario**

```
Create a Playwright test for scenario 1.1 from <your-plan-file>.md using the
Playwright test generator agent.
```

**Prompt 3: using Page Object Model**

```
Generate Playwright tests for all the test scenarios provided in the test plan.

Requirements:
- Use TypeScript.
- Follow the Page Object Model (POM) design pattern.
- Create a separate Page Object class for each application page.
- Keep page locators and reusable page actions inside the Page Object classes.
- Keep all assertions and business scenarios inside the test (.spec.ts) files.
- Use Playwright's built-in locators (getByRole, getByLabel, getByText, etc.).
- Write clean, readable, and maintainable code.
- Organize the generated files using the following structure:

pages/
    LoginPage.ts
    ...
tests/
    ...
```

### 3.5 Agent 3: Healer

**Purpose:** runs failing tests, finds the cause (changed locator, timing, data), and fixes them.

Select `playwright-test-healer` and send:

```
Run the failing tests in tests/web, find out why they fail, and fix them.
Do not change the test intent. Summarize what you changed.
```

### 3.6 Recommended workflow

```
Planner  ->  specs/plan.md  ->  Generator  ->  tests + pages  ->  Run
                                                                   |
                                                  Healer  <-  failures
```

---

## 4. Best Practices

1. **Review all AI output.** Copilot and other agents can make mistakes.
2. **Never hard-code secrets.** Use `.env` and CI secrets.
3. **Keep assertions in tests**, and locators/actions in page objects.
4. **Prefer role-based locators** (`getByRole`, `getByLabel`) over CSS/XPath.
5. **Keep tests independent** so they can run in parallel.
6. **Use tags** (`@smoke`, `@regression`) to run the right subset.
7. **Commit your prompts** in `prompts/` so results are repeatable.
8. **Give the agent small, specific tasks** instead of "build everything".

---

## 5. Quick Checklist

- [ ] Node.js, VS Code, Copilot installed
- [ ] `env_setup.bat` run once
- [ ] Folder structure created (Step 1)
- [ ] `playwright.config.ts`, `tsconfig.json`, `.env` added (Step 2)
- [ ] Utilities, fixtures, page objects created (Steps 3 to 5)
- [ ] Test data added (Step 6)
- [ ] Web, API, DB tests written (Steps 7 to 9)
- [ ] Accessibility checks added (Step 10)
- [ ] Reports verified (Step 11)
- [ ] MCP server and agents set up (Section 3)
- [ ] CI pipeline added (Step 13)