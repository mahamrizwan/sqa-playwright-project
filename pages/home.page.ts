import { expect, type Locator, type Page } from '@playwright/test';

/** Home page of Shady Meadows B&B (rooms, booking widget, navigation). */
export class HomePage {
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly roomsHeading: Locator;
  readonly contactHeading: Locator;
  readonly roomsNavLink: Locator;
  readonly contactNavLink: Locator;
  readonly bookNowLinks: Locator;
  readonly adminLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByRole('heading', { name: 'Welcome to Shady Meadows B&B' });
    this.roomsHeading = page.getByRole('heading', { name: 'Our Rooms' });
    this.contactHeading = page.getByRole('heading', { name: 'Send Us a Message' });
    this.roomsNavLink = page.locator('a[href="/#rooms"]').first();
    this.contactNavLink = page.locator('a[href="/#contact"]').first();
    this.bookNowLinks = page.locator('a[href^="/reservation/"]');
    this.adminLink = page.locator('a[href="/admin"]').first();
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.welcomeHeading).toBeVisible();
  }
}
