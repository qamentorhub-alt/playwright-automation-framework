const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { credentials } = require('../config/env');

Given('the standard user is logged in', async function () {
  await this.page.goto(this.baseURL);
  const loginPage = new LoginPage(this.page);
  await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
});

When('they add {string} to the cart', async function (productName) {
  this.inventoryPage = new InventoryPage(this.page);
  await this.inventoryPage.addToCartByName(productName);
});

When(
  'they proceed through checkout as {string} {string} {string}',
  async function (firstName, lastName, postalCode) {
    this.checkoutPage = new CheckoutPage(this.page);
    await this.inventoryPage.goToCart();
    await this.checkoutPage.startCheckout();
    await this.checkoutPage.fillShippingInfo({ firstName, lastName, postalCode });
    await this.checkoutPage.finishOrder();
  }
);

Then('the order confirmation should be shown', async function () {
  await expect(this.checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
