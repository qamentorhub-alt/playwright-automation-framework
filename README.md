# Playwright Automation: Zero to Production

[![Playwright Tests](https://github.com/qamentorhub-alt/playwright-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/qamentorhub-alt/playwright-automation-framework/actions/workflows/playwright.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Playwright](https://img.shields.io/badge/Playwright-1.56-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)

A complete, working Playwright automation framework built layer by layer:
config/env, auth reuse, Page Object Model + fixtures, Cucumber BDD, an API +
database layer, JSON schema contract checks, an isolated AI agent layer, and
CI/CD with reporting.

This repo is the companion code for the **Playwright Automation, Zero to
Production** course. Every folder here maps directly to a session in the
curriculum, so you can read the code, then go deeper on the reasoning behind
it.

**Full build along course (all 27 sessions, step by step):**
[topmate.io/abhijeet_jagtap11](https://topmate.io/abhijeet_jagtap11/)

---

## Why this repo exists

Most Playwright tutorials show you one script. Real projects need a
*framework*: something a team of testers can extend for years without it
collapsing under its own weight. This repo is a small, honest example of
that framework, built against public demo targets so anyone can clone it and
run it today, with zero paid services and zero credentials.

It is deliberately not a toy. It has real auth reuse, a real fallback locator
strategy, real database assertions, real schema validation, and a real CI
pipeline with two shards running in parallel.

## Architecture

Eight layers, one job each. Full breakdown in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

| Layer | Where |
|---|---|
| Config & Env | `config/` |
| Auth (login once, reuse everywhere) | `auth/`, `scripts/global-setup.js` |
| Page Objects + Fixtures | `pages/`, `fixtures/` |
| BDD (Cucumber) | `features/`, `step-definitions/`, `support/` |
| API + Database | `services/`, `Queries/`, `db/` |
| Schema Validation | `schemas/` |
| AI Agent Layer (isolated, human reviewed) | `ai-agent/` |
| Reporting + CI/CD | `reports/`, `.github/workflows/`, `azure-pipelines.yml` |

## Tech stack

- [Playwright Test](https://playwright.dev) — UI, API, cross browser test runner
- [Cucumber.js](https://github.com/cucumber/cucumber-js) — BDD, Gherkin feature files
- [sql.js](https://sql.js.org) — SQLite compiled to WebAssembly, the DB layer with zero native build step
- [Ajv](https://ajv.js.org) — JSON schema validation for API contracts
- [Allure](https://allurereport.org) — rich HTML test reporting
- GitHub Actions + Azure Pipelines — CI/CD, sharded across parallel jobs

## Getting started

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/playwright-automation-framework.git
cd playwright-automation-framework
npm install
npx playwright install --with-deps chromium

# Run everything
npm test

# Run one layer at a time
npm run test:ui
npm run test:api
npm run test:db

# Run the BDD suite
npm run bdd

# See it drive a real browser
npm run test:headed
```

No `.env` file is required to get started. Copy `.env.example` to `.env`
only if you want to point the suite at a different environment or enable the
optional AI agent layer.

## Available scripts

| Script | What it does |
|---|---|
| `npm test` | Runs the full Playwright suite (UI + API + DB) |
| `npm run test:ui` | UI tests only |
| `npm run test:api` | API tests only |
| `npm run test:db` | Database assertion tests only |
| `npm run test:headed` | Runs UI tests with a visible browser |
| `npm run test:debug` | Opens the Playwright Inspector |
| `npm run test:shard1` / `test:shard2` | Runs one half of the suite, mirrors CI sharding |
| `npm run bdd` | Runs the full Cucumber BDD suite |
| `npm run bdd:smoke` | Runs only `@smoke` tagged scenarios |
| `npm run db:seed` | Seeds the local demo database and prints the rows |
| `npm run report:html` | Opens the last Playwright HTML report |
| `npm run report:allure:generate` / `report:allure:open` | Builds and opens the Allure report |
| `npm run codegen` | Opens Playwright's codegen recorder against the demo site |

## What each layer actually demonstrates

- **Auth reuse** (`scripts/global-setup.js`): logs in once before the run,
  saves `storageState`, so `ui-authenticated` tests never repeat a login
  step. Fails gracefully if the target is unreachable, so an unrelated
  outage never takes down the DB or API suites.
- **Self healing locators** (`utils/resilientLocator.js`): a fallback chain
  (`data-testid` → role/name → text) with a retry budget, logging which
  strategy actually matched.
- **Data driven testing** (`tests/ui/public/data-driven-login.spec.js`,
  `test-data/login-users.json`): one JSON file generates every negative
  login test case.
- **BDD** (`features/checkout.feature`): a checkout flow written in plain
  English, wired to the same page objects the Playwright specs use.
- **API + DB layer** (`services/orderService.js`, `Queries/orderQueries.js`):
  proves a "201 Created" response actually landed the right values in the
  database, not just that the endpoint responded.
- **Schema validation** (`schemas/user.schema.json`,
  `tests/api/schema-validation.spec.js`): catches a backend contract break
  automatically.
- **AI agent layer** (`ai-agent/locatorSuggestion.js`): suggests an alternate
  locator when one breaks. Isolated from the core framework, logged for
  human review, never auto-applied. Works offline by default; set
  `OPENAI_API_KEY` to enable live suggestions.

## CI/CD

- **GitHub Actions** (`.github/workflows/playwright.yml`): runs on every push
  and pull request to `main`, nightly, and on demand. Splits the suite across
  2 parallel shards and runs the `@smoke` BDD suite as a separate job.
- **Azure Pipelines** (`azure-pipelines.yml`): an alternate pipeline covering
  the same sharded run, for teams standardized on Azure DevOps.

## Project structure

```
config/            Environment specific settings
auth/               Saved storageState (git ignored, regenerated every run)
pages/              Page Object Model classes
fixtures/           Custom fixtures that inject page objects into tests
features/           Cucumber .feature files
step-definitions/   Gherkin step implementations
support/            Cucumber World + hooks
services/           API layer functions
Queries/            Direct DB verification queries
db/                 Local sql.js database + seed script
schemas/            JSON schemas for API contract checks
ai-agent/           Isolated AI assisted helpers
test-data/          Seed data for data driven tests
tests/
  ui/public/        Unauthenticated UI flows (the login form itself)
  ui/authenticated/ UI flows that assume a logged in session
  api/              Pure API tests
  db/               Database assertion tests
utils/              Shared helpers (resilient locator strategy)
docs/               Architecture notes
```

## Want to build this yourself, session by session?

This repo is the *result*. The **Playwright Automation, Zero to Production**
course is the full 27 session build along: every layer above, explained and
built from an empty folder, with practice tasks after each session.

**[topmate.io/abhijeet_jagtap11](https://topmate.io/abhijeet_jagtap11/)**

## License

MIT, see [LICENSE](LICENSE). Use it, fork it, adapt it for your own project.

---

**By Abhijeet Jagtap**
LinkedIn: [linkedin.com/in/abhijeet-jagtap24](https://www.linkedin.com/in/abhijeet-jagtap24)
Instagram: [@qamentorhub_abhijeet](https://instagram.com/qamentorhub_abhijeet)
Topmate: [topmate.io/abhijeet_jagtap11](https://topmate.io/abhijeet_jagtap11/)
