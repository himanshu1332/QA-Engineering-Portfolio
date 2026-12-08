# Project 1: ShopSphere E-Commerce Checkout & Payment Gateway (Simulated)

> **Portfolio Disclaimer:** Simulated portfolio case study modeled on my **E-Commerce Platform (Payment Gateway & Shopping Cart)** domain expertise.

## Application Overview
A simulated web storefront supporting customer authentication, dynamic cart management, promotional coupon rules (`SAVE10`, `FLAT200`), 18% GST tax calculation, and four payment channels (**Card**, **UPI**, **Digital Wallet**, **Cash on Delivery**).

## Tech Stack Used
- **UI Automation:** Playwright (TypeScript POM + Fixtures) & Selenium WebDriver (Java Hybrid + Cucumber BDD)
- **Manual QA:** BVA, Equivalence Partitioning, Decision Tables, RTM, JIRA-style Defect Reports

## Linked Portfolio Artifacts
| Artifact | Location |
| :--- | :--- |
| Business Requirements & Test Strategy | [`BRD-And-Test-Strategy.md`](./BRD-And-Test-Strategy.md) |
| Test Scenarios & Black-Box Matrices | [`../../01-Manual-Testing/Test-Scenarios/Test-Scenarios-And-Design-Techniques.md`](../../01-Manual-Testing/Test-Scenarios/Test-Scenarios-And-Design-Techniques.md) |
| Detailed Test Cases (`21` cases) | [`../../01-Manual-Testing/Test-Cases/ECommerce-Test-Cases.csv`](../../01-Manual-Testing/Test-Cases/ECommerce-Test-Cases.csv) |
| Playwright TS Suite | [`../../02-Automation-Testing/Playwright-TS-Framework`](../../02-Automation-Testing/Playwright-TS-Framework) |
| Selenium Java Hybrid + BDD | [`../../02-Automation-Testing/Selenium-Java-Framework`](../../02-Automation-Testing/Selenium-Java-Framework) |
| Defect Reports & Release Summary | [`../../01-Manual-Testing/Test-Summary-Reports/Release-Test-Summary-Report.md`](../../01-Manual-Testing/Test-Summary-Reports/Release-Test-Summary-Report.md) |

## How to Run Locally
```bash
# Terminal 1
node 06-CICD/Docker/mock-app/server.js

# Terminal 2
cd 02-Automation-Testing/Playwright-TS-Framework
npm install && npx playwright install chromium
npx playwright test --project=chromium
```
