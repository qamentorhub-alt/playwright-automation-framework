// Playwright fixtures (Curriculum Session 12).
// Injects ready to use page objects into every test so no spec file has to
// construct them manually. Import { test, expect } from this file instead of
// '@playwright/test' directly in any UI spec that needs a page object.
const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

module.exports = { test, expect: base.expect };
