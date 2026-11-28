import { test, expect } from '../../fixtures';
import { invalidLogin } from '../../test-data/admin.data';

test.describe('Admin login – negative scenario', () => {
  test.beforeEach(async ({ adminPage }) => adminPage.goto());

  test('TC_20_Admin_InvalidLogin: wrong credentials show an error and keep the user on the login screen', async ({ adminPage }) => {
  await adminPage.login(invalidLogin.user, invalidLogin.pass);
  await expect(adminPage.invalidCredentialsMessage).toBeVisible();
  await expect(adminPage.username).toBeVisible();
});
});
