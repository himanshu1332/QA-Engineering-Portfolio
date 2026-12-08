import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly couponInput: Locator = this.byTestId('coupon-input');
  readonly applyCouponBtn: Locator = this.byTestId('apply-coupon-btn');
  readonly couponMessage: Locator = this.byTestId('coupon-msg');
  readonly subtotal: Locator = this.byTestId('subtotal');
  readonly discount: Locator = this.byTestId('discount');
  readonly tax: Locator = this.byTestId('tax');
  readonly total: Locator = this.byTestId('total');

  async applyCoupon(code: string): Promise<void> {
    await this.couponInput.fill(code);
    await this.applyCouponBtn.click();
  }

  async removeItem(sku: string): Promise<void> {
    await this.byTestId(`remove-${sku}`).click();
  }
}
