# Test Report — jahrom-self-skin v0.1.0

- **Date:** 2026-12-31
- **Environment:** Automated Node.js v18 DOM/MutationObserver/security-trap harness + static CSS/JS/bundle audit against local fake fixtures (`tests/*.html`).
- **Honesty Disclosure:** **No real-site (`https://self.jahromu.ac.ir/`) testing and no on-device Galaxy A34 browser testing were performed in this environment.** All visual viewport checks (360/390/412px), real UpdatePanel partial postbacks, and real Firefox Android Violentmonkey/Tampermonkey behavior must be verified on-device (see `NOTES-FOR-DEBUG.md`).

## Acceptance Test Matrix

| # | Acceptance Criterion | Status | How Checked |
|---|---|---|---|
| 1 | Login fixture: card layout, captcha placeholder large, no horizontal overflow at 360/390/412px | **PASS (DOM/CSS); PENDING ON-DEVICE** | Node DOM harness verified `html.jss-active.jss-page-login`, `[data-jss-captcha-box="1"]`, no bottom nav on login; CSS audit verified `min-height: 76px` captcha box, `box-sizing: border-box`, `overflow-x: clip`, `max-width: 100%`. Pixel layout at 360/390/412px requires real browser check. |
| 2 | Weekly reservation fixture: 7 day cards, mixed enabled/disabled rows, selects preserved, disabled controls stay disabled | **PASS** | Node DOM harness verified 7 `tr[data-jss-day-card="1"]`, rows 0–1 `data-jss-disabled="1"` and `disabled === true`, rows 2–6 `data-jss-disabled="0"`, strict object-identity equality (`===`) on all `<select>` elements (zero cloning), and whole-card tap toggles only enabled rows. |
| 3 | Transactions fixture: grid rows cardified with header labels; empty-grid fixture/text visible | **PASS** | Node DOM harness verified `table[data-jss-cardified="1"]`, `data-jss-label` mapped from `<thead> th` (`تاریخ`, `شرح`, `مبلغ`, `مانده`), and `.empty-grid[data-jss-empty-state="1"]` preserved. |
| 4 | Generic form fixture: labels/inputs/selects/radios cardified, names/values unchanged | **PASS** | Node DOM harness verified `label[data-jss-choice-row="1"]` on radio rows and untouched input `name` attributes (`ctl00$cphMain$q1`, etc.). |
| 5 | Simulated partial postback (replace table subtree) → skin re-applies once, no duplicate nav/save bar, selections in untouched controls preserved | **PASS** | Node DOM harness replaced `#ctl00_cphMain_upReserve` subtree while updating save button text to `ذخیره صبحانه`; `MutationObserver` re-applied cardification once, verified exactly 1 `#jss-topbar`, 1 `#jss-bottomnav`, 1 `#jss-sticky-save`, 1 `#jss-meal-seg`, mirrored new save label, and preserved `ddlWeek.selectedIndex === 1`. |
| 6 | Meal segmented control order in RTL: صبحانه rightmost; tapping drives original selector | **PASS** | Node DOM harness verified DOM order `["صبحانه", "ناهار", "شام"]` inside `direction: rtl` grid (first item rightmost), initial `aria-pressed="true"` on `ناهار`, and clicking `صبحانه` updates original `ddlMeal.selectedIndex` to `0` and dispatches `change`. |
| 7 | Sticky save triggers original save button (fixture submit handler fires with original field names present) | **PASS** | Node DOM harness clicked `#jss-sticky-save-btn` and confirmed `form1` `submit` fired with `__VIEWSTATE` and original `ctl00$cphMain$grdReserve$ctl04$chkReserve` field names intact. |
| 8 | Bottom nav targets resolve from menu hrefs; «بیشتر» drawer opens/closes; logout triggers original postback control | **PASS** | Node DOM harness verified resolved hrefs (`/Reservation/Reservation.aspx`, `/Reservation/DailyReservation.aspx`, `/ePay/ePay_Payment.aspx`), drawer open via `#jss-nav-more`, close via `Escape`, and drawer logout calling `__doPostBack('ctl00$logout','')`. |
| 9 | Toast fixture visible above bottom nav; not clipped | **PASS (DOM/CSS); PENDING ON-DEVICE** | Node DOM harness verified `.toast[data-jss-toast="1"]`; CSS verified fixed positioning at `inset-block-end: calc(var(--jss-bottomnav-h) + var(--jss-sticky-save-h) + var(--jss-safe-bottom) + 12px)` and `z-index: 9500`. |
| 10 | Skin off → original layout restored without reload; skin on again → single application | **PASS** | Node DOM harness verified `disable()` removes `jss-active`, injected shell/style nodes, and `data-jss-*` attributes while showing `#jss-reopen-pill`; clicking pill re-enables with single topbar/bottomnav and updates `localStorage`. |
| 11 | Bookmarklet and userscript both install/parse; userscript metadata correct; no `@require`/remote loads | **PASS (PARSE/METADATA); ANDROID BOOKMARKLET SIZE LIMIT NOTED** | `vm.Script` parsed both `dist/jahrom-self-skin.user.js` and URI-decoded `dist/bookmarklet.txt` cleanly. Verified `@match https://self.jahromu.ac.ir/*`, `@run-at document-end`, `@grant none`, zero `@require`. Note: inline bookmarklet is ~70.5 KB (exceeds practical Android bookmarklet URL limits; userscript recommended). |
| 12 | Zero network requests from skin code (grep + runtime check); no analytics | **PASS** | Static regex audit confirmed zero occurrences of `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `EventSource`, `@import`, or remote `http(s)://` URLs in `src/skin.js`, `src/skin.css`, and `dist/` (aside from userscript `@match`/`@namespace`). |
| 13 | No reading of password/captcha/`Plain` fields (code audit + grep) | **PASS** | Runtime getter traps placed on `.value` of all `password`, `captcha`, and `Plain` inputs threw zero errors during full test run; static audit confirmed `.value` is only ever read on `input[type="submit"]`/`input[type="button"]` button labels. |
| 14 | No console errors on fixtures; no horizontal overflow 360–412px; tap targets ≥44px (48 preferred) | **PASS (CONSOLE/CSS); PENDING ON-DEVICE** | Zero console warnings/errors across all fixtures; CSS `--jss-tap: 48px` applied to inputs, selects, buttons, drawer rows, and segmented controls (`min-height: 44px` on small top toggle/reopen pill). |
| 15 | Reduced-motion respected; focus visible; contrast AA | **PASS (CSS AUDIT)** | Verified `@media (prefers-reduced-motion: reduce)` + `html.jss-reduce-effects`, `:focus-visible` `2px solid #2dd4bf` ring, and AA+ contrast tokens (`#f3f6f9` on `#0b0f14` >15:1; `#a7b3c0` on `#0b0f14` >7.5:1; `#042f2e` on `#2dd4bf` >10:1). |
| 16 | `THIRD_PARTY_NOTICES.md` complete; no copied code without compatible license + attribution | **PASS** | All CSS and JS written as original code inspired by the MIT/OFL references in the handoff; full notices included in `THIRD_PARTY_NOTICES.md`. |

