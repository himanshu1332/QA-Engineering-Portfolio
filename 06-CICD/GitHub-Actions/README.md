# GitHub Actions Pipeline Documentation

GitHub automatically discovers workflows stored in the root directory [`.github/workflows/qa-portfolio-ci.yml`](../../.github/workflows/qa-portfolio-ci.yml).

## Pipeline Triggers
1. **`push` / `pull_request` on `main`** — Fast regression gate before merging framework or test updates.
2. **`schedule` (`30 2 * * *`)** — Nightly scheduled execution across SQL integrity, API smoke, Java compile, and Playwright E2E.
3. **`workflow_dispatch`** — On-demand manual run from the GitHub Actions UI.

## Jobs & Failure Handling
- **`database-integrity-tests`**: Executes Python SQLite validation (`04-Database-Testing/Test-Scripts/validate_db.py`).
- **`mock-app-and-api-smoke`**: Boots the Node mock server and verifies auth, CRUD, and CRM integration endpoints.
- **`java-compile-check`**: Runs `mvn test-compile` across both the Selenium Hybrid framework and the Rest Assured API framework.
- **`playwright-e2e`**: Boots the mock server, executes headless Chromium tests, and uploads `playwright-html-report` (`if: always()`) for failure triage.

## Failure Notifications (Slack / Email Extension)
To enable Slack alerts in a team repository, add a `SLACK_WEBHOOK_URL` repository secret and append a final `if: failure()` step using `slackapi/slack-github-action`.
