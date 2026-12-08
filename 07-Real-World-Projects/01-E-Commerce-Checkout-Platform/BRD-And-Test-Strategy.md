# BRD & Test Strategy — ShopSphere E-Commerce Checkout (Simulated)

## 1. Business Requirements (BRD)
- **REQ-01 (Auth):** Registered buyers sign in with email/password; invalid attempts show `"Invalid credentials"`.
- **REQ-02 (Cart & Tax):** Buyers can add/remove items (`1–99` qty cap). GST is `18%` applied on `(subtotal - discount)`.
- **REQ-03 (Coupons):** `SAVE10` grants `10%` off for `subtotal >= ₹500`; `FLAT200` grants `₹200` off for `subtotal >= ₹1,500`.
- **REQ-04 (Payment Modes):**
  - `CARD`: Requires 4-digit card suffix.
  - `UPI`: Requires valid handle containing `@`.
  - `WALLET`: Requires wallet reference (`>= 4` chars).
  - `COD`: Permitted only when `total <= ₹10,000`.

## 2. Test Strategy Summary
- **Risk Focus:** Financial calculation rounding (discount before tax) and payment validation edge cases.
- **Automation Pyramid:** Fast smoke & cross-browser multi-payment matrix automated in **Playwright (TS)** + **Selenium (Java) Cucumber BDD**, backed by manual exploratory charters for DOM state transitions.
- **Sample Execution Outcome (Simulated):** `21/21` manual cases passed; `BUG-SHOP-001` (pre-discount GST calculation) identified and verified fixed prior to release sign-off.
