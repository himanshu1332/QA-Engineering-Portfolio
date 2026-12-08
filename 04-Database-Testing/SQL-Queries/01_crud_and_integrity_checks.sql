-- 1. CRUD Validation: Read & Verify Order Subtotal Matches Sum of Line Items
SELECT o.order_id,
       o.subtotal AS order_subtotal,
       SUM(oi.quantity * oi.unit_price) AS computed_line_sum
FROM orders o
JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY o.order_id, o.subtotal
HAVING ROUND(o.subtotal, 2) <> ROUND(SUM(oi.quantity * oi.unit_price), 2);

-- 2. Financial Integrity: Verify Paid Amount Matches Order Total
SELECT o.order_id, o.total_amount, p.paid_amount, p.payment_status
FROM orders o
LEFT JOIN payments p ON o.order_id = p.order_id
WHERE p.payment_id IS NULL
   OR ROUND(o.total_amount, 2) <> ROUND(p.paid_amount, 2);

-- 3. CRM Integration Check: Every Confirmed/Shipped/Delivered Order Must Have a CRM Ticket
SELECT o.order_id, o.order_status, c.ticket_id, c.fulfilment_stage
FROM orders o
LEFT JOIN crm_fulfilment_tickets c ON o.order_id = c.order_id
WHERE o.order_status IN ('CONFIRMED', 'SHIPPED', 'DELIVERED')
  AND c.ticket_id IS NULL;

-- 4. Tax Integrity Check: Verify 18% GST on Post-Discount Taxable Amount
SELECT order_id, subtotal, discount, tax,
       ROUND((subtotal - discount) * 0.18, 2) AS expected_tax
FROM orders
WHERE ROUND(tax, 2) <> ROUND((subtotal - discount) * 0.18, 2);
