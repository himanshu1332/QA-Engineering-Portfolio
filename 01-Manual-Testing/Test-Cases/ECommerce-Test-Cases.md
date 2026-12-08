# Detailed Test Cases — ShopSphere E-Commerce & Payment Platform (Simulated)

> Machine-readable export available in [`ECommerce-Test-Cases.csv`](./ECommerce-Test-Cases.csv) (importable into JIRA / Zephyr).

## Test Suite Summary by Type

| Test Type | Count | Coverage Focus |
| :--- | :---: | :--- |
| **Smoke** | 2 | Sign-in and basic Cart + GST calculation |
| **Sanity** | 1 | Item removal recalculates subtotal/tax to zero |
| **Functional & BVA** | 5 | Quantity cap (`99`), `SAVE10`, `FLAT200`, multi-item aggregation |
| **Regression (Multi-Payment)** | 4 | Card, UPI, Digital Wallet, COD happy paths |
| **Negative Validation** | 6 | Bad login, expired coupon, empty cart, malformed Card/UPI, COD > ₹10,000 |
| **Integration & System** | 3 | UI/API Order Creation -> CRM Ticket -> State transition |
| **UAT** | 1 | Stakeholder acceptance across browsers and payment modes |

## Highlighted Test Cases (Sample Detail View)

### `TC-COUP-001` — Apply `SAVE10` Coupon Above Minimum Spend (₹500)
- **Module:** Promotions | **Priority:** P1 | **Type:** Functional
- **Preconditions:** Cart contains *Wireless Headphones* (`₹2,000`).
- **Steps:**
  1. Enter `SAVE10` into `#coupon-input`.
  2. Click **Apply Coupon**.
- **Expected Result:** Discount = `₹200` (`10%`), Taxable Value = `₹1,800`, GST (`18%`) = `₹324`, Final Total = `₹2,124`.

### `TC-PAY-005` — Block COD When Order Total Exceeds ₹10,000 (BVA)
- **Module:** Payment | **Priority:** P1 | **Type:** BVA / Negative
- **Preconditions:** Cart contains 3x *Mechanical Keyboard* (`Subtotal = ₹10,500`, `Total with GST = ₹12,390`).
- **Steps:**
  1. Select `COD` from Payment Method dropdown.
  2. Click **Place Order**.
- **Expected Result:** Order is blocked; inline error displays `"COD unavailable for orders above ₹10000"`.
