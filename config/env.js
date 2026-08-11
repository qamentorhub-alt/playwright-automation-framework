// Config & Env layer.
// Every environment reads from its own settings here instead of hardcoded
// values scattered across tests. Switch environments with one variable:
//   TEST_ENV=staging npx playwright test
require('dotenv').config();

const ENVIRONMENTS = {
  dev: {
    baseURL: process.env.DEV_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.DEV_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  },
  staging: {
    baseURL: process.env.STAGING_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.STAGING_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  },
  prod: {
    baseURL: process.env.PROD_BASE_URL || 'https://www.saucedemo.com',
    apiBaseURL: process.env.PROD_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  },
};

const activeEnv = process.env.TEST_ENV || 'dev';
const config = ENVIRONMENTS[activeEnv];

if (!config) {
  throw new Error(
    `Unknown TEST_ENV "${activeEnv}". Valid options: ${Object.keys(ENVIRONMENTS).join(', ')}`
  );
}

module.exports = {
  env: activeEnv,
  baseURL: config.baseURL,
  apiBaseURL: config.apiBaseURL,
  credentials: {
    standardUser: {
      username: process.env.SAUCE_STANDARD_USER || 'standard_user',
      password: process.env.SAUCE_PASSWORD || 'secret_sauce',
    },
    lockedOutUser: {
      username: process.env.SAUCE_LOCKED_USER || 'locked_out_user',
      password: process.env.SAUCE_PASSWORD || 'secret_sauce',
    },
  },
  ai: {
    enabled: Boolean(process.env.OPENAI_API_KEY),
    apiKey: process.env.OPENAI_API_KEY || null,
  },
};
