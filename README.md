# PA WARN Support Dashboard (Mock Pilot)

A single-page dashboard prototype for the Commonwealth of Pennsylvania school-project pilot.

## Features
- Pennsylvania-themed, accessible layout
- WARN notices table with:
  - search
  - date sorting
  - business website links (when provided)
- Immediate links for:
  - Working Pennsylvanians Tax Credit
  - Filing a UC claim
  - Official UC filing FAQs
- FAQ panel with language toggle:
  - English
  - Spanish
  - Chinese
- Popup "AI-style" assistant for quick navigation support

## Run locally
Open `index.html` in your browser.

## WARN auto-sync
The app loads WARN data from `data/warn-notices.json` (with fallback sample data if load fails).

Sync command:

```bash
node scripts/sync-warn.js
```

This script fetches the official PA WARN page and rewrites `data/warn-notices.json` with:
- `last_updated`
- `source`
- `notices[]`

### Optional schedule (cron)
Run every day at 6:00 AM:

```bash
0 6 * * * cd "/Users/sora/Documents/WARN ACT for PA" && /usr/bin/env node scripts/sync-warn.js
```

## Files
- `index.html` - structure and content
- `styles.css` - PA color system and responsive styling
- `app.js` - data rendering, language systems, AI helper, reminder logic
- `data/warn-notices.json` - synced WARN data payload
- `scripts/sync-warn.js` - sync script for WARN source
