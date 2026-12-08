# Project 2: Order Management & Siebel-Style CRM Fulfilment System (Simulated)

> **Portfolio Disclaimer:** Simulated portfolio case study modeled on my **IT Infrastructure (Order Management & Siebel CRM Fulfilment)** experience.

## Application Overview
An integrated backend platform where REST API order events (`POST /api/orders`, `PATCH /api/orders/{id}`) trigger downstream Siebel-style CRM fulfilment tickets (`GET /api/crm/fulfilment/{orderId}`), persisted across relational database tables (`orders`, `order_items`, `payments`, `crm_fulfilment_tickets`).

## Tech Stack Used
- **API Automation:** Rest Assured (Java) + JSON Schema Validator + Postman / Newman
- **Database Testing:** SQL queries (JOINs, subqueries, constraint checks) + Python `sqlite3` validation runner
- **Containerization:** Docker & Docker Compose (`qa-portfolio-mock-app` + `postgres-qa`)

## Linked Portfolio Artifacts
| Artifact | Location |
| :--- | :--- |
| BRD, Test Cases, Defects & Summary | [`Project-Documentation.md`](./Project-Documentation.md) |
| Rest Assured Java Framework | [`../../03-API-Testing/RestAssured-Java-Framework`](../../03-API-Testing/RestAssured-Java-Framework) |
| Postman Collection & Newman Script | [`../../03-API-Testing/Postman-Collections`](../../03-API-Testing/Postman-Collections) |
| OpenAPI 3.0 Contract | [`../../03-API-Testing/API-Documentation/openapi-order-crm.yaml`](../../03-API-Testing/API-Documentation/openapi-order-crm.yaml) |
| SQL Schema, Queries & Validator | [`../../04-Database-Testing`](../../04-Database-Testing) |

## How to Run Locally
```bash
# 1. Start Mock API & Verify Chained API Smoke
node 06-CICD/Docker/mock-app/server.js
node 06-CICD/Docker/mock-app/smoke-check.mjs

# 2. Run SQL Backend Data Integrity Suite
python 04-Database-Testing/Test-Scripts/validate_db.py
```
