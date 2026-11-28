import { expect, type Locator, type Page } from '@playwright/test';

/** Admin panel login: /admin */
export class AdminPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#doLogin');
    this.invalidCredentialsMessage = page.getByText('Invalid credentials');
  }

  async goto() {
    await this.page.goto('/admin');
    await expect(this.username).toBeVisible();
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
