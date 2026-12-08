import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShopPage extends BasePage {
  readonly emailInput: Locator = this.byTestId('login-email');
  readonly passwordInput: Locator = this.byTestId('login-password');
  readonly signInButton: Locator = this.byTestId('login-submit');
  readonly loginStatus: Locator = this.byTestId('login-status');

  async signIn(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async addHeadphones(): Promise<void> {
    await this.byTestId('add-headphones').click();
  }

  async addKeyboard(): Promise<void> {
    await this.byTestId('add-keyboard').click();
  }
}
