# QA Engineering & SDET Portfolio — Himanshu Chaudhary

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?style=flat-square&logo=playwright)
![Selenium](https://img.shields.io/badge/Selenium%204-Java%2017-43B02A?style=flat-square&logo=selenium)
![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?style=flat-square&logo=cucumber)
![RestAssured](https://img.shields.io/badge/Rest%20Assured-API%20Automation-orange?style=flat-square)
![Cypress](https://img.shields.io/badge/Cypress-GenAI%20BDD-17202C?style=flat-square&logo=cypress)
![SQL](https://img.shields.io/badge/SQL-Data%20Integrity-336791?style=flat-square&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Test%20Env-2496ED?style=flat-square&logo=docker)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions%20%7C%20Jenkins%20%7C%20Azure%20DevOps-2088FF?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

> **Portfolio Transparency Notice:** All applications, APIs, datasets, defect logs, and execution reports inside this repository are **simulated portfolio demonstrations** built to showcase practical SDET engineering capability. Experience metrics reflect my actual background while keeping proprietary client details confidential.

---

## 1. Professional Introduction

I am a **QA Automation Engineer / SDET** with **4 years of experience at Accenture** delivering quality engineering across **E-Commerce**, **IT Infrastructure (Order Management & Siebel CRM)**, and **Enterprise Generative AI** platforms.

### Career Highlights (Resume-Backed)
- Built a **Hybrid Selenium (Java) + Cucumber BDD + TestNG + POM** framework with reusable config, waits, screenshots, logging, Extent/Allure reporting, and external test data — **cutting regression execution effort by 35%**.
- Authored **Playwright (TypeScript)** suites using page objects, custom fixtures, parallel execution, retries, traces, and HTML reports.
- Automated **1000+ API and Cucumber feature-file test cases** across enterprise applications.
- Integrated UI and API regression suites into **Jenkins** and **Azure DevOps** deployment pipelines.
- **Reduced defect leakage by 20%** by expanding REST API validation, SQL backend checks, and release validation coverage.
- Tested **Generative AI / LLM & RAG** workflows for prompt-response accuracy, source grounding, hallucination prevention, and model-release regression.

---

## 2. Technical Skill Matrix

| Tier | Capabilities |
| :--- | :--- |
| **Strong Skills** *(Production experience)* | **Playwright (TypeScript)**, **Selenium WebDriver (Java)**, **Cucumber BDD**, **TestNG**, **Page Object Model / Hybrid / Data-Driven**, **Rest Assured (Java)**, **Postman**, **JSON Schema Validation**, **SQL**, **Jenkins**, **Azure DevOps**, **Git**, **JIRA**, **Zephyr**, **Confluence**, **Allure / Extent Reports**, **GenAI / LLM & RAG Testing**, **Agile Scrum / SDLC / STLC / RCA** |
| **Intermediate Skills** *(Applied / Certified)* | **Cypress + Cucumber**, **JUnit**, **Keyword-Driven Frameworks**, **GitHub Actions**, **Docker**, **Mobile & Email Testing**, **UiPath Test Cloud (Level 3 Expert / Agentic Testing Level 2)**, **Azure AI Essentials** |
| **Learning Roadmap** *(Explicitly labeled)* | **Performance Testing (`k6` / Apache JMeter)** — documented in [`05-Performance-Testing/`](./05-Performance-Testing/README.md); **Native Mobile Automation (Appium)**; **Contract Testing (Pact)** |

---

## 3. Repository Navigation & Portfolio Index

| Section | Focus Area | Key Deliverables |
| :--- | :--- | :--- |
| [`01-Manual-Testing/`](./01-Manual-Testing/README.md) | STLC, Test Design & Governance | Master Test Plan, BVA/EP/Decision Table/State Transition, 21 Test Cases (`.csv` & `.md`), Defect Lifecycle & RCA, RTM, Release Summary |
| [`02-Automation-Testing/`](./02-Automation-Testing/README.md) | UI & BDD Automation Frameworks | **Selenium Java Hybrid** (POM + BDD + Keyword + DDT + `ThreadLocal`), **Playwright TS** (Fixtures + Retries + Traces), **Cypress GenAI BDD** |
| [`03-API-Testing/`](./03-API-Testing/README.md) | REST API & Contract Testing | **Rest Assured (Java)** chained CRUD + Schema + SLA tests, **Postman Collection + Newman**, OpenAPI 3.0 spec |
| [`04-Database-Testing/`](./04-Database-Testing/README.md) | SQL & Backend Data Integrity | Relational DDL & seed data, JOIN/subquery/reconciliation SQL scripts, runnable Python `sqlite3` integrity validator |
| [`05-Performance-Testing/`](./05-Performance-Testing/README.md) | Upskilling Track *(Learning Only)* | 6-week k6 (TypeScript) & JMeter study plan + Load/Stress/Spike/Endurance scenario templates |
| [`06-CICD/`](./06-CICD/README.md) | Pipelines & Docker Test Target | **GitHub Actions** ([workflow](./.github/workflows/qa-portfolio-ci.yml)), **Jenkinsfile**, **Azure Pipelines**, **Docker Compose**, zero-dependency Node mock server |
| [`07-Real-World-Projects/`](./07-Real-World-Projects) | 4 End-to-End Case Studies | 1. E-Commerce Checkout, 2. Order Management & CRM, 3. GenAI/RAG Eval, 4. Banking/FinTech *(Domain Expansion)* |
| [`08-Interview-Preparation/`](./08-Interview-Preparation/README.md) | SDET Interview Readiness | Manual, Automation, API, SQL, GenAI/CI/CD Q&A + STAR-method project pitch scripts |
| [`09-Architecture-Diagrams/`](./09-Architecture-Diagrams/README.md) | Visual System Blueprints | Mermaid diagrams for Selenium Hybrid, Playwright, API+DB chaining, GenAI RAG, and CI/CD |

---

## 4. Quick Local Execution Guide

All core suites target the **included zero-dependency local simulated app** (`http://127.0.0.1:4100`).

### Step 1: Start the Simulated Multi-Domain App
```bash
node 06-CICD/Docker/mock-app/server.js
```
*(Or via Docker: `cd 06-CICD/Docker && docker compose up -d --build`)*

### Step 2: Run Verification Suites
```bash
# 1. SQL Schema & Backend Data Integrity (Python 3 built-in sqlite3)
python 04-Database-Testing/Test-Scripts/validate_db.py

# 2. Order Management & CRM API Chained Smoke Check (Node.js)
node 06-CICD/Docker/mock-app/smoke-check.mjs

# 3. GenAI / RAG Golden Dataset Evaluation Runner (Node.js)
node 07-Real-World-Projects/03-GenAI-RAG-Evaluation-Platform/eval-runner.mjs

# 4. Banking Idempotency & Ledger Invariant Check (Node.js)
node 07-Real-World-Projects/04-Banking-FinTech-Transaction-System/banking-api-check.mjs
```

### Step 3: Run Full UI & Java Suites
```bash
# Playwright (TypeScript)
cd 02-Automation-Testing/Playwright-TS-Framework
npm install && npx playwright install chromium && npx playwright test --project=chromium

# Selenium (Java) Hybrid + Cucumber BDD
cd 02-Automation-Testing/Selenium-Java-Framework
mvn test

# Rest Assured (Java) API Suite
cd 03-API-Testing/RestAssured-Java-Framework
mvn test
```

---

## 5. GitHub Publishing & Contact

- **GitHub Publishing Steps:** See [`GITHUB_PUBLISHING_GUIDE.md`](./GITHUB_PUBLISHING_GUIDE.md) for staged commit commands and repository setup.
- **Author:** Himanshu Chaudhary — SDET | QA Automation Engineer
- **LinkedIn:** `https://www.linkedin.com/in/himanshuchaudhary13`
- **Email:** `<your-public-contact-email@example.com>` *(replace placeholder before publishing if desired; private phone/credentials intentionally omitted)*
