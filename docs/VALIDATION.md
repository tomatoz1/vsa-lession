# Validation — 2026-12-10

Environment: Windows / Node 24.13.0 / Microsoft Edge headless through Playwright. Runtime app has no third-party JS dependency; Playwright is development-only.

## Verified

- `npm test`: 13 tests passed. Includes invalid CSV/OHLC/volume/time/calendar, ordered timestamps, timezone conversion, no filling gaps, future independent features/labels/recognition grading, deterministic demo, 18 positive candidate fixtures, all 18 illustrated OHLCV diagrams and launcher health/duplicate-port handling.
- `npm run build`: Thai locale and Google Font declaration present; all JS modules parse.
- Browser acceptance: honest initial no-data state, explicit synthetic opt-in, future locked before submitting, Guided/Blind distinction, answer locking, separate partial/complete outcome, 18 Academy entries with filter/detail, review replay without added attempts, failed-pattern hindsight, invalid CSV rejection, valid CSV fixture import, dataset reload from IndexedDB, no page errors, no horizontal page overflow at 390px.
- Desktop viewport 1440×1100 and mobile viewport 390×844 screenshots inspected. Chart uses responsive coordinates and ordinary volume. Screenshots and machine-readable result are in `qa/` locally, excluded from hosted source.
- Academy follow-up: each of the 18 cards includes a distinct schematic candlestick/volume illustration; detail views include the larger version, highlighted signal and Thai interpretation. Successful/Failed Test show the test before the response. Desktop and mobile Academy screenshots captured.

## Verification limits

Windows launcher, 2026-12-11: ran Start-VSA-Lab.ps1 using built-in Windows PowerShell, verified app identity on loopback port 4173 and inspected the visible Edge app window. A second launch retained the same server PID. Stop mode shut down the matching server; Desktop shortcut was created and invoked. Browser launch explicitly uses Normal window style while the server remains hidden. Missing Node/old Node and unrelated-port refusal branches were not exercised end-to-end. Closing the app window leaves the local server running until Stop-VSA-Lab.cmd is used.

UI refresh, 2026-12-11 (Asia/Bangkok): simplified navigation with consistent SVG icons, neutral dark surfaces, softer accents, consistent form controls, larger two-column Academy cards and removal of duplicate card copy. Re-ran the 12 unit tests, static build and full Edge browser acceptance; desktop and 390px screenshots inspected. No trading/data/scoring logic changed.

All market-shaped test data was synthetic, including the imported CSV fixture. This tests importing/persistence and causal logic, not exchange data quality or profitability. No actual NQ/MNQ historical file obtained in this run. No actual phone, Safari, Firefox, screen reader session, load benchmark with maximum-size import, expert pattern-label validation, or broker integration tested. Text rationale is self-reviewed, not automatically semantically graded.

The original PDF's full 18-item list was not accessible; curriculum reconstruction is labeled in the app and README. Rule thresholds and proxy background are explicit educational choices. Deployment confirmation, when available, is recorded separately in the handoff.
