import { test, expect } from '../../fixtures';
import { validContact, messages } from '../../test-data/contact.data';

test.describe('Contact form – negative scenarios', () => {
  test.beforeEach(async ({ contactPage }) => contactPage.goto());

  test('TC_11_Contact_EmptyForm: submitting an empty form shows all required-field errors', async ({ contactPage }) => {
    await contactPage.submitButton.click();
    for (const msg of Object.values(messages.blank)) {
      await expect(contactPage.errors).toContainText(msg);
    }
    await expect(contactPage.confirmation).toHaveCount(0);
  });

  test('TC_12_Contact_BlankName: missing name is rejected', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, name: '' });
    await contactPage.expectError(messages.blank.name);
  });

  test('TC_13_Contact_BlankEmail: missing email is rejected', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, email: '' });
    await contactPage.expectError(messages.blank.email);
  });

  test('TC_14_Contact_InvalidEmailFormat: email without "@" is not accepted', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, email: 'notanemail' });
    await contactPage.expectError(messages.invalidEmail);
  });

  test('TC_15_Contact_BlankPhone: missing phone is rejected', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, phone: '' });
    await contactPage.expectError(messages.blank.phone);
    await contactPage.expectError(messages.phone);
});

  test('TC_16_Contact_BlankSubject: missing subject is rejected', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, subject: '' });
    await contactPage.expectError(messages.blank.subject);
    await contactPage.expectError(messages.subject);
  });

  test('TC_17_Contact_BlankMessage: missing message is rejected', async ({ contactPage }) => {
    await contactPage.submit({ ...validContact, message: '' });
    await contactPage.expectError(messages.blank.message);
    await contactPage.expectError(messages.message);
  });
});