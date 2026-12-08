# SQL & Database Testing — Interview Q&A

### 1. How do you validate backend data integrity after an API or UI order?
- Query `orders`, `order_items`, `payments`, and `crm_fulfilment_tickets` using `JOIN`s to confirm:
  1. `orders.subtotal == SUM(order_items.quantity * unit_price)`
  2. `orders.total_amount == payments.paid_amount`
  3. Every confirmed order has a matching row in `crm_fulfilment_tickets`.
  4. Deleting/canceling a test order leaves **zero orphan rows**.

### 2. Write a SQL query to find customers with zero orders.
```sql
SELECT c.customer_id, c.full_name, c.email
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```

### 3. Difference between `INNER JOIN`, `LEFT JOIN`, and a Correlated Subquery?
- `INNER JOIN` returns only matching rows across tables (e.g., auditing complete order-payment-CRM chains).
- `LEFT JOIN` preserves all left-table rows and reveals missing right-table records (`WHERE right.id IS NULL` — ideal for orphan/missing-ticket detection).
- A **correlated subquery** evaluates per outer row (e.g., computing each customer's lifetime spend or comparing an order against `AVG(total_amount)`).
