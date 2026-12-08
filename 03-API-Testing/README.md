# 03 — API Testing & Contract Automation

This section demonstrates REST API testing using both **Rest Assured (Java)** and **Postman / Newman**, covering:
- **HTTP Methods:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- **Bearer Token Authentication** & `401 Unauthorized` negative validation
- **JSON Schema Validation** against strict response contracts
- **API Chaining:** Login -> Create Order (`POST`) -> Fetch (`GET`) -> Update Status (`PATCH`) -> Verify CRM Fulfilment (`GET`) -> Cancel/Delete (`DELETE`)
- **SLA Response Time Checks** (`< 1000 ms`) & Data-Driven payloads

## Folder Structure
- [`RestAssured-Java-Framework/`](./RestAssured-Java-Framework) — Maven + Rest Assured + TestNG + Jackson + JSON Schema Validator + Allure
- [`Postman-Collections/`](./Postman-Collections) — Exported Postman collection, environment file, and Newman CLI runner
- [`API-Documentation/openapi-order-crm.yaml`](./API-Documentation/openapi-order-crm.yaml) — OpenAPI 3.0 specification for Order Management & CRM Fulfilment
