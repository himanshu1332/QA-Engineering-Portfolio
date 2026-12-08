# API Testing — Interview Q&A

### 1. How do you structure a Rest Assured framework for maintainability?
- Separate **Config** (`ApiConfig`), **Reusable Specs** (`RequestSpecBuilder` / `ResponseSpecBuilder` in `SpecFactory`), **POJO Models** (`OrderRequest`), **API Client wrappers** (`OrderApiClient`), and **Test Classes** (`OrderLifecycleApiTest`).

### 2. What is API Chaining and why is it critical?
- Extracting dynamic values (`token`, `orderId`, `crmTicketId`) from one response and passing them into subsequent requests (`POST /auth/login -> POST /orders -> PATCH /orders/{id} -> GET /crm/fulfilment/{id} -> DELETE /orders/{id}`). It verifies real end-to-end state propagation rather than isolated endpoints.

### 3. What validations go beyond checking HTTP `200`?
- **JSON Schema validation** (`JsonSchemaValidator`) for required fields, types, and regex patterns (`^ORD-\\d+$`).
- **Business math & state assertions** (post-discount tax calculation, CRM stage transition).
- **Negative testing** (`401` missing token, `400` invalid payload, `404` missing ID, `422` insufficient funds).
- **Idempotency & SLA latency checks** (`responseTime < 1500ms`).

### 4. Why maintain both Postman/Newman and Rest Assured?
- **Postman** accelerates exploratory testing, manual debugging, and sharing collections with devs/PMs; **Newman** runs those collections in CI. **Rest Assured (Java)** integrates natively with TestNG, Allure, JDBC DB assertions, and shared Java test utilities.
