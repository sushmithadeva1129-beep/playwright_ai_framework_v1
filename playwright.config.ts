import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  timeout: 90 * 1000,            // 90000 ms (90 secs)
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
   
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
    viewport: {width:1200,height:720},
    ignoreHTTPSErrors:true,
    permissions: ['geolocation'],
  },
  grep: /@master/,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});