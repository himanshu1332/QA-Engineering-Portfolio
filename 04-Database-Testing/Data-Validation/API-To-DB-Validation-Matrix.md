# API-to-Database Reconciliation Matrix

| API Operation | Target Tables | Backend Assertions |
| :--- | :--- | :--- |
| `POST /api/orders` | `orders`, `order_items`, `crm_fulfilment_tickets` | 1 order row created, N line-item rows match SKUs/qty, `subtotal == SUM(qty * unit_price)`, CRM ticket created in `QUEUED` |
| `PATCH /api/orders/{id}` (`CONFIRMED`) | `orders`, `crm_fulfilment_tickets` | `orders.order_status = 'CONFIRMED'` and `crm_fulfilment_tickets.fulfilment_stage = 'PROCESSING'` |
| `DELETE /api/orders/{id}` | `orders`, `order_items`, `crm_fulfilment_tickets` | Cascade/cleanup leaves zero orphan rows in `order_items` or `crm_fulfilment_tickets` |
