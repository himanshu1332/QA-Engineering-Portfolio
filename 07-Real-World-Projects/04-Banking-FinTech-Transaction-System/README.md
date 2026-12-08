# Project 4: Banking & FinTech Ledger & Fund Transfer System (Domain-Expansion Project)

> **Transparency Note:** Banking & FinTech is **not** a prior Accenture domain on my resume. This is a **Domain-Expansion Portfolio Project** applying my proven **REST API testing, idempotency validation, negative boundary testing, and SQL ledger reconciliation** skills to financial transaction workflows.

## Application Overview
Simulated core-banking transfer service (`/api/banking/accounts`, `/api/banking/transfers` inside `06-CICD/Docker/mock-app/server.js`) supporting Savings & Checking accounts, Bearer authentication, `Idempotency-Key` duplicate-transfer protection, balance sufficiency checks (`422`), and double-entry ledger reconciliation.

## Linked Artifacts
| Artifact | Location |
| :--- | :--- |
| BRD, Test Strategy, Cases & Defect Report | [`Banking-Test-Documentation.md`](./Banking-Test-Documentation.md) |
| Runnable Banking API & Ledger Integrity Script | [`banking-api-check.mjs`](./banking-api-check.mjs) |

## Run Locally
```bash
# Terminal 1
node 06-CICD/Docker/mock-app/server.js

# Terminal 2
node 07-Real-World-Projects/04-Banking-FinTech-Transaction-System/banking-api-check.mjs
```
