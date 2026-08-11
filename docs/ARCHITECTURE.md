# Architecture

This framework is built as eight independent layers. Each layer has exactly
one job, so a change in one place never quietly breaks three others. This is
the same architecture covered in the [Playwright Automation, Zero to
Production curriculum](https://topmate.io/abhijeet_jagtap11/).

| # | Layer | Folder(s) | Job |
|---|-------|-----------|-----|
| 1 | Config & Env | `config/` | Every environment (dev/staging/prod) reads its own settings. Switch with `TEST_ENV=staging`. |
| 2 | Auth | `auth/`, `scripts/global-setup.js` | Log in once, save `storageState`, reuse across the whole suite. |
| 3 | Page Objects + Fixtures | `pages/`, `fixtures/` | UI locators and actions live in page objects; fixtures inject them into every test. |
| 4 | BDD | `features/`, `step-definitions/`, `support/` | Business flows readable by a non technical stakeholder, wired to real Playwright actions. |
| 5 | API + DB | `services/`, `Queries/`, `db/` | Services call the API layer; Queries verify the data actually landed, not just that a status code came back. |
| 6 | Schema Validation | `schemas/` | Every API response is checked against a contract, not only a status code. |
| 7 | AI Agent Layer | `ai-agent/` | AI assisted suggestions, deliberately isolated from the core framework, always reviewed by a human. |
| 8 | Reporting + CI/CD | `reports/`, `.github/workflows/`, `azure-pipelines.yml` | Allure/HTML reports plus automated runs on every PR and nightly. |

## Folder map

```
playwright-automation-framework/
  ai-agent/            AI assisted helpers, isolated from the core framework
  auth/                Saved storageState (git ignored, regenerated on every run)
  config/              Environment specific settings
  db/                  Local sql.js database + seed script (stands in for a real DB)
  docs/                This file
  features/            Cucumber .feature files
  fixtures/            Custom test.extend() fixtures (page object injection)
  pages/               Page Object Model classes
  Queries/             Direct DB verification queries
  schemas/             JSON schemas for API contract checks
  scripts/             global-setup.js (auth layer)
  services/            API layer functions, reused by tests and by UI setup
  step-definitions/    Gherkin step implementations
  support/             Cucumber World + hooks
  test-data/           Seed data, JSON inputs for data driven tests
  tests/
    ui/public/         Unauthenticated UI flows (login itself)
    ui/authenticated/  UI flows that assume a logged in session
    api/               Pure API tests
    db/                DB assertion tests
  utils/               Shared helpers (resilient locator strategy)
```

## Why the demo targets are what they are

This repo is public, so it cannot point at a real company's staging
environment. The working examples target:

- **UI:** [SauceDemo](https://www.saucedemo.com), a stable, purpose built demo
  store with no rate limits or CAPTCHA.
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free
  mock REST API, no key required.
- **Database:** a local [sql.js](https://sql.js.org) (SQLite compiled to
  WebAssembly) instance seeded in `db/database.js`. `services/orderService.js`
  simulates what a real "create order" API call would do to a real database,
  so `tests/db/order-db-assertions.spec.js` demonstrates the DB assertion
  pattern with zero external services, credentials, or native build tools.

Swap `config/env.js`, `services/`, and `Queries/` for your own application's
URLs, API client, and database driver, the rest of the architecture (auth
reuse, POM, fixtures, BDD, schema checks, AI layer, CI/CD) carries over as is.
