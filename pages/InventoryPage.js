// Page Object Model: the product listing page a user lands on after login.
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = page.getByTestId('inventory-list');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  addToCartByName(productName) {
    const slug = productName.toLowerCase().replace(/\s+/g, '-');
    return this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
