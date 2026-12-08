# Automation Framework — Interview Q&A

### 1. Why use both Playwright (TypeScript) and Selenium (Java) in your stack?
- **Selenium (Java):** Mature enterprise ecosystem with TestNG, Cucumber BDD, Extent/Allure, and strong JVM/Maven integration—ideal for large enterprise regression suites (where my Hybrid framework cut regression effort by 35%).
- **Playwright (TypeScript):** Built-in auto-waiting, network interception, isolated browser contexts, trace viewer, and fast parallel workers—reducing flakiness and speeding up failure triage.

### 2. How do you achieve thread-safe parallel execution in Selenium?
- Wrap `WebDriver` inside `ThreadLocal<WebDriver>` (`DriverFactory.java`). Each TestNG thread initializes and quits its own isolated driver instance in `@BeforeMethod` / `@AfterMethod`, avoiding cross-thread session collisions.

### 3. How do you eliminate flaky tests?
1. Never use `Thread.sleep`; use explicit `WebDriverWait` (Selenium) or auto-retrying web assertions (`expect(locator).toHaveText()` in Playwright).
2. Isolate test data and state per test instead of sharing mutable records.
3. Capture traces (`on-first-retry`) and screenshots on failure to diagnose root causes rather than masking bugs.
4. Use `RetryAnalyzer` strictly for transient network/infra blips, and track retry rates in reports.

### 4. Explain your Hybrid Framework architecture.
- Combines **Page Object Model (POM) + PageFactory** (reusable UI abstractions), **Data-Driven** JSON/CSV `@DataProvider`s, **Keyword-Driven** action mapping (`KeywordEngine.java`), **Cucumber BDD** for stakeholder-readable acceptance tests, **Log4j2**, **Extent/Allure**, and **Jenkins/Azure DevOps** triggers.
