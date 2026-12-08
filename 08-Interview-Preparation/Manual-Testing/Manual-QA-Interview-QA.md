# Manual Testing & Quality Engineering — Interview Q&A

### 1. How do you distinguish Severity vs. Priority? Give a real example.
- **Severity** = technical/business impact of the defect on the system. **Priority** = urgency of fixing it for the release.
- *High Severity / Low Priority:* Legacy admin CSV export crashes on non-ASCII SKU characters when internal SKUs are strictly ASCII.
- *Low Severity / High Priority:* Company brand logo misaligned or typo on the main Checkout Confirmation header before a flagship launch.

### 2. Smoke vs. Sanity vs. Regression Testing?
- **Smoke Testing:** Broad, shallow check on every fresh build (e.g., Login, Add to Cart, `/api/health`) to decide whether the build is testable.
- **Sanity Testing:** Narrow, deep verification of a specific bug fix or minor change before accepting the patch.
- **Regression Testing:** Automated + risk-based suite ensuring existing workflows (payments, coupons, CRM sync) did not break across releases.

### 3. When do you apply BVA, Equivalence Partitioning, and Decision Tables?
- **BVA / EP:** Single-field ranges and partitions (e.g., cart qty `1–99`, COD cap `<= ₹10,000`, `SAVE10` min spend `₹500`).
- **Decision Tables:** Multi-condition business rules interacting together (e.g., Coupon eligibility + Payment method + Order cap -> Checkout outcome).

### 4. Walk through a Production Defect RCA you handled.
- **Situation:** Production duplicate orders during mobile checkout retries.
- **Investigation:** Reproduced via network throttling + double-click; checked API logs and observed missing `Idempotency-Key` enforcement.
- **Fix & Prevention:** Paired with devs on button lock + idempotency key validation, then added an automated API replay test so it could never regress.
