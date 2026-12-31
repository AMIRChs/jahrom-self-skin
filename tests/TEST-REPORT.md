# Test Report — jahrom-self-skin v0.2.0

**Date:** 2026-12-31  
**Environment:** Headless Node.js automated DOM + MutationObserver + getter-trap test harness running against local fake fixtures (`tests/*.html`) and built artifacts (`dist/*`).  
**Honesty / Scope Disclosure:** This report reflects **local fixture and static-audit testing only**. No live requests were made to `https://self.jahromu.ac.ir/`, and no physical Galaxy A34 / Firefox Android browser rendering was performed in this sandbox; live-site and real-device verification happens after handoff.

---

## Automated Test Suite Results (6/6 Passed)

| # | Test Suite | Result | Key Assertions Verified |
|---|---|---|---|
| 1 | **Login B1–B7 + Sensitive-Field Trap + Full Toggle-Off** (`tests/login.html`, `/Login.aspx`) | **PASS** | B1: Originally-hidden duplicate credential panel (`display:none`) marked `data-jss-orig-hidden="1"`, hidden inputs never inline-styled or labeled. B2: Zero `#jss-menu-btn`, `#jss-bottomnav`, or `#jss-drawer` rendered on login. B3: «اطلاعیه ها» marked `announcements-heading`, `<ul>` marked `announcements-list`, all 3 items marked `announcement-item`, vendor footer marked `footer` + `footer-link`. B4: Exactly 1 `primary-btn` («ورود»), secondary/SSO buttons marked `secondary-btn`, «بازیابی گذرواژه» marked `recovery-link`. B5: Validation error «کد امنیتی صحیح نمی باشد» marked `data-jss-login-error="1"` and moved directly above «ورود». B6: Captcha image marked `data-jss-captcha-img="1"`, not hidden as decor, refresh click preserved. B7: Visible labels added and duplicate `placeholder` attributes cleared. Getter traps on password, hidden duplicate password, and captcha `.value` never triggered. `disableSkin()` restored all placeholders, moved error/captcha nodes back, restored inline styles, and stripped all `data-jss-*` markers. |
| 2 | **Weekly Reservation Day Cards & Credit Chips** (`tests/weekly-reservation.html`, `/Reservation/Reservation.aspx`) | **PASS** | Top bar + hamburger button rendered; credit chip detected (`jss-has-credits`); 7 day cards rendered with capped stagger (`data-jss-stagger="1"`); past-day disabled rows (`data-jss-disabled="1"`) preserved; whole-card tap toggles enabled row checkbox while skin is ON and does **not** toggle after `disableSkin()`. |
| 3 | **RTL Meal Segmented Control + Sliding Indicator + Week Switcher** (`tests/weekly-reservation.html`) | **PASS** | Order verified as `صبحانه` (rightmost in RTL), `ناهار`, `شام`; `.jss-meal-indicator` present and `data-jss-active-idx` updates `1 -> 0 -> 2` while driving native `<select>` and dispatching `change`; week switcher prev/next drives native week `<select>`. |
| 4 | **UpdatePanel Partial Postback, Sticky Save, Drawer & Logout** (`tests/weekly-reservation.html`) | **PASS** | Sticky save triggers original submit button with `__VIEWSTATE` preserved; simulated UpdatePanel subtree replacement re-cardifies table once with zero duplicate topbar/bottomnav/save bar and updates dynamic save label (`ذخیره صبحانه`); drawer opens via «بیشتر», closes via `Escape`, and logout invokes original `__doPostBack('ctl00$logout','')`. |
| 5 | **Transactions, Empty Grid, Generic Form & `Plain` Field Trap** (`tests/transactions.html`, `tests/generic-form.html`) | **PASS** | Transactions table cardified with header labels; `.empty-grid` preserved (`data-jss-empty-state="1"`); survey radio labels enhanced as `data-jss-choice-row="1"`; toast detected and lifted (`data-jss-toast="1"`); getter trap on `txtNewPasswordPlain` `.value` never triggered. |
| 6 | **Build Integrity, Security, Performance Budget & Install Page** (`src/*`, `dist/*`, `index.html`) | **PASS** | `node --check` passes on `src/skin.js` and `dist/jahrom-self-skin.user.js`; `@version 0.2.0`, `@match https://self.jahromu.ac.ir/*`, `@grant none`, `@run-at document-end`, `@homepageURL`/`@updateURL`/`@downloadURL` verified; zero `@require` / `GM_xmlhttpRequest`; embedded CSS byte-identical to `src/skin.css` and JS verbatim to `src/skin.js`; zero network APIs (`fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `EventSource`) and zero remote URLs in CSS; `backdrop-filter` used on exactly 3 fixed chrome selectors (`#jss-topbar`, `#jss-bottomnav`, `#jss-sticky-save`) with `@supports` fallbacks and `prefers-reduced-motion` support; `index.html` shows `نسخه ۰.۲.۰` and retains embedded WebP preview. |

---

## Items Pending Real-Device Verification (Galaxy A34 / Firefox Android / Violentmonkey)

- Visual inspection of Liquid Glass surfaces, ambient aurora contrast, floating pill bottom nav, and login hierarchy on live `https://self.jahromu.ac.ir/`.
- Confirmation that real Cullinan DOM structures for originally-hidden inputs, announcements, vendor footer, and validation errors match the tested heuristics on the live login page.
- 60fps scroll smoothness and tap/spring feel on Galaxy A34 (Exynos / Mali GPU) with `backdrop-filter` limited to the 3 fixed chrome bars.
- Live session-timeout redirects and bookmarklet loader behavior under the site's actual CSP headers.
