# Playwright (TypeScript) Automation Framework

Production-style UI & E2E framework built with **Playwright**, **TypeScript**, **Page Object Model**, **Custom Dependency-Injected Fixtures**, **Data-Driven JSON tests**, **Retries**, **Screenshots**, **Traces**, and **HTML/JSON Reporting**.

## Prerequisites
- Node.js 18+
- Local Simulated App running (`node ../../06-CICD/Docker/mock-app/server.js`)

## Local Execution
```bash
npm install
npx playwright install chromium
npx playwright test --project=chromium
```

Run tagged smoke tests or view the HTML report:
```bash
npm run test:smoke
npm run test:report
```
