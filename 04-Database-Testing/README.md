# 04 — Database Testing & Backend SQL Validation

Demonstrates backend data integrity testing across **Order Management** and **Siebel-style CRM Fulfilment** tables (mirrors my IT Infrastructure project experience).

## Contents
- [`Schema-And-Seed/`](./Schema-And-Seed) — Relational DDL (`01_schema.sql`) & realistic seed dataset (`02_seed_data.sql`)
- [`SQL-Queries/`](./SQL-Queries) — CRUD validation, JOINs, subqueries, orphan/duplicate checks, and stored-procedure validation patterns
- [`Data-Validation/API-To-DB-Validation-Matrix.md`](./Data-Validation/API-To-DB-Validation-Matrix.md) — API-to-SQL reconciliation matrix
- [`Test-Scripts/validate_db.py`](./Test-Scripts/validate_db.py) — Runnable Python `sqlite3` automated backend integrity suite

## Run Automated DB Validation Locally
```bash
python 04-Database-Testing/Test-Scripts/validate_db.py
```
