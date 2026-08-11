// Runs in the "ui-authenticated" project: storageState from scripts/global-setup.js
// means this test starts already logged in, no login step wasted here.
const { test, expect } = require('../../../fixtures/pom.fixture');

test.describe('Checkout', () => {
  test('adding an item and completing checkout shows the confirmation', async ({
    page,
    inventoryPage,
    checkoutPage,
  }) => {
    await page.goto('/inventory.html');

    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();
    await checkoutPage.startCheckout();

    await checkoutPage.fillShippingInfo({
      firstName: 'Abhijeet',
      lastName: 'Jagtap',
      postalCode: '411001',
    });

    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
