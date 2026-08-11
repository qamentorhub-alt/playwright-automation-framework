// Data driven testing (Curriculum Session 15): one JSON file, one test
// generated per entry, instead of duplicating the same test body three times.
const { test, expect } = require('../../../fixtures/pom.fixture');
const users = require('../../../test-data/login-users.json');

test.describe('Login is rejected for every invalid case', () => {
  for (const user of users) {
    test(`login fails for ${user.reason}`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      await expect(loginPage.errorMessage).toContainText(user.expectedError);
    });
  }
});
