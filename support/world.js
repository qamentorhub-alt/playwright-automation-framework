// BDD layer, shared context (Curriculum Session 16).
// Cucumber steps don't get Playwright Test's fixtures, so the World object
// is what carries one shared browser page across every Given/When/Then in a
// scenario.
const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { baseURL } = require('../config/env');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.baseURL = baseURL;
  }

  async openBrowser() {
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