## v0.1.1 audit re-run (2026-12-31, independent)
- jsdom harness, 25 checks, all PASS: page detection (incl. basket-sell not
  mis-detected), 7 day cards, disabled rows preserved, single shell after
  simulated partial postback, meal order صبحانه rightmost + drives original
  select, sticky save label mirror + original form submit with field names
  intact, bottom-nav href resolution, drawer open/Escape-close, logout via
  site `__doPostBack('ctl00$logout','')`, skin off/on single application,
  login captcha box + no bottom nav, transactions labels, survey choice
  rows, toast text-match error type, credit chips, sidebar hiding,
  week prev/next driving original buttons, card tap inert when skin off.
- Headless Chromium (Playwright) at 390x844 on weekly/login/transactions
  fixtures: scrollWidth == innerWidth (no horizontal overflow), zero
  console/page errors, meal button x-order confirms صبحانه rightmost.
- dist userscript metadata: @match https://self.jahromu.ac.ir/* only,
  @run-at document-end, @grant none, @version 0.1.1, no @require/@connect;
  embedded CSS byte-identical to src/skin.css, src JS verbatim in bundle.
- Bookmarklet decodes to parseable JS (node --check) but is ~114 KB:
  impractical for Android bookmark URL limits; userscript is the route.
- Still NOT tested on the real site or Galaxy A34.

## v0.1.2 login cleanup (2026-12-31, real-device screenshot driven)

- `tests/login.html` rewritten to mirror the live legacy login (white banner,
  yellow background + plate, white-on-white placeholder-only inputs, small
  captcha, SSO + recovery) with fake data only.
- Headless Chromium (390x844, deviceScaleFactor 2) CDP harness, 41 checks,
  all PASS: banner hidden, container backgrounds stripped, inputs dark
  (#0f1620) with light text and muted visible placeholders, 16px/52px/full
  width, 3 injected labels + aria-labels, captcha image 220px white-backed
  directly above its input, click-to-refresh preserved, buttons full width,
  recovery link visible, no horizontal overflow, idempotent re-apply,
  toggle-off restores legacy banner/backgrounds/input styles/captcha
  position, re-enable works, weekly fixture still OK (7 day cards, RTL meal
  order, bottom nav + sticky save, no overflow), zero console
  errors/exceptions.
- Screenshot: `preview-login-v0.1.2.png` (workspace root of the project,
  eyeballed: clean dark card, no banner/yellow/plate).
- `node tools/build.js` byte-reproducible; `node --check` passes on
  `src/skin.js` and `dist/jahrom-self-skin.user.js`; no network APIs and no
  credential/captcha value reads added.
