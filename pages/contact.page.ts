import { expect, type Locator, type Page } from '@playwright/test';

export type ContactData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

/** "Send Us a Message" contact form on the home page. */
export class ContactPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly submitButton: Locator;
  readonly errors: Locator;
  readonly confirmation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Send Us a Message' });
    this.nameInput = page.getByTestId('ContactName');
    this.emailInput = page.getByTestId('ContactEmail');
    this.phoneInput = page.getByTestId('ContactPhone');
    this.subjectInput = page.getByTestId('ContactSubject');
    this.messageInput = page.getByTestId('ContactDescription');
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
    this.errors = page.locator('.alert-danger');
    this.confirmation = page.getByText(/Thanks for getting in touch/);
  }

  async goto() {
  await this.page.goto('/#contact');
  await expect(this.nameInput).toBeVisible();
}

  async fill(data: Partial<ContactData>) {
    if (data.name !== undefined) await this.nameInput.fill(data.name);
    if (data.email !== undefined) await this.emailInput.fill(data.email);
    if (data.phone !== undefined) await this.phoneInput.fill(data.phone);
    if (data.subject !== undefined) await this.subjectInput.fill(data.subject);
    if (data.message !== undefined) await this.messageInput.fill(data.message);
  }

  async submit(data: Partial<ContactData>) {
    await this.fill(data);
    await this.submitButton.click();
  }

  async expectError(text: string | RegExp) {
    await expect(this.errors).toContainText(text);
    await expect(this.confirmation).toHaveCount(0);
  }

  async expectNoError() {
    await expect(this.confirmation).toBeVisible();
    await expect(this.errors).toHaveCount(0);
  }
}
