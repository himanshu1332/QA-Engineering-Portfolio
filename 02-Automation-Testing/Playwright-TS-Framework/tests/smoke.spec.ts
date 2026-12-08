import { test, expect } from '../fixtures/testFixtures';
import { config } from '../utils/config';

test.describe('ShopSphere Smoke Suite @smoke', () => {
  test('should sign in with valid customer credentials', async ({ shopPage }) => {
    await shopPage.signIn(config.demoEmail, config.demoPassword);
    await expect(shopPage.loginStatus).toHaveText(`Signed in as ${config.demoEmail}`);
  });

  test('should add item to cart and compute 18% GST accurately', async ({ shopPage, cartPage }) => {
    await shopPage.addHeadphones();
    await expect(cartPage.subtotal).toHaveText('2000');
    await expect(cartPage.tax).toHaveText('360');
    await expect(cartPage.total).toHaveText('2360');
  });

  test('should remove item from cart and reset totals to zero', async ({ shopPage, cartPage }) => {
    await shopPage.addHeadphones();
    await cartPage.removeItem('SKU-HP-01');
    await expect(cartPage.subtotal).toHaveText('0');
    await expect(cartPage.total).toHaveText('0');
  });
});
