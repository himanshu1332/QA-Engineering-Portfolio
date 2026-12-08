package com.qa.api.models;

import java.util.List;

public class OrderRequest {
    public String customerEmail;
    public List<OrderItem> items;
    public double discount;
    public String paymentMethod;

    public OrderRequest() {}

    public OrderRequest(String customerEmail, List<OrderItem> items, double discount, String paymentMethod) {
        this.customerEmail = customerEmail;
        this.items = items;
        this.discount = discount;
        this.paymentMethod = paymentMethod;
    }

    public static class OrderItem {
        public String sku;
        public String name;
        public double unitPrice;
        public int qty;

        public OrderItem() {}

        public OrderItem(String sku, String name, double unitPrice, int qty) {
            this.sku = sku;
            this.name = name;
            this.unitPrice = unitPrice;
            this.qty = qty;
        }
    }
}
