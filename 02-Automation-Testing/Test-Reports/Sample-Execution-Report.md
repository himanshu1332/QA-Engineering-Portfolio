# Sample Automation Execution Report (Simulated)

> **Note:** Sample output format demonstrating how Allure, Extent Reports, and Playwright HTML Reports present suite health in CI.

## Playwright TypeScript — Chromium Headless Run (Simulated Summary)
- **Target:** `http://127.0.0.1:4100` (ShopSphere Demo App)
- **Workers:** `4` parallel workers
- **Total Specs:** `9` (`smoke.spec.ts`, `checkout.spec.ts`, `negative-validation.spec.ts`)
- **Passed:** `9` | **Failed:** `0` | **Flaky (Retried):** `0`
- **Artifacts Generated:** `playwright-report/index.html`, `test-results/` (screenshots & traces captured on failure)

## Selenium Java Hybrid + Cucumber BDD Run (Simulated Summary)
- **TestNG Suite:** `testng.xml` (`parallel="methods"`, `thread-count="3"`)
- **Browsers Verified:** Chrome Headless, Edge Headless
- **Reports:** `extent-reports/ExtentReport.html` & `allure-results/`
