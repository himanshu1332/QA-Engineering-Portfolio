# Automation Framework Architecture Guide

## 1. Design Principles Applied Across Suites
1. **Strict Separation of Concerns:** Locators and UI actions live in Page Objects (`pages/`); test assertions and business flows live in test specs or Cucumber step definitions.
2. **Thread-Safe Parallelism:**
   - **Selenium Java:** `ThreadLocal<WebDriver>` inside `DriverFactory` isolates browser sessions across TestNG parallel threads.
   - **Playwright TS:** Built-in browser context isolation per worker via custom `test.extend` fixtures.
3. **Zero Static Waits:** No `Thread.sleep()` or `waitForTimeout()`. Selenium uses parameterized `WebDriverWait` (`WaitUtils`); Playwright uses web-first auto-retrying assertions (`expect(locator).toHaveText()`).
4. **Configuration & Environment Management:** Externalized `config.properties` / `env` variables (`BASE_URL`, `BROWSER`, `HEADLESS`, `RETRY_COUNT`) allow seamless local, Docker, and CI execution without code edits.
5. **Resilience & Observability:**
   - Automatic screenshots/traces on failure (`TestListener` + `ScreenshotUtils` in Java; `trace: 'on-first-retry'` & `screenshot: 'only-on-failure'` in Playwright).
   - Automatic retry on transient infrastructure flakes (`RetryAnalyzer` in TestNG; `retries: 1` in Playwright CI).
   - Structured logging via Log4j2 (Java) and structured logger helper (TypeScript).

## 2. Hybrid Framework Patterns (Selenium Java)
- **Page Object Model + PageFactory:** `@FindBy` elements for static fields combined with dynamic `By` locators for list items.
- **Data-Driven Testing:** External JSON/CSV payloads loaded into TestNG `@DataProvider` methods (`checkout_data.json`).
- **Keyword-Driven Engine:** Clean action-dispatch map (`KeywordEngine.java`) translating CSV test steps (`OPEN`, `TYPE`, `CLICK`, `ASSERT_TEXT`) into reusable WebDriver actions—ideal for rapid smoke suite authoring.
- **Cucumber BDD Layer:** Business-readable `.feature` files backed by `Hooks` and `CheckoutSteps` sharing the exact same `DriverFactory` and Page Objects.
