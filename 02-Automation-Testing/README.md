# 02 — UI & BDD Automation Testing Frameworks

This directory contains **three production-style automation frameworks** built directly around the tools in my resume:

| Framework | Stack | Key Patterns & Capabilities |
| :--- | :--- | :--- |
| [`Selenium-Java-Framework/`](./Selenium-Java-Framework) | Java 17, Selenium 4, TestNG, Cucumber BDD, Maven | Hybrid (POM + PageFactory + Data-Driven + Keyword-Driven), `ThreadLocal<WebDriver>` parallel cross-browser, `RetryAnalyzer`, Log4j2, Extent & Allure reports |
| [`Playwright-TS-Framework/`](./Playwright-TS-Framework) | TypeScript, Playwright Test | POM, custom dependency-injected fixtures, parallel workers, auto-retries, trace/screenshot capture, HTML & JSON reports |
| [`Cypress-GenAI-Suite/`](./Cypress-GenAI-Suite) | TypeScript, Cypress, Cucumber BDD | Feature-file validation for Enterprise GenAI & RAG guardrails, prompt injection, grounding, and abstention checks |

## Quick Start (Against Included Simulated Target)

Start the local mock server first in terminal 1:
```bash
node 06-CICD/Docker/mock-app/server.js
```

Then run Playwright (TypeScript) in terminal 2:
```bash
cd 02-Automation-Testing/Playwright-TS-Framework
npm install
npx playwright install chromium
npx playwright test --project=chromium
```
