# Test Report — Jahrom University Self-Service Mobile Skin (v0.4.1)

- **Date:** 2026-12-31
- **Environment:** Headless Chromium 156.0.8078.114 (`390x844`, `deviceScaleFactor=2`, `mobile=true`), Node.js v18.20.4.
- **Scope:** Local synthetic fixtures only (`tests/weekly-reservation.html`, `tests/login.html`, `tests/generic-form.html`, `tests/transactions.html`).
- **Important honesty note:** All `PASS` results below apply strictly to local fake-data fixtures in headless Chromium. They are **not** a claim of live-site (`https://self.jahromu.ac.ir/`) or physical-device (Galaxy A34 / Firefox Android / Violentmonkey) verification; on-device verification must happen after installing `v0.4.1`.

## Summary

| Suite | Result | Console Errors | Notes |
|---|---|---|---|
| Weekly Reservation (`tests/weekly-reservation.html`, Q1–Q8 + Functional) | **PASS** | 0 | All Q1–Q8 layout, contrast, overlap, height, chrome-hiding, UpdatePanel partial postback, enabled-row interaction, drawer/logout `__doPostBack`, and toggle-off restore assertions passed |
| Login (`tests/login.html`, Light + B1–B7) | **PASS** | 0 | Light theme, duplicate hidden credential pair stayed hidden, no nav/drawer, captcha 170px centered above input, 1 primary CTA, error banner above primary button, zero sensitive field reads |
| Generic Authenticated (`tests/generic-form.html`) | **PASS** | 0 | Legacy header & sidebar hidden, light theme, full-width inputs (including untyped `<input>`), zero horizontal overflow |
| Transactions (`tests/transactions.html`) | **PASS** | 0 | Table stacked into labelled rows (`8` cell labels), zero horizontal overflow |
| Static Safety, Privacy & Build Reproducibility | **PASS** | 0 | Zero `backdrop-filter`, zero network/eval/cookie APIs, exact `@match`/`@grant`/URLs, `node --check` passed on `src/` & `dist/`, byte-identical rebuild SHA-256 |

## Measured Q1–Q8 Results (`weekly-reservation.html` @ `390x844`)

- **Q1 (Meal segmented control):** All 3 buttons visible in RTL order (`صبحانه` rightmost `right=371px`, `ناهار` middle `right=252px`, `شام` leftmost `right=134px`), `48px` tall, contrast `13.91:1` inactive (`#17202A` on `#EAECF0`) and `3.80:1` active (`#FFFFFF` bold on `#0E9384`), zero bounding-box intersection with `#jss-credit-card`. Legacy radio/label tab strip hidden cleanly out of flow.
- **Q2 (Credit card):** Single-line white card (`height <= 64px`), label (`اعتبار سلف`) and amount (`۱۲۵,۰۰۰ ریال`) fully contained inside card bounds (zero clipping); legacy `<fieldset>` credit box hidden.
- **Q3 (No giant header card):** `<thead>` hidden (`display: none`, `height = 0px`); first day card starts `12px` below `#jss-week-bar` with zero empty header cards.
- **Q4 (Real labels above fields):** `0` label/select bounding-box intersections across all 7 day cards; `سلف` and `غذا` labels verified strictly above their selects; `تعداد` label inline beside its `48px` select with zero overlap.
- **Q5 (Calorie & price stats):** `کالری` and `مبلغ` aligned on the bottom row (`|top_cal - top_price| <= 2px`) with zero overlap and zero duplicated values.
- **Q6 (Compact day cards, checkboxes & status chips):** `7` day cards, max card height `234px` (`<= 240px`), min checkbox size `24×24px`, all 7 status chips rendered readable Persian text (`غیرفعال`) replacing raw lock icons, and `disabled` attributes preserved.
- **Q7 (Simple light theme & performance):** `body` background `rgb(246, 247, 249)` (`#F6F7F9`), ink `rgb(23, 32, 42)` (`#17202A`), `0` elements using `backdrop-filter`, zero horizontal overflow (`scrollWidth <= clientWidth`).
- **Q8 (Controls & order):** Week bar displays `قبلی` / `هفته جاری` + Jalali range / `بعدی`; sticky save mirrors `ذخیره ناهار` and updates to `ذخیره صبحانه` on meal switch; bottom nav marks `رزرو` active.

## Functional & WebForms Checks

- **Partial postback (UpdatePanel simulation):** Clicking `#jss-week-next` triggered original `btnNextWeek`, refreshed `#ctl00_cphMain_upReserve` with an enabled row and enabled select-all checkbox; `MutationObserver` re-applied idempotently (`1` topbar, `1` bottomnav, `1` meal-seg, legacy chrome still hidden), and the enabled row's checkbox and food `<select>` worked normally.
- **Form submission:** Sticky save button submitted `#form1` with `__VIEWSTATE` and all `ctl00$cphMain$...` field names intact.
- **Drawer & logout:** Drawer opened with `12` live menu links + display-only user summary; logout triggered `window.__doPostBack('ctl00$logout', '')`.
- **Toggle-off & re-enable:** Turning skin off removed `jss-active` and all injected nodes (leaving only `#jss-reopen-pill`) and restored legacy header/sidebar visibility; re-enabling restored a single clean instance.

## v0.4.1 real-phone regression fixture
- Weekly fixture now mirrors the v0.4.0 phone screenshot: 3 meal panels (heading+icon+bordered wrapper+own save), only lunch visible, collapsed accordion sidebar, giant date fieldset, credit only in sidebar, meal tabs as postback links, sidebar menu removed on meal switch.
- Headless Chromium 390x844 harness: 25/25 PASS — credit/segmented/week visible, lunch active + «ذخیره ناهار», inactive panels stay hidden, each meal switch shows 7 full-width cards (min select 102px, zero label overlap, heading hidden), save label/click per meal drives that meal's original button, drawer renders 12 known paths after menu removal, bottom-nav fallback hrefs, week prev drives original, single shell, no overflow, toggle off/on.
- Login and generic fixtures re-rendered headless without regression. Fixture-only; real-site markup is inferred from the screenshot, phone test still required.
