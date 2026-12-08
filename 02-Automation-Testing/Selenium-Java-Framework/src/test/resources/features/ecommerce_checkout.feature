Feature: E-Commerce Cart, Coupon & Multi-Payment Checkout

  Scenario Outline: Complete checkout with coupon and supported payment methods
    Given the customer is on the ShopSphere storefront
    When the customer adds Wireless Headphones to the cart
    And applies coupon "<coupon>"
    And submits checkout with payment method "<method>" and reference "<reference>"
    Then the order confirmation banner should contain "via <method>"

    Examples:
      | coupon  | method | reference    |
      | SAVE10  | CARD   | 4242         |
      | FLAT200 | UPI    | himanshu@upi |
      |         | COD    |              |
