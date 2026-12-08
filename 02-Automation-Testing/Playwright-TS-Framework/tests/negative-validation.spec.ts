import { test, expect } from '../fixtures/testFixtures';
import { PaymentMethod } from '../pages/CheckoutPage';
import { loadJsonData } from '../utils/dataLoader';

interface NegativePaymentCase {
  label: string;
  method: PaymentMethod;
  ref: string;
  expectedError: string;
}

const { negativePayments } = loadJsonData<{ negativePayments: NegativePaymentCase[] }>('data/payments.json');

test.describe('Checkout & Payment Negative Validation Suite', () => {
  test('should block checkout when cart is empty', async ({ shopPage, checkoutPage }) => {
    await shopPage.open('/');
    await checkoutPage.submitOrder('CARD', '4242');
    await expect(checkoutPage.checkoutError).toHaveText('Cart cannot be empty');
  });

  test('should block COD when order total exceeds ₹10,000 cap', async ({ shopPage, checkoutPage }) => {
    await shopPage.addKeyboard();
    await shopPage.addKeyboard();
    await shopPage.addKeyboard(); // Subtotal 10,500 -> Total 12,390
    await checkoutPage.submitOrder('COD');
    await expect(checkoutPage.checkoutError).toHaveText('COD unavailable for orders above ₹10000');
  });

  for (const tc of negativePayments) {
    test(`should reject ${tc.label}`, async ({ shopPage, checkoutPage }) => {
      await shopPage.addHeadphones();
      await checkoutPage.submitOrder(tc.method, tc.ref);
      await expect(checkoutPage.checkoutError).toHaveText(tc.expectedError);
    });
  }
});
