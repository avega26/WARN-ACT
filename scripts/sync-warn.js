#!/usr/bin/env node
/*
  Sync Pennsylvania WARN notices into data/warn-notices.json.
  Usage: node scripts/sync-warn.js
*/

const fs = require("fs/promises");
const path = require("path");

const SOURCE_URL = "https://www.pa.gov/agencies/dli/programs-services/workforce-development-home/warn-requirements/warn-notices";
const OUTPUT_PATH = path.join(__dirname, "..", "data", "warn-notices.json");

function normalizeText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseWorkerCount(value) {
  const num = Number((value || "").replace(/[^0-9]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function toIsoDate(value) {
  const raw = normalizeText(value);
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return "";
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function inferType(details) {
  const lower = details.toLowerCase();
  if (lower.includes("closure") || lower.includes("close")) return "Plant Closure";
  return "Layoff";
}

function extractTableRows(html) {
  const tables = [...html.matchAll(/<table[\s\S]*?<\/table>/gi)].map((m) => m[0]);
  if (!tables.length) return [];

  let bestRows = [];
  for (const table of tables) {
    const rows = [...table.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);
    const parsedRows = rows
      .map((rowHtml) => {
        const cells = [...rowHtml.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
          normalizeText(m[1].replace(/<[^>]+>/g, " ")),
        );
        return cells;
      })
      .filter((cells) => cells.length >= 4);

    if (parsedRows.length > bestRows.length) bestRows = parsedRows;
  }

  return bestRows;
}

function mapRowsToNotices(rows) {
  if (!rows.length) return [];

  const header = rows[0].map((h) => h.toLowerCase());
  const hasHeader = header.some((h) => h.includes("date") || h.includes("employer") || h.includes("county"));
  const body = hasHeader ? rows.slice(1) : rows;

  return body
    .map((cells) => {
      const noticeDate = toIsoDate(cells[0]);
      const business = normalizeText(cells[1]);
      const county = normalizeText(cells[2]);
      const workers = parseWorkerCount(cells[3]);
      const details = normalizeText(cells[4] || "Workforce reduction notice");

      if (!noticeDate || !business || !county) return null;

      return {
        noticeDate,
        business,
        businessUrl: "",
        county,
        workers,
        type: inferType(details),
        details,
      };
    })
    .filter(Boolean);
}

async function main() {
  const response = await fetch(SOURCE_URL, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`Failed to fetch WARN page: HTTP ${response.status}`);
  }

  const html = await response.text();
  const rows = extractTableRows(html);
  const notices = mapRowsToNotices(rows);

  if (!notices.length) {
    throw new Error("Unable to parse WARN table rows. Page format may have changed.");
  }

  const payload = {
    last_updated: new Date().toISOString(),
    source: SOURCE_URL,
    notices,
  };

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Synced ${notices.length} WARN notices to ${OUTPUT_PATH}`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
