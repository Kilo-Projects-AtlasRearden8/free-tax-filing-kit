# Free Tax Filing Kit

A free, printable, no-account tax kit for freelancers and shift workers who are preparing their own taxes. Print the pages, fill them in by hand all year, and stop scrambling in April.

Built for people with mixed W-2 and 1099 gig income — nurses who drive rideshare, delivery workers, freelancers, and anyone tracking self-employment income alongside a day job.

**Education only.** This kit helps you organize your records. It is not tax advice. Talk to a tax professional about your situation.

## What's inside

| Page | What it's for | How to use it |
|------|---------------|---------------|
| `income-log.html` | Log every payment from freelance, gig, and shift work | Fill in one row per payment all year; total the Amount column at year's end |
| `deductible-expense-checklist.html` | Check off work expenses you may be able to deduct | Check each expense you paid, keep the receipts, note the amounts |
| `quarterly-tax-calendar.html` | Estimated tax due dates and key filing dates | Mark Q1–Q4 due dates and W-2 / 1099 deadlines on your calendar |
| `document-organizer.html` | Gather W-2s, 1099s, receipts, and IDs in one place | Check off each document as you receive it; file in a "Taxes <year>" folder |

Every page is available as Markdown source (`.md`) and printable HTML (`.html`).

## Usage

Open any page in your browser, then print it:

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

Then press `Ctrl+P` (or `Cmd+P` on a Mac), or click the **Print this page** button on each page. Print all four pages and fill them in throughout the year.

There is no account to create and nothing to install.

## Verify it works

This kit is plain Markdown and HTML with no build step. Run the offline test suite:

```bash
npm test
```

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC.

## Credit

Created and published by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026) — beginner-friendly AI education, books, guides, and practical tools. See dylanasdale.github.io.

Education only, not tax advice.
