import { test } from '../../fixtures';
import { validContact, limits, phoneOf, subjectOf, messageOf } from '../../test-data/contact.data';

/**
 * Boundary Value Analysis on the contact form length rules.
 * Each test checks the value just outside the boundary (rejected)
 * and the value exactly on the boundary (accepted).
 */
test.describe('Contact form – boundary value analysis', () => {
  test.beforeEach(async ({ contactPage }) => contactPage.goto());

  test('TC_21_BVA_Phone_Min: phone of 10 digits rejected, 11 digits accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, phone: phoneOf(limits.phone.min - 1) });
    await contactPage.expectError(/Phone must be between 11 and 21 characters/);
    await contactPage.fill({ phone: phoneOf(limits.phone.min) });
    await contactPage.submitButton.click();
    await contactPage.expectNoError();
  });

  test('TC_22_BVA_Phone_Max: phone of 22 digits rejected, 21 digits accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, phone: phoneOf(limits.phone.max + 1) });
    await contactPage.expectError(/Phone must be between 11 and 21 characters/);
    await contactPage.fill({ phone: phoneOf(limits.phone.max) });
    await contactPage.submitButton.click();
    await contactPage.expectNoError();
  });

  test('TC_23_BVA_Subject_Min: subject of 4 chars rejected, 5 chars accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, subject: subjectOf(limits.subject.min - 1) });
    await contactPage.expectError(/Subject must be between 5 and 100 characters/);
    await contactPage.fill({ subject: subjectOf(limits.subject.min) });
    await contactPage.submitButton.click();
    await contactPage.expectNoError();
  });

  test('TC_24_BVA_Subject_Max: subject of 101 chars rejected, 100 chars accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, subject: subjectOf(limits.subject.max + 1) });
    await contactPage.expectError(/Subject must be between 5 and 100 characters/);
    await contactPage.fill({ subject: subjectOf(limits.subject.max) });
    await contactPage.submitButton.click();
    await contactPage.expectNoError();
  });

  test('TC_25_BVA_Message_Min: message of 19 chars rejected, 20 chars accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, message: messageOf(limits.message.min - 1) });
    await contactPage.expectError(/Message must be between 20 and 2000 characters/);
    await contactPage.fill({ message: messageOf(limits.message.min) });
    await contactPage.submitButton.click();
    await contactPage.expectNoError();
  });
});
