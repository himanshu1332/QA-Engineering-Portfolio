# Defect Lifecycle, Bug Reports & Root Cause Analysis (Simulated)

> **Portfolio Note:** These defect reports represent realistic simulated findings modeled on enterprise e-commerce, payment gateway, and CRM integration testing workflows.

---

## 1. Defect Lifecycle (JIRA Workflow)

```mermaid
flowchart LR
    New[New / Open] --> Triaged[Triaged / Assigned]
    Triaged --> InProg[In Progress]
    Triaged --> Rejected[Rejected / Duplicate / Cannot Reproduce]
    InProg --> Fixed[Fixed / Ready for QA]
    Fixed --> Retest{QA Sanity Retest}
    Retest -->|Pass| Verified[Verified -> Closed]
    Retest -->|Fail| Reopened[Reopened]
    Reopened --> InProg
```

---

## 2. Severity vs. Priority Matrix (Real Examples)

| Defect ID | Summary | Severity | Priority | Rationale |
| :--- | :--- | :---: | :---: | :--- |
| `BUG-SHOP-001` | GST (18%) calculated on pre-discount subtotal instead of post-coupon taxable value | **Critical (S1)** | **P1 (High)** | Financial/tax compliance inaccuracy on every discounted order |
| `BUG-SHOP-002` | Checkout confirmation brand logo renders misaligned on `1024px` viewport | **Low (S4)** | **P1 (High)** | Simple UI fix, high brand visibility on release landing page |
| `BUG-SHOP-003` | Legacy admin CSV export crashes when item SKU contains non-ASCII unicode | **High (S2)** | **P3 (Low)** | Severe crash, but SKUs are strictly ASCII and feature is internal-only |
| `BUG-SHOP-004` | Stale card validation error persists in DOM after switching payment mode to COD | **Medium (S3)** | **P2 (Medium)** | Confusing UX workaround exists (re-click Place Order) |
| `BUG-SHOP-005` | Minor typo (`"Recieved"`) in footer help tooltip | **Low (S4)** | **P4 (Low)** | Cosmetic text issue; scheduled for backlog polish |

---

## 3. Detailed Defect Report Sample (`BUG-SHOP-001`)

- **Title:** `[Tax Engine] 18% GST calculated before coupon discount instead of post-discount taxable value`
- **Environment:** QA Staging | Chromium 131 | Build `v2.4.0-rc1`
- **Severity:** Critical | **Priority:** P1 | **Status:** Verified & Closed (Fixed in `v2.4.0-rc2`)
- **Steps to Reproduce:**
  1. Add *Wireless Headphones* (`₹2,000`) to cart.
  2. Apply coupon `FLAT200` (`₹200` off).
  3. Observe calculated GST and Final Total.
- **Expected Result:** Taxable amount = `2000 - 200 = ₹1,800`; GST (`18%`) = `₹324`; Total = `₹2,124`.
- **Actual Result:** GST computed on `₹2,000` (`₹360`), resulting in `₹2,160` overcharge (`₹36` tax discrepancy).
- **Evidence:** Linked automated test failure in `checkout.spec.ts` & API response payload diff.

---

## 4. Production Defect Root Cause Analysis (RCA) Sample

- **Incident:** Duplicate `CREATED` orders observed when mobile users tapped *Place Order* twice on slow 3G networks.
- **Root Cause:** Payment API `POST /api/orders` lacked an `Idempotency-Key` check, and the UI button was not disabled during the in-flight request.
- **Corrective Action:** Added client-side button lock + server-side idempotency enforcement.
- **Preventive QA Action:** Added automated double-submit & `Idempotency-Key` API regression tests (`TC-INT-003`), preventing recurrence across releases.
