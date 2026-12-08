# Master Test Plan & Strategy — ShopSphere E-Commerce Platform (Simulated)

**Document ID:** `MTP-SHOP-2026-01`  
**Version:** `1.0`  
**Author:** Himanshu Chaudhary (SDET | QA Automation Engineer)  
**Methodology:** Agile Scrum (2-week sprints, continuous integration & release validation)

---

## 1. Purpose & Application Overview
This Master Test Plan defines the testing strategy, scope, test levels, quality gates, and deliverables for **ShopSphere** (simulated multi-payment e-commerce checkout and order fulfilment platform).

## 2. Scope

### In-Scope Modules
- **Authentication:** Customer sign-in, invalid credential handling, session state.
- **Shopping Cart:** Add/remove products, quantity limits (`1–99`), subtotal calculation.
- **Promotions & Tax Engine:** Coupon validation (`SAVE10`, `FLAT200`), eligibility thresholds, 18% GST calculation.
- **Multi-Mode Payment Gateway:** Credit/Debit Card, UPI, Digital Wallet, and Cash on Delivery (COD up to ₹10,000).
- **Order & CRM Integration:** Order creation API -> backend SQL persistence -> CRM fulfilment ticket generation.

### Out-of-Scope
- Third-party bank settlement batch jobs (mocked at gateway sandbox).
- Native iOS/Android mobile binaries (responsive web tested; native mobile automation noted in Learning Roadmap).

## 3. Test Levels & Types Applied

| Test Type | Objective | Trigger / Cadence |
| :--- | :--- | :--- |
| **Smoke Testing** | Verify critical build stability (login, add to cart, order creation endpoint) | Every build deployment |
| **Sanity Testing** | Narrow verification of bug fixes or hotfix patches | Post-defect fix build |
| **Functional Testing** | Validate business rules (coupons, tax, payment validations) | Every sprint story |
| **Integration Testing** | Validate Checkout UI -> Order API -> CRM Fulfilment -> SQL DB | Story completion & pre-release |
| **System Testing** | End-to-end user journeys from catalog browsing to order confirmation | Sprint hardening |
| **Cross-Browser Testing** | Verify layout and JS behavior on Chromium, Firefox, and WebKit/Edge | Pre-release |
| **Regression Testing** | Full automated + targeted manual suite ensuring no regressions | Nightly & pre-production |
| **Exploratory Testing** | Time-boxed charters targeting race conditions, timeouts, and edge UX | End of sprint |
| **UAT (User Acceptance)** | Business stakeholder sign-off against Acceptance Criteria | Pre-production release gate |

## 4. Entry & Exit Criteria

### Entry Criteria
- Requirements / Acceptance Criteria reviewed in Agile Sprint Refinement.
- Feature code merged to QA environment with unit tests green.
- Build passes automated Smoke suite (`100%` pass required).
- Test data and mock payment endpoints provisioned.

### Exit Criteria (Release Sign-Off)
- `100%` of planned Smoke and Critical/High-priority test cases executed.
- `>= 95%` overall pass rate with **0 Open Blocker/Critical (Severity 1)** defects.
- All High-severity defects resolved or formally waived with Product Owner sign-off.
- Requirement Traceability Matrix (RTM) shows `100%` requirement coverage.
- Test Summary Report reviewed during Release Readiness meeting.

## 5. Risk & Mitigation Matrix

| Risk | Likelihood | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| Payment gateway timeout causes duplicate order | Medium | High | Test idempotency handling & double-click prevention during exploratory sessions |
| Tax rounding mismatch across coupon discounts | Medium | High | BVA & Decision Table tests verifying exact GST math before and after discount |
| Regression flakiness delays release | High | Medium | Explicit waits, isolated test data, Playwright trace capture, RetryAnalyzer in CI |
