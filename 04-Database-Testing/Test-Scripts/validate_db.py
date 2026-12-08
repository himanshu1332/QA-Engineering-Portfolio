"""Automated SQL Schema & Data Integrity Validation Runner (SQLite)."""
from pathlib import Path
import sqlite3
import sys


def run_validation() -> int:
    base_dir = Path(__file__).resolve().parent.parent
    schema_sql = (base_dir / "Schema-And-Seed" / "01_schema.sql").read_text(encoding="utf-8")
    seed_sql = (base_dir / "Schema-And-Seed" / "02_seed_data.sql").read_text(encoding="utf-8")

    conn = sqlite3.connect(":memory:")
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.executescript(schema_sql)
    conn.executescript(seed_sql)

    checks = [
        (
            "Line-item sum matches order subtotal",
            """
            SELECT o.order_id
            FROM orders o
            JOIN order_items oi ON o.order_id = oi.order_id
            GROUP BY o.order_id, o.subtotal
            HAVING ROUND(o.subtotal, 2) <> ROUND(SUM(oi.quantity * oi.unit_price), 2)
            """,
            0,
        ),
        (
            "Captured payment matches order total",
            """
            SELECT o.order_id
            FROM orders o
            LEFT JOIN payments p ON o.order_id = p.order_id
            WHERE p.payment_id IS NULL OR ROUND(o.total_amount, 2) <> ROUND(p.paid_amount, 2)
            """,
            0,
        ),
        (
            "Every confirmed/shipped/delivered order has a CRM ticket",
            """
            SELECT o.order_id
            FROM orders o
            LEFT JOIN crm_fulfilment_tickets c ON o.order_id = c.order_id
            WHERE o.order_status IN ('CONFIRMED', 'SHIPPED', 'DELIVERED') AND c.ticket_id IS NULL
            """,
            0,
        ),
        (
            "18% GST equals post-discount taxable amount * 0.18",
            """
            SELECT order_id
            FROM orders
            WHERE ROUND(tax, 2) <> ROUND((subtotal - discount) * 0.18, 2)
            """,
            0,
        ),
        (
            "Inactive customer detection returns CUST-03",
            """
            SELECT c.customer_id
            FROM customers c
            LEFT JOIN orders o ON c.customer_id = o.customer_id
            WHERE o.order_id IS NULL
            """,
            1,
        ),
    ]

    failures = 0
    for name, query, expected_rows in checks:
        rows = conn.execute(query).fetchall()
        passed = len(rows) == expected_rows
        status = "PASS" if passed else "FAIL"
        print(f"[{status}] {name} (rows={len(rows)}, expected={expected_rows})")
        if not passed:
            failures += 1

    conn.close()
    print(f"\nCompleted {len(checks)} SQL integrity checks with {failures} failure(s).")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(run_validation())
