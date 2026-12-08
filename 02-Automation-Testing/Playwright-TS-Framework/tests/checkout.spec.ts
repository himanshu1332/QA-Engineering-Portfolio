import { test, expect } from '../fixtures/testFixtures';
import { PaymentMethod } from '../pages/CheckoutPage';
import { loadJsonData } from '../utils/dataLoader';
import { logStep } from '../utils/logger';

interface PaymentCase {
  label: string;
  method: PaymentMethod;
  ref: string;
  coupon: string;
}

const { validPayments } = loadJsonData<{ validPayments: PaymentCase[] }>('data/payments.json');

test.describe('Data-Driven Multi-Payment Checkout Suite', () => {
  for (const tc of validPayments) {
    test(`should complete checkout via ${tc.label}`, async ({ shopPage, cartPage, checkoutPage }) => {
      logStep(`Starting checkout flow for ${tc.label}`);
      await shopPage.addHeadphones();

      if (tc.coupon) {
        await cartPage.applyCoupon(tc.coupon);
        await expect(cartPage.discount).toHaveText('200');
        await expect(cartPage.tax).toHaveText('324');
        await expect(cartPage.total).toHaveText('2124');
      }

      await checkoutPage.submitOrder(tc.method, tc.ref);
      await expect(checkoutPage.orderConfirmation).toBeVisible();
      await expect(checkoutPage.orderConfirmation).toContainText(`via ${tc.method}`);
    });
  }
});
