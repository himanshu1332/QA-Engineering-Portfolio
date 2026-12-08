# BRD, Test Cases, Defects & Summary — Order Management & CRM (Simulated)

## 1. Business Requirements (BRD)
- **ORD-01:** Authenticated clients create orders via `POST /api/orders`; response returns `201 Created` with generated `ORD-XXXX` and `CRM-XXXX` ticket ID.
- **ORD-02:** Updating order status to `CONFIRMED` via `PATCH /api/orders/{id}` must synchronize the CRM ticket stage from `QUEUED` to `PROCESSING`.
- **ORD-03:** Database integrity must enforce `orders.subtotal == SUM(order_items.quantity * unit_price)` and zero orphan CRM tickets after order cancellation (`DELETE`).

## 2. Key Test Scenarios & Cases
| ID | Scenario | Layer | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-OM-01` | Unauthenticated `GET /api/orders` | API | `401 UNAUTHORIZED` |
| `TC-OM-02` | Chained `POST -> GET -> PUT -> PATCH -> CRM GET -> DELETE` | API Integration | Status syncs `QUEUED -> PROCESSING`; schema matches `order-response-schema.json` |
| `TC-OM-03` | Payment capture matches order total across `orders` & `payments` | SQL | `0` mismatched rows |
| `TC-OM-04` | Order deletion removes dependent CRM ticket | API + SQL | `GET /api/crm/fulfilment/{id}` returns `404` |

## 3. Sample Defect Report (`BUG-CRM-002`)
- **Summary:** `[CRM Sync] PATCH /api/orders/{id} to CONFIRMED left CRM ticket in QUEUED stage`
- **Severity:** High (S2) | **Priority:** P1
- **Root Cause:** Async event handler skipped `PATCH` route and only listened to `PUT`.
- **Fix Verification:** Added integration test in `OrderLifecycleApiTest.java` & `smoke-check.mjs`; verified `PROCESSING` state transition.

## 4. Simulated Test Summary
- **API & Contract Checks:** `100%` pass across CRUD, auth, negative (`400/401/404`), and SLA latency (`< 1500ms`).
- **SQL Integrity Checks:** `5/5` validation queries passed with zero orphan records.
