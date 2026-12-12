# STATUS

## What was built

Free Tax Filing Kit — a free, printable, no-account tax kit for freelancers and shift workers preparing their own taxes. Built by Asdale Dynamics, LLC. Education only, not tax advice.

Files in this folder:

| File | Purpose |
|------|---------|
| `idea.md` | Step 0 product decision (problem, who, today, alternatives, verdict: BUILD) |
| `README.md` | Kit overview, Usage section with copy-paste commands, file table, license, credit |
| `LICENSE` | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `package.json` | npm metadata with `npm test` script |
| `test.js` | Offline automated test suite (Node built-ins only, no network) |
| `income-log.md` / `income-log.html` | Log every freelance/gig/shift payment all year, with worked example |
| `deductible-expense-checklist.md` / `deductible-expense-checklist.html` | Check off deductible work expenses and keep receipts |
| `quarterly-tax-calendar.md` / `quarterly-tax-calendar.html` | Estimated tax due dates (Q1–Q4) and key filing dates |
| `document-organizer.md` / `document-organizer.html` | Gather W-2s, 1099s, receipts, and IDs in one folder |
| `STATUS.md` | This file |

Each HTML page is self-contained (embedded CSS, no external files, no network), has a `@media print` layout, a print button, a friendly tip box, an Asdale Dynamics credit line, and an education-only disclaimer.

## How to run it

There is no build step and no account to create. Open any page in a browser and print it:

```bash
# macOS
open income-log.html
open deductible-expense-checklist.html
open quarterly-tax-calendar.html
open document-organizer.html

# Linux
xdg-open income-log.html
xdg-open deductible-expense-checklist.html
xdg-open quarterly-tax-calendar.html
xdg-open document-organizer.html

# Windows
start income-log.html
start deductible-expense-checklist.html
start quarterly-tax-calendar.html
start document-organizer.html
```

Then press `Ctrl+P` (`Cmd+P` on Mac) or click **Print this page** on each page. Fill the pages in by hand throughout the year.

## Verification results

Command: `npm test` (runs `node test.js`)

Result: all 77 checks pass — required files present, README Usage section with copy-paste commands, README mentions all four tools, README credits Asdale Dynamics, LLC, LICENSE has the exact MIT copyright line, no stub or placeholder markers, each HTML page is self-contained/printable/branded/disclaimed, Markdown sources exist in parallel with HTML, README links resolve to local files, quarterly calendar lists all four estimated-tax due dates, no network fetch in HTML pages.

No secrets, API keys, or personal data in any file. No `.github/workflows` files. Git initialized and committed locally; never pushed, no remote created.

## Known gaps

- Due dates are general U.S. federal dates and can change; kit says check IRS.gov or a tax professional.
- Kit covers U.S. taxes only (W-2, 1099-NEC, 1099-K, estimated quarterly payments).
- HTML pages are static printables with no calculations or saved data (by design: printable, no account).
