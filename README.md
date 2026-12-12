# Free Tax Filing Kit

A free, printable, no-account tax kit for freelancers and shift workers preparing their own taxes. Print the pages, fill them in by hand all year, and stop scrambling in April.

**Includes:** income log, deductible-expense checklist, quarterly-tax calendar, and document organizer. Each page comes as Markdown source and printable HTML.

**Education only.** This kit helps you organize your records. It is not tax advice. Talk to a tax professional about your situation.

## Usage

Open any page in your browser and print it:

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

Then press `Ctrl+P` (or `Cmd+P` on Mac), or click the **Print this page** button on each page. Print all four pages and fill them in throughout the year.

## Files

| Markdown source | Printable HTML | What it is |
|---|---|---|
| `income-log.md` | `income-log.html` | Log every payment from freelance, gig, and shift work |
| `deductible-expense-checklist.md` | `deductible-expense-checklist.html` | Check off work expenses and keep receipts |
| `quarterly-tax-calendar.md` | `quarterly-tax-calendar.html` | Estimated tax due dates and key filing dates |
| `document-organizer.md` | `document-organizer.html` | Gather W-2s, 1099s, receipts, and IDs in one folder |

## Tests

This kit is plain Markdown and HTML with no build step. Verify everything offline:

```bash
npm test
```

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC.

## Credit

Created and published by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026) — beginner-friendly AI education, books, guides, and practical tools. See dylanasdale.github.io.

Education only, not tax advice.
