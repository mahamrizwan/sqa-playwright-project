import { expect, type Locator, type Page } from '@playwright/test';

export type GuestData = { firstname: string; lastname: string; email: string; phone: string };

/** Room details + booking page: /reservation/{roomId}?checkin=...&checkout=... */
export class ReservationPage {
  readonly page: Page;
  readonly priceSummary: Locator;
  readonly reserveNowButton: Locator;
  readonly cancelButton: Locator;
  readonly firstname: Locator;
  readonly lastname: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly errors: Locator;

  constructor(page: Page) {
    this.page = page;
    this.priceSummary = page.getByText('Price Summary');
    this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.firstname = page.locator('input[name="firstname"]');
    this.lastname = page.locator('input[name="lastname"]');
    this.email = page.locator('input[name="email"]');
    this.phone = page.locator('input[name="phone"]');
    this.errors = page.locator('.alert-danger');
  }

  async goto(roomId: number, checkin: string, checkout: string) {
    await this.page.goto(`/reservation/${roomId}?checkin=${checkin}&checkout=${checkout}`);
    await expect(this.priceSummary).toBeVisible();
  }

  /** First click on "Reserve Now" only reveals the guest form. */
  async openGuestForm() {
    await this.reserveNowButton.click();
    await expect(this.firstname).toBeVisible();
  }

  async fillGuest(data: Partial<GuestData>) {
    if (data.firstname !== undefined) await this.firstname.fill(data.firstname);
    if (data.lastname !== undefined) await this.lastname.fill(data.lastname);
    if (data.email !== undefined) await this.email.fill(data.email);
    if (data.phone !== undefined) await this.phone.fill(data.phone);
  }

  async submitGuest() {
    await this.reserveNowButton.click();
  }
}
