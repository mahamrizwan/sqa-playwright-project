# SQA Project – Playwright automation for Shady Meadows B&B

Manual test cases + Playwright (TypeScript) automation for **https://automationintesting.online**
(the Restful-booker-platform demo: room booking, contact form and admin login).

## Tool used
- **Playwright Test** with **TypeScript** (Page Object Model + custom fixtures)
- `exceljs` to generate the test-case sheet and, optionally, to write execution results back into it

## Prerequisites
- Node.js 18 or newer
- Internet access (tests run against the live site)

## Setup
```bash
npm install
npx playwright install        # downloads Chromium, Firefox and WebKit
```

## Run
| Command | What it does |
|---|---|
| `npm test` | All 25 automated tests in Chromium (also writes `reports/results.json` and `reports/html`) |
| `npm run test:all-browsers` | Same tests in Chromium, Firefox and WebKit |
| `npm run test:contact` / `test:reservation` / `test:admin` / `test:home` | One feature area |
| `npm run test:headed` / `npm run test:ui` | Watch the browser / Playwright UI mode |
| `npm run report` | Open the HTML report |
| `npm run excel:update` | Optional helper: fills Status and Remarks (and a first-draft Actual Result) in the Excel sheet from the last run. Not needed now, because the final results were entered by hand. |
| `npm run excel:generate` | Re-create the blank Excel sheet from `test-data/test-cases.ts` (overwrites results!) |
| `npm run typecheck` | Type-check all code |

`npm run test:all-browsers` was also run: 25 tests x 3 browsers = 75 passing.

**Workflow used:** `npm test` → results checked against the Expected Result → Actual Result, Status and Remarks filled in `testcases/Test_Cases.xlsx`.

## Test coverage (25 cases)
- **10 Positive** – page load, navigation, rooms list, valid contact message, price summary, booking form
- **10 Negative** – blank/invalid contact fields, empty booking form, wrong admin login
- **5 BVA** – contact form limits: phone 11–21, subject 5–100, message 20–2000 characters (each test checks the value just outside and exactly on the boundary)

**Priority:** P1 critical (core booking, contact, login), P2 high (important validations), P3 medium (navigation, boundary checks), P4 low (cosmetic).

Every Playwright test title starts with its Excel ID (e.g. `TC_21_BVA_Phone_Min`); that is how results are matched to rows.

## Folder structure
```
config/        env.ts – base URL and environment settings
pages/         Page Objects: locators + actions (home, contact, reservation, admin)
fixtures/      Custom Playwright fixtures that provide the page objects to tests
tests/         Specs grouped by feature: home/, contact/, reservation/, admin/
test-data/     Test data (valid/invalid values, limits, expected messages) and the test-case catalog
utils/         Reusable helpers (string/date generators, Excel constants)
scripts/       generate-testcases.ts, update-excel-results.ts
testcases/     Test_Cases.xlsx – manual test cases and execution results
reports/       HTML report, results.json and failure artifacts (screenshots/videos)
playwright.config.ts   Browsers, reporters, timeouts
```

## Notes
- The site is a shared public demo; each contact-form test that succeeds creates a message in its inbox, and data can be reset by its owners at any time.
- `testcases/Test_Cases.xlsx` holds the final results (Chromium run). Re-running `excel:generate` or `excel:update` will overwrite them.
