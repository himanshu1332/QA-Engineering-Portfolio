-- 1. Multi-Table INNER JOIN: Complete Order + Customer + Payment + CRM Audit View
SELECT o.order_id,
       c.full_name,
       c.tier,
       o.total_amount,
       o.order_status,
       p.payment_method,
       t.ticket_id,
       t.fulfilment_stage
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id
INNER JOIN payments p ON o.order_id = p.order_id
INNER JOIN crm_fulfilment_tickets t ON o.order_id = t.order_id
ORDER BY o.order_id;

-- 2. LEFT JOIN: Identify Customers with Zero Orders (Inactive Account Audit)
SELECT c.customer_id, c.full_name, c.email
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

-- 3. Subquery: Orders Exceeding Average Order Total
SELECT order_id, customer_id, total_amount
FROM orders
WHERE total_amount > (SELECT AVG(total_amount) FROM orders);

-- 4. Correlated Subquery: Customer Spend Summary
SELECT c.customer_id,
       c.full_name,
       (SELECT COALESCE(SUM(o.total_amount), 0)
        FROM orders o
        WHERE o.customer_id = c.customer_id) AS lifetime_spend
FROM customers c;
