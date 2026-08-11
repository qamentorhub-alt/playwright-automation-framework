// Demonstrates the resilientLocator fallback chain from utils/resilientLocator.js
// (Curriculum Session 14) against a real page, in the "ui-authenticated" project.
const { test, expect } = require('../../../fixtures/pom.fixture');
const { resilientLocator } = require('../../../utils/resilientLocator');

test.describe('Self healing locator', () => {
  test('finds the page title even if only the text fallback matches', async ({ page }) => {
    await page.goto('/inventory.html');

    // Deliberately try a testId and a role that do not exist first, to prove
    // the chain falls through all the way to text and logs which one matched.
    const pageTitle = await resilientLocator(page, {
      testId: 'this-testid-does-not-exist',
      role: 'heading',
      name: 'Products',
      text: 'Products',
    });

    await expect(pageTitle).toHaveText('Products');
  });
});
