# Stored Procedure & Trigger Validation Approach (PostgreSQL / Oracle Pattern)

In enterprise Order Management and CRM systems, business logic such as **automatic CRM ticket creation** or **status transition auditing** is often enforced via database stored procedures or triggers.

## Sample Validation Checklist
1. **Input Boundary Tests:** Call `sp_create_order(...)` with `quantity = 0` or negative `unit_price` and verify constraint exception (`CHECK_VIOLATION`) with **zero partial inserts** (atomic transaction rollback).
2. **Trigger Audit Trail:** Update `orders.order_status` from `CREATED` -> `CONFIRMED` and assert an audit row is written with `old_status = 'CREATED'`, `new_status = 'CONFIRMED'`, and non-null `changed_at`.
3. **Concurrency / Locking:** Simulate two parallel updates on the same `order_id` to confirm optimistic/pessimistic locking prevents lost updates.
