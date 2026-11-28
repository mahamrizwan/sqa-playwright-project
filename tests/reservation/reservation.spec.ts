import { test, expect } from '../../fixtures';
import { validGuest, pricing, stay, bookingUrl, messages } from '../../test-data/reservation.data';

test.describe('Room reservation page', () => {
  test('TC_08_Reservation_OpenFromRoomList: "Book now" opens the room booking page', async ({ page, homePage, reservationPage }) => {
    await homePage.goto();
    await homePage.bookNowLinks.first().click();
    await expect(page).toHaveURL(bookingUrl);
    await expect(reservationPage.priceSummary).toBeVisible();
  });

  test('TC_09_Reservation_PriceSummary: two nights are priced as nights x rate + fees', async ({ page, reservationPage }) => {
    await reservationPage.goto(stay.roomId, stay.checkin, stay.checkout);
    const total = stay.nights * pricing.room + pricing.cleaning + pricing.service;
    await expect(page.getByText(`£${pricing.room} x ${stay.nights} nights`)).toBeVisible();
    await expect(page.getByText(`£${total}`, { exact: true })).toBeVisible();
  });

  test('TC_10_Reservation_GuestFormOpens: "Reserve Now" reveals the four guest fields', async ({ reservationPage }) => {
    await reservationPage.goto(stay.roomId, stay.checkin, stay.checkout);
    await reservationPage.openGuestForm();
    for (const field of [reservationPage.firstname, reservationPage.lastname, reservationPage.email, reservationPage.phone]) {
      await expect(field).toBeVisible();
    }
    await expect(reservationPage.cancelButton).toBeVisible();
  });

test('TC_18_Reservation_EmptyGuestForm: empty guest form is rejected with field errors', async ({ reservationPage }) => {
  await reservationPage.goto(stay.roomId, stay.checkin, stay.checkout);
  await reservationPage.openGuestForm();
  await reservationPage.submitGuest();
  for (const msg of Object.values(messages)) {
    await expect(reservationPage.errors).toContainText(msg);
  }
});

  test('TC_19_Reservation_BlankFirstname: missing first name is rejected', async ({ reservationPage }) => {
  await reservationPage.goto(stay.roomId, stay.checkin, stay.checkout);
  await reservationPage.openGuestForm();
  await reservationPage.fillGuest({ ...validGuest, firstname: '' });
  await reservationPage.submitGuest();
  await expect(reservationPage.errors).toContainText(messages.firstnameBlank);
  await expect(reservationPage.errors).toContainText(messages.firstnameSize);
});
});