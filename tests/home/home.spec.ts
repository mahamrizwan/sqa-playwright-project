import { test, expect } from '../../fixtures';
import { home } from '../../test-data/home.data';

test.describe('Home page – positive scenarios', () => {
  test.beforeEach(async ({ homePage }) => homePage.goto());

  test('TC_01_Home_PageLoads: home page loads with title, heading and main navigation', async ({ page, homePage }) => {
    await expect(page).toHaveTitle(home.title);
    await expect(homePage.welcomeHeading).toBeVisible();
    await expect(homePage.roomsNavLink).toBeVisible();
    await expect(homePage.contactNavLink).toBeVisible();
    await expect(homePage.adminLink).toBeVisible();
  });

  test('TC_02_Nav_RoomsLink: "Rooms" nav link moves to the rooms section', async ({ page, homePage }) => {
    await homePage.roomsNavLink.click();
    await expect(page).toHaveURL(home.roomsUrl);
    await expect(homePage.roomsHeading).toBeInViewport();
  });

  test('TC_03_Nav_ContactLink: "Contact" nav link moves to the contact form', async ({ page, homePage }) => {
    await homePage.contactNavLink.click();
    await expect(page).toHaveURL(home.contactUrl);
    await expect(homePage.contactHeading).toBeInViewport();
  });

  test('TC_04_Rooms_AreListed: at least one room with a "Book now" link is listed', async ({ homePage }) => {
    await expect(homePage.roomsHeading).toBeVisible();
    await expect(homePage.bookNowLinks.first()).toBeVisible();
  });
});
