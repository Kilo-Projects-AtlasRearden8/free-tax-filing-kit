"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();

const REQUIRED_FILES = [
  "idea.md",
  "README.md",
  "LICENSE",
  "package.json",
  "test.js",
  "STATUS.md",
  "income-log.md",
  "income-log.html",
  "deductible-expense-checklist.md",
  "deductible-expense-checklist.html",
  "quarterly-tax-calendar.md",
  "quarterly-tax-calendar.html",
  "document-organizer.md",
  "document-organizer.html"
];

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

let failures = 0;
let totalChecks = 0;
function check(name, condition) {
  totalChecks += 1;
  if (!condition) {
    failures += 1;
    console.error(`FAIL: ${name}`);
  } else {
    console.log(`ok: ${name}`);
  }
}

// 1. All required files exist
for (const file of REQUIRED_FILES) {
  check(`file exists: ${file}`, fs.existsSync(path.join(ROOT, file)));
}

// 2. README has a Usage section with copy-paste commands
const readme = read("README.md");
check("README has Usage section", /^#+\s*Usage\s*$/m.test(readme));
check("README has copy-paste command block", /```[\s\S]*?```/.test(readme));
check("README credits Asdale Dynamics, LLC", /Asdale Dynamics, LLC/.test(readme));
for (const tool of [
  "income-log",
  "deductible-expense-checklist",
  "quarterly-tax-calendar",
  "document-organizer"
]) {
  check(`README mentions ${tool}`, readme.includes(tool));
}

// 3. LICENSE has the exact copyright line
const license = read("LICENSE");
check("LICENSE has exact MIT copyright line", license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));

// 4. No stubs or placeholder markers in source files (test.js excluded since it holds the markers)
const sourceFiles = REQUIRED_FILES.filter(
  f => f !== "test.js" && (f.endsWith(".md") || f.endsWith(".html") || f.endsWith(".js"))
);
for (const file of sourceFiles) {
  const content = read(file);
  check(`${file}: no placeholder markers`, !/TODO|PLACEHOLDER|Lorem ipsum|XXX/.test(content));
}

// 5. Each HTML page is self-contained, printable, and branded
const htmlPages = REQUIRED_FILES.filter(f => f.endsWith(".html"));
for (const file of htmlPages) {
  const content = read(file);
  check(`${file}: has <!DOCTYPE html>`, content.startsWith("<!DOCTYPE html>"));
  check(`${file}: has title`, /<title>[\s\S]*<\/title>/.test(content));
  check(`${file}: has @media print`, /@media\s+print/.test(content));
  check(`${file}: no external stylesheet links`, !/<link[^>]+stylesheet[^>]*>/.test(content));
  check(`${file}: no network fetch`, !/fetch\(|XMLHttpRequest|import\.maps/.test(content));
  check(`${file}: credits Asdale Dynamics, LLC`, /Asdale Dynamics, LLC/.test(content));
  check(`${file}: education-only disclaimer`, /not tax advice/i.test(content));
  check(`${file}: kit band present`, /Free Tax Filing Kit/.test(content));
}

// 6. Markdown sources exist in parallel with HTML
for (const md of ["income-log.md", "deductible-expense-checklist.md", "quarterly-tax-calendar.md", "document-organizer.md"]) {
  const html = md.replace(/\.md$/, ".html");
  check(`markdown source present: ${md}`, fs.existsSync(path.join(ROOT, md)));
  check(`HTML present: ${html}`, fs.existsSync(path.join(ROOT, html)));
}

// 7. Every link referenced in README points to a local file that exists
const readmeLinks = readme.match(/\[[^\]]*\]\(([^)]+)\)/g) || [];
for (const link of readmeLinks) {
  const target = link.match(/\(([^)]+)\)/)[1];
  if (target.startsWith("http")) {
    check(`README link is local: ${target}`, false);
  } else {
    check(`README link exists locally: ${target}`, fs.existsSync(path.join(ROOT, target)));
  }
}

// 8. Quarterly calendar mentions the four estimated-tax due dates
const calendar = read("quarterly-tax-calendar.md");
for (const date of ["April 15", "June 15", "September 15", "January 15"]) {
  check(`quarterly calendar mentions ${date}`, calendar.includes(date));
}

if (failures > 0) {
  console.error(`\n${failures} of ${totalChecks} check(s) failed`);
  process.exit(1);
}

console.log(`\nAll ${totalChecks} checks passed`);
