# Requirement Traceability Matrix (RTM) — ShopSphere Platform (Simulated)

| BRD Req ID | Requirement Description | Test Scenario | Manual Test Case(s) | Automated Coverage | Linked Defect | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `REQ-01` | Customer authentication with valid/invalid credential handling | `TS-AUTH-01` | `TC-AUTH-001`, `TC-AUTH-002` | `Playwright: smoke.spec.ts` / `Selenium: KeywordDrivenSmokeTest` | None | Covered (100%) |
| `REQ-02` | Cart item add/remove, qty cap (`1–99`), and 18% GST calculation | `TS-CART-01` | `TC-CART-001` to `TC-CART-004` | `Playwright: checkout.spec.ts` / `Selenium: CheckoutSteps` | None | Covered (100%) |
| `REQ-03` | Coupon rules (`SAVE10` >= ₹500, `FLAT200` >= ₹1500) applied pre-tax | `TS-COUP-01` | `TC-COUP-001` to `TC-COUP-003` | `Playwright: checkout.spec.ts` / `Selenium: CheckoutDataDrivenTest` | `BUG-SHOP-001` (Closed) | Covered (100%) |
| `REQ-04` | Multi-mode payment validation (Card, UPI, Wallet, COD <= ₹10,000) | `TS-PAY-01` | `TC-PAY-001` to `TC-PAY-008` | `Playwright: checkout.spec.ts` + `negative-validation.spec.ts` | `BUG-SHOP-004` (Fixed) | Covered (100%) |
| `REQ-05` | Order API to CRM Fulfilment integration & state transitions | `TS-INT-01` | `TC-INT-001`, `TC-INT-002` | `RestAssured: OrderLifecycleApiTest` + `Postman Collection` | None | Covered (100%) |

**Summary:** `5 / 5` business requirements mapped (`100%` forward & backward traceability).
