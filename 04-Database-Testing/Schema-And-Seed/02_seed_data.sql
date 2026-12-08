INSERT INTO customers (customer_id, full_name, email, tier) VALUES
('CUST-01', 'Aarav Mehta', 'aarav.mehta@example.com', 'PRIME'),
('CUST-02', 'Priya Nair', 'priya.nair@example.com', 'STANDARD'),
('CUST-03', 'Rohan Verma', 'rohan.verma@example.com', 'STANDARD');

INSERT INTO orders (order_id, customer_id, subtotal, discount, tax, total_amount, order_status) VALUES
('ORD-1001', 'CUST-01', 2000.00, 200.00, 324.00, 2124.00, 'CONFIRMED'),
('ORD-1002', 'CUST-02', 3500.00, 0.00, 630.00, 4130.00, 'SHIPPED'),
('ORD-1003', 'CUST-01', 5500.00, 200.00, 954.00, 6254.00, 'DELIVERED');

INSERT INTO order_items (item_id, order_id, sku, quantity, unit_price) VALUES
(1, 'ORD-1001', 'SKU-HP-01', 1, 2000.00),
(2, 'ORD-1002', 'SKU-KB-01', 1, 3500.00),
(3, 'ORD-1003', 'SKU-HP-01', 1, 2000.00),
(4, 'ORD-1003', 'SKU-KB-01', 1, 3500.00);

INSERT INTO payments (payment_id, order_id, payment_method, paid_amount, payment_status) VALUES
('PAY-5001', 'ORD-1001', 'UPI', 2124.00, 'CAPTURED'),
('PAY-5002', 'ORD-1002', 'CARD', 4130.00, 'CAPTURED'),
('PAY-5003', 'ORD-1003', 'WALLET', 6254.00, 'CAPTURED');

INSERT INTO crm_fulfilment_tickets (ticket_id, order_id, fulfilment_stage, carrier) VALUES
('CRM-9001', 'ORD-1001', 'PROCESSING', 'Pending-Assignment'),
('CRM-9002', 'ORD-1002', 'DISPATCHED', 'BlueDart-Sim'),
('CRM-9003', 'ORD-1003', 'COMPLETED', 'Delhivery-Sim');
