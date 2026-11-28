import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ContactPage } from '../pages/contact.page';
import { ReservationPage } from '../pages/reservation.page';
import { AdminPage } from '../pages/admin.page';

type Pages = {
  homePage: HomePage;
  contactPage: ContactPage;
  reservationPage: ReservationPage;
  adminPage: AdminPage;
};

/** Custom `test` that hands every spec ready-made page objects. */
export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),
  reservationPage: async ({ page }, use) => use(new ReservationPage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page)),
});

export { expect } from '@playwright/test';
