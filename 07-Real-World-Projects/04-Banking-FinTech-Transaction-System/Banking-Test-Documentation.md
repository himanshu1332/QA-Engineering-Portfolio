# BRD, Test Cases & Defects — Banking Transfer System (Domain-Expansion Project)

## 1. Business Requirements (BRD)
- **BNK-01 (Auth):** All account & transfer endpoints require a valid Bearer JWT (`401` otherwise).
- **BNK-02 (Idempotency):** Every `POST /api/banking/transfers` requires an `Idempotency-Key` header; replaying the same key must return the original receipt (`200`) **without** debiting the sender twice.
- **BNK-03 (Balance & Boundary Rules):** Transfers `<= 0` return `400 INVALID_AMOUNT`; transfers exceeding sender balance return `422 INSUFFICIENT_FUNDS`; self-transfers (`ACC-101 -> ACC-101`) return `400 INVALID_ACCOUNT`.
- **BNK-04 (Conservation of Funds):** Sum of all account balances before and after any sequence of transfers must remain strictly invariant (`SUM(before) == SUM(after)`).

## 2. Test Cases Summary
| ID | Scenario | Type | Expected Outcome |
| :--- | :--- | :--- | :--- |
| `TC-BNK-01` | Valid transfer `₹5,000` from `ACC-101` to `ACC-102` | Positive | `201 SETTLED`; balances become `45,000` & `25,000` |
| `TC-BNK-02` | Replay transfer with identical `Idempotency-Key` | Idempotency | Returns original `TXN-XXXXX`; sender **not** debited again |
| `TC-BNK-03` | Transfer exceeding available balance (`₹999,999`) | Negative / BVA | `422 INSUFFICIENT_FUNDS`; balances unchanged |
| `TC-BNK-04` | Missing `Idempotency-Key` header | Negative | `400 MISSING_IDEMPOTENCY_KEY` |
| `TC-BNK-05` | Zero or negative transfer amount (`0`, `-100`) | BVA | `400 INVALID_AMOUNT` |

## 3. Sample Defect Report (`BUG-BNK-003`)
- **Summary:** `[Transfers] Network retry without idempotency enforcement double-debited source account`
- **Severity:** Critical (S1) | **Priority:** P0
- **Preventive Control:** Automated idempotency replay & conservation-of-funds assertion in `banking-api-check.mjs`.
