import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export type PaymentMethod = 'CARD' | 'UPI' | 'WALLET' | 'COD';

export class CheckoutPage extends BasePage {
  readonly paymentMethodSelect: Locator = this.byTestId('payment-method');
  readonly paymentRefInput: Locator = this.byTestId('payment-ref');
  readonly placeOrderBtn: Locator = this.byTestId('place-order-btn');
  readonly checkoutError: Locator = this.byTestId('checkout-error');
  readonly orderConfirmation: Locator = this.byTestId('order-confirmation');

  async submitOrder(method: PaymentMethod, reference = ''): Promise<void> {
    await this.paymentMethodSelect.selectOption(method);
    if (method !== 'COD') {
      await this.paymentRefInput.fill(reference);
    }
    await this.placeOrderBtn.click();
  }
}
