import { test, expect } from '../../fixtures';
import { validContact, confirmationFor, specialName } from '../../test-data/contact.data';

test.describe('Contact form – positive scenarios', () => {
  test.beforeEach(async ({ contactPage }) => contactPage.goto());

  test('TC_05_Contact_ValidSubmission: valid message is accepted and confirmed', async ({ contactPage }) => {
    await contactPage.submit(validContact);
    await expect(contactPage.confirmation).toBeVisible();
    await expect(contactPage.errors).toHaveCount(0);
  });

  test('TC_06_Contact_ConfirmationShowsNameAndSubject: confirmation repeats name and subject', async ({ contactPage, page }) => {
    await contactPage.submit(validContact);
    await expect(page.getByText(confirmationFor(validContact.name))).toBeVisible();
    await expect(page.getByText(validContact.subject, { exact: true })).toBeVisible();
  });

  test('TC_07_Contact_SpecialCharactersInName: hyphen and apostrophe in the name are accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, name: specialName });
    await contactPage.expectNoError();
  });
});