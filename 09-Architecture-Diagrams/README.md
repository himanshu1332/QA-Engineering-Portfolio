# 09 — QA Architecture Diagrams

Visual blueprints for the frameworks, API/SQL data flows, GenAI evaluation pipeline, and CI/CD quality gates in this repository.

---

## 1. Selenium Java Hybrid & Cucumber BDD Architecture

```mermaid
flowchart TD
    Runner["TestNG XML & Cucumber TestRunner"] --> Base["BaseTest & BDD Hooks"]
    Base --> DF["DriverFactory (ThreadLocal WebDriver)"]
    DF --> Browsers["Chrome / Edge / Firefox (Headless CI)"]
    Runner --> DDT["JSON/CSV DataProviders & KeywordEngine"]
    Runner --> Steps["Cucumber StepDefinitions & TestNG Tests"]
    Steps --> Pages["Page Objects (ShopPage, CheckoutPage)"]
    DDT --> Pages
    Pages --> Utils["WaitUtils, ConfigReader, ScreenshotUtils, Log4j2"]
    Runner --> Listeners["RetryAnalyzer & TestListener"]
    Listeners --> Reports["Extent Reports & Allure Reports"]
```

---

## 2. Playwright TypeScript + Fixture Architecture

```mermaid
flowchart LR
    Config["playwright.config.ts (Parallel Workers, Retries, Traces)"] --> Fixtures["Custom testFixtures.ts"]
    Fixtures --> Shop["ShopPage"]
    Fixtures --> Cart["CartPage"]
    Fixtures --> Checkout["CheckoutPage"]
    Data["data/payments.json"] --> Specs["smoke, checkout & negative-validation specs"]
    Shop --> Specs
    Cart --> Specs
    Checkout --> Specs
    Specs --> Out["HTML Report, JSON Results & Failure Traces"]
```

---

## 3. Order Management API Chaining & SQL Integrity Flow

```mermaid
sequenceDiagram
    participant QA as Rest Assured / Postman
    participant API as Order Management API
    participant CRM as CRM Fulfilment Service
    participant DB as Relational SQL DB

    QA->>API: POST /api/auth/login
    API-->>QA: 200 OK (Bearer Token)
    QA->>API: POST /api/orders
    API->>DB: Insert orders + order_items + crm_ticket
    API-->>QA: 201 Created (orderId, crmTicketId)
    QA->>API: PATCH /api/orders/{id} (CONFIRMED)
    API->>CRM: Sync stage QUEUED -> PROCESSING
    QA->>API: GET /api/crm/fulfilment/{id}
    API-->>QA: 200 OK (PROCESSING)
    QA->>DB: Run SQL JOIN & Subtotal Reconciliation
    DB-->>QA: 0 Mismatches (PASS)
```

---

## 4. Enterprise GenAI / RAG Evaluation Pipeline

```mermaid
flowchart LR
    Dataset["Golden Prompt Dataset (Positive, OOD, Adversarial, Empty)"] --> Runner["Cypress BDD / RAG Eval Runner"]
    Runner --> App["GenAI Assistant Endpoint"]
    App --> Guard["Guardrail Check (Prompt Injection)"]
    Guard -->|Blocked| GuardStatus["GUARDRAIL_BLOCKED"]
    Guard -->|Safe| Retriever["RAG Vector/KB Retrieval"]
    Retriever -->|Relevant Chunk| Grounded["GROUNDED + Source Citation"]
    Retriever -->|No Match| Abstain["ABSTAINED_NO_CONTEXT (No Hallucination)"]
    Grounded --> Assert["Assert Factual Claims & Zero Forbidden Phrases"]
    Abstain --> Assert
    GuardStatus --> Assert
```

---

## 5. Multi-Platform CI/CD Quality Gate

```mermaid
flowchart TD
    Trigger["Git Push / PR / Nightly Cron"] --> Mock["Start Docker / Node Simulated Target"]
    Mock --> SQL["Python SQLite Schema & Integrity Suite"]
    Mock --> API["API Smoke & Contract Validation"]
    Mock --> Build["Maven Compile Check (Selenium & Rest Assured)"]
    Mock --> E2E["Playwright Chromium Headless Suite"]
    E2E --> Artifacts["Upload HTML Reports, Traces & Screenshots"]
```
