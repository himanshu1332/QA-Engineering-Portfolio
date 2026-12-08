# Test Scenarios & Black-Box Test Design Techniques (Simulated)

This document demonstrates structured test design techniques applied to the **ShopSphere E-Commerce & Payment Platform**.

---

## 1. Boundary Value Analysis (BVA)

### A. Cart Item Quantity (`Allowed: 1 to 99`)
| Boundary | Input Qty | Expected Behavior | Test Case Ref |
| :--- | :---: | :--- | :--- |
| Below Min (`min - 1`) | `0` | Rejected or item removed from cart | `TC-CART-003` |
| Minimum (`min`) | `1` | Accepted; subtotal = `1 * unitPrice` | `TC-CART-001` |
| Inside Range | `50` | Accepted; subtotal = `50 * unitPrice` | `TC-CART-002` |
| Maximum (`max`) | `99` | Accepted; quantity capped at 99 | `TC-CART-004` |
| Above Max (`max + 1`) | `100` | Rejected / capped at 99 with warning | `TC-CART-005` |

### B. Coupon `SAVE10` Minimum Subtotal (`Threshold: ₹500`)
| Boundary | Subtotal (₹) | Expected Coupon Outcome |
| :--- | :---: | :--- |
| `min - 1` | `499` | Rejected: *"Invalid or ineligible coupon"* |
| `min` | `500` | Accepted: `10%` discount = `₹50` |
| `min + 1` | `501` | Accepted: `10%` discount = `₹50` (rounded) |

### C. Cash on Delivery (COD) Order Cap (`Max: ₹10,000`)
| Boundary | Order Total (₹) | Expected Checkout Outcome |
| :--- | :---: | :--- |
| `max - 1` | `9,999` | COD allowed; order confirmed |
| `max` | `10,000` | COD allowed; order confirmed |
| `max + 1` | `10,001` | Blocked: *"COD unavailable for orders above ₹10000"* |

---

## 2. Equivalence Partitioning (EP)

| Input Field | Valid Partition | Invalid Partitions |
| :--- | :--- | :--- |
| **Card Suffix** | Exactly 4 numeric digits (`4242`) | `< 4` digits (`42`), `> 4` digits (`42421`), alphabetic (`abcd`), empty |
| **UPI ID** | `<handle>@<psp>` (`himanshu@upi`) | Missing `@` (`himanshuupi`), empty string |
| **Coupon Code** | Active codes (`SAVE10`, `FLAT200`) meeting min spend | Expired/unknown (`EXPIRED50`), valid code below min spend, whitespace |

---

## 3. Decision Table Testing — Checkout Pricing & Payment Eligibility

| Condition / Rule | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Cart Non-Empty? | N | Y | Y | Y | Y |
| Subtotal >= ₹1,500? | - | N | Y | Y | Y |
| Coupon = `FLAT200`? | - | Y | Y | N | N |
| Payment = `COD`? | - | N | N | Y | Y |
| Final Total <= ₹10,000? | - | - | - | Y | N |
| **Expected Result** | Block: Empty Cart | Coupon Rejected, Full Price | ₹200 Discount + 18% GST | COD Order Confirmed | Block: COD Cap Exceeded |

---

## 4. State Transition Testing — Order Lifecycle

```mermaid
stateDiagram-v2
    [*] --> CREATED : POST /api/orders
    CREATED --> CONFIRMED : Payment Authorized
    CREATED --> CANCELLED : User Cancels / Timeout
    CONFIRMED --> SHIPPED : CRM Carrier Pickup
    CONFIRMED --> CANCELLED : Pre-Dispatch Cancel -> Refund
    SHIPPED --> DELIVERED : POD Recorded
    DELIVERED --> REFUNDED : Return Approved (<=14 days)
```

| Current State | Event | Valid? | Next State |
| :--- | :--- | :---: | :--- |
| `CREATED` | Payment Confirmed | Yes | `CONFIRMED` |
| `CONFIRMED` | Cancel Before Ship | Yes | `CANCELLED` |
| `DELIVERED` | Direct Transition to `CREATED` | **No (Negative)** | Rejected (`400 INVALID_STATUS`) |

---

## 5. Exploratory Testing Charter (Session-Based)

- **Charter ID:** `EXP-CHK-01` (Time-box: 45 mins)
- **Target Area:** Rapid double-click on *Place Order* & coupon removal after payment method switch.
- **Heuristics Applied:** Interruptions, Rapid State Changes, Currency/Tax Rounding.
- **Sample Finding Logged:** Switching from `CARD` to `COD` after applying `FLAT200` occasionally leaves stale card validation error visible until DOM refresh (`BUG-SHOP-004`).
