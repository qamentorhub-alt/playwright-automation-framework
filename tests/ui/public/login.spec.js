// Runs in the "ui-public" project: no storageState, because this is the
// one flow that has to prove the login form itself works.
const { test, expect } = require('../../../fixtures/pom.fixture');
const { credentials } = require('../../../config/env');

test.describe('Login', () => {
  test('a valid user reaches the inventory page', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });

  test('a locked out user sees a clear error, not a silent failure', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(credentials.lockedOutUser.username, credentials.lockedOutUser.password);
    await expect(loginPage.errorMessage).toContainText('locked out');
  });
});
