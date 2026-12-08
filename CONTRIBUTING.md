# Contributing to QA-Engineering-Portfolio

Thank you for reviewing or contributing to this QA Engineering Portfolio. This repository follows production SDET engineering standards.

## Branching Strategy

- `main` — Stable, verified documentation and runnable automation suites.
- `feat/<scope>` — New test suites, page objects, or project case studies (e.g., `feat/playwright-checkout`).
- `fix/<scope>` — Locator fixes, flaky test stabilization, or documentation corrections.
- `ci/<scope>` — GitHub Actions, Jenkins, Azure DevOps, or Docker updates.

## Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(playwright): add UPI negative payment validation spec`
- `fix(selenium): replace static sleep with explicit WebDriverWait in CartPage`
- `docs(manual): add boundary value matrix for coupon thresholds`
- `ci(actions): add scheduled nightly API and DB validation job`

## Code Quality Checklist

1. **No hardcoded secrets or PII**: Use environment variables or `.env.example` placeholders.
2. **Zero `Thread.sleep` / `waitForTimeout`**: Always use explicit waits or Playwright auto-waiting assertions.
3. **Page Object separation**: Keep selectors and page interactions inside Page Objects; keep assertions inside test specs or step definitions.
4. **Thread-safety**: Use `ThreadLocal<WebDriver>` in Java parallel suites and isolated test contexts in Playwright.
5. **Local verification**: Run the relevant linter, unit/DB validation script, or test runner before opening a PR.
