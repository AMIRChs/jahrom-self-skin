# Changelog

## 0.3.1 — 2026-12-31 (review fix)

- Credit chips now stay on one row (nowrap, equal-width) so they no longer wrap over the meal segmented control.

## 0.3.0 — 2026-12-31 (post-login chrome hiding, full-width layout & credit/drawer fixes)

### Fixed (from Galaxy A34 / Firefox Android post-login real-site evidence, P1–P8)
- **P1 — Legacy authenticated header hidden on all post-login pages:** Detect the Cullinan top banner inside `<form>` by live structural/content signals (Cullinan title/logo/diamond images, logout `__doPostBack`, «تاریخ امروز», and desktop footer) and hide it from page flow (`display: none !important`) without touching main content (`cphMain` / tables / inputs).
- **P2 — Legacy sidebar hidden from page flow:** Detect the dark sidebar column by locating the lowest common ancestor of `>= 3` known-path menu anchors (`/MyCullinan/`, `/Reservation/`, `/FoodBasket/`, `/ePay/`, `/Survey/`) and climbing safely without crossing into main content, capturing the avatar/profile/credit block + accordion menu regardless of tag or class names.
- **P3 & P4 — Full-width main content & first-class day cards:** Strip legacy white column backgrounds, floats, and fixed widths on authenticated layout wrappers; enforce readable light text (no white-on-white) and normal 48–56px control heights so the 7 glass day cards sit full-width directly below the meal and week controls.
- **P5 — Bottom spacing & clearance:** Increased body bottom padding and added a clean gap between the sticky save pill and the floating bottom dock so the last day cards and controls are never obscured.
- **P6 — Credit chips restored (display-only):** Read «اعتبار سلف» and «اعتبار رستوران» (supporting both `ریال` and Arabic `ريال`) from the detected sidebar DOM *before* hiding chrome; display-only, never logged, stored, or transmitted.
- **P7 — Drawer user summary, live menu & logout:** Display-only user summary (name / student ID when present in sidebar DOM) added at the top of the slide-in drawer alongside all live menu links and the working `__doPostBack` logout trigger.
- **P8 — Regression safety & fixtures:** Preserved v0.2.1 login fixes, RTL meal segmented control, week bar, per-meal save label, floating dock, and Liquid Glass performance budget; updated `tests/weekly-reservation.html` and `tests/generic-form.html` to mirror the real post-login legacy layout with fake data only.

## 0.2.1 — 2026-12-31 (review fixes)

- Centered captcha image on login; shortened bottom-nav labels (سبد / اعتبار) to avoid cramped wrapping.

## 0.2.0 — 2026-12-31 (real-device login fixes + Liquid Glass redesign)

### Fixed (from Galaxy A34 / Firefox Android real-site test)
- **B1 — Hidden duplicate credential inputs:** Snapshot originally-hidden elements (`display: none`, `visibility: hidden`, or `hidden`) with `data-jss-orig-hidden="1"` *before* enabling `html.jss-active`, skip them in login input discovery/styling, and keep them hidden so hidden alternate username/password pairs are never revealed.
- **B2 — Hamburger button on login:** Explicitly remove `#jss-menu-btn` on login pages in addition to CSS hiding `#jss-menu-btn`, `#jss-bottomnav`, `#jss-drawer`, and `#jss-drawer-backdrop` under `html.jss-page-login`.
- **B3 — Announcements & vendor footer:** Semantically classify «اطلاعیه ها» (`data-jss-role="announcements-heading"`), announcement lists/items (`announcements-list`, `announcement-item` with `list-style: none`), and footer «شرکت پدیده عصر فناوری» / «Powered by» (`footer`, `footer-link`) so they render as a quiet, compact list and muted footer instead of giant buttons.
- **B4 — Login button hierarchy:** Classify buttons by role so only «ورود» is a bright teal primary CTA (`primary-btn`); «ورود سمت سرور» and «ورود از پنجره خدمات هوشمند دانشگاهی» render as glass outline secondary buttons (`secondary-btn`); «بازیابی گذرواژه» renders as a quiet text link (`recovery-link`).
- **B5 — Error message placement:** Locate validation/captcha error text (e.g. «کد امنیتی صحیح نمی باشد»), style it as a compact red-tinted glass banner (`data-jss-login-error="1"`), and move the original DOM node directly above the primary login button (restoring its exact original position on toggle-off).
- **B6 — Captcha alignment & sizing:** Center the captcha image (`max-width: min(220px, 78vw)` on a clean white backing) directly above the full-width (`100%`, `52px+`) captcha input while keeping click-to-refresh intact.
- **B7 — Duplicate label + placeholder:** Save and clear `placeholder` whenever a visible label repeats the same text (`data-jss-saved-placeholder`), restoring it cleanly on toggle-off.

### Changed (B8 — Liquid Glass theme redesign)
- **ZedSecure Liquid Glass design language (original web CSS/JS):** Obsidian `#05070b` backdrop with subtle fixed teal and violet ambient aurora gradients (`body::before`), translucent glass cards (`rgba(255, 255, 255, 0.055)` with `1px` hairline border, subtle top specular highlight, and `24px` radius), floating pill bottom navigation dock, spring easing (`cubic-bezier(0.34, 1.4, 0.64, 1)`), subtle press scale (`0.97`), sliding RTL indicator on the meal segmented control (`.jss-meal-indicator`), and capped entrance stagger on the first 8 cards.
- **Performance & accessibility:** `backdrop-filter` is used strictly on the 3 fixed chrome surfaces (top app bar, floating bottom nav, sticky save bar) with `@supports` solid fallbacks and never on scrolling cards; animations touch only `transform` and `opacity` and disable under `prefers-reduced-motion` or the drawer's «کاهش افکت‌ها» toggle.
- **Install page & fixtures:** Restyled `index.html` to match the Liquid Glass theme (`نسخه ۰.۲.۰`), expanded `tests/login.html` to reproduce B1–B7 with fake data, and updated `tests/TEST-REPORT.md`.

## 0.1.2 — 2026-12-31 (login cleanup from real-device test)

- Login page, based on Amir's Galaxy A34 screenshot of the live site: hide the legacy white Cullinan/Jahrom banner and other decorative images (everything except the captcha), strip the legacy yellow background and plate photo from login containers, and keep a clean dark card under the existing top bar.
- Username/password/captcha inputs are now dark with light text, visible muted placeholders, clear border/focus, full width, 52px minimum height and 16px font (no focus zoom); visible Persian labels are added above placeholder-only fields (plus `aria-label`).
- Captcha image is identified robustly (src/id/alt hints, small size, DOM proximity to the code input — its value is never read), enlarged to ~220px on a white backing, centered directly above the captcha input, with click-to-refresh preserved.
- Legacy login layout tables stack as blocks; login/SSO buttons stay full width and the password-recovery link stays visible; no horizontal overflow.
- Toggle-off restores saved inline styles, markers, `aria-label`s and the captcha node's original position. No network calls added; credentials/captcha are never read.
- Test fixture `tests/login.html` now mirrors the real legacy login (banner, yellow/plate background, white-on-white placeholders, small captcha) with fake data only.

## 0.1.1 — 2026-12-31 (audit fixes on returned v0.1.0)

- Page detection: exact verified paths now win over structural fingerprints (basket-sell / daily-sale pages contain a صبحانه/ناهار/شام select and were mis-detected as weekly reservation).
- Week switcher (button pattern): injected prev/next buttons no longer match their own aria-labels (dead self-click); original week/meal controls are hidden visually while remaining submittable.
- Legacy chrome: sidebar-like `<div>` containers holding the live menu are hidden; menu-link discovery falls back to known-path anchors anywhere in the DOM.
- Credit chips: digit-anchored parsing (اعتبار سلف/رستوران + amount) — greedy text match previously swallowed following labels and produced no chips; content top padding grows when chips are present.
- Whole-card tap no longer toggles the checkbox after the skin is switched off.
- Header controls (select-all checkbox in `<thead>`) stay visible/reachable instead of being hidden with the header row.
- Toast detection falls back to known Cullinan message text when the toast class is unknown.
- Logout/postback links call the site's own `__doPostBack` with the exact parsed target.
- MutationObserver ignores mutations consisting only of injected nodes.
- Added `tools/build.js` to rebuild `dist/` from `src/` repeatably.
- GitHub packaging: install page (GitHub Pages), userscript `@homepageURL`/`@updateURL`/`@downloadURL` for auto-update, and a tiny bookmarklet loader (`dist/bookmarklet-loader.txt`, jsDelivr) replacing the ~114 KB inline bookmarklet.

## 0.1.0 — 2026-12-31

### Added
- **Scoped dark minimal slightly glassy RTL mobile skin** (`src/skin.css`, `src/skin.js`) tailored for Jahrom University self-service (`https://self.jahromu.ac.ir/`, Cullinan ASP.NET WebForms 8.11.4.1).
- **Shell:** Fixed top app bar with dynamic page title, display-only credit chips read from existing header/sidebar DOM, instant skin on/off toggle (no reload), fixed safe-area-aware bottom navigation (`رزرو`, `روزفروش/سبد`, `اعتبار/پرداخت`, `بیشتر`), slide-in drawer mirroring live accordion menu links, reduce-effects toggle, and original `__doPostBack` logout trigger.
- **Login page:** Centered dark card layout with large captcha container and full-width login controls; zero reading of password or captcha fields.
- **Weekly reservation page:** RTL meal segmented control (`صبحانه` rightmost, `ناهار`, `شام`) driving the site's native selector/tabs, week switcher driving the site's native week control, CSS-based 7-day cardification preserving original DOM `<input>`/`<select>` nodes and disabled states, whole-card tap on enabled rows, and sticky save bar mirroring the site's dynamic save label and disabled state.
- **Generic pages & WebForms safety:** Header-mapped table-to-card transformation, visible empty-grid states, full-width tappable radio/checkbox rows (surveys), lifted toasts above bottom nav + sticky save bar, debounced idempotent `MutationObserver` for UpdatePanel partial postbacks, and fail-soft error wrapping.
- **Distribution:** Self-contained userscript (`dist/jahrom-self-skin.user.js`), inline single-URL bookmarklet (`dist/bookmarklet.txt`), Persian install guide (`install/README-FA.md`), fake test fixtures (`tests/*.html`), and test report (`tests/TEST-REPORT.md`).

### Known Unknowns (to verify on real site / Galaxy A34)
- Exact server-generated DOM IDs and CSS classes on live Cullinan 8.11.4.1 pages (selectors rely primarily on structure, Persian labels, and `name` substrings).
- Live CSP header policy (skin uses inline `<style>` and inline JS only, zero external network requests).
- Live `<meta name="viewport">` behavior on all 12 pages.
- Real meal tab DOM structure when `شام` appears after the reservation table in DOM order.
- Real enabled `<select>` option sets on open reservation weeks, survey question forms, daily-sale/food-basket active offer rows, and forgot-receipt result blocks.
- Exact live toast DOM class names and inline styles (e.g. inline `style="bottom:..."` specificity if present on Cullinan toasts).
- Session-timeout redirect/modal behavior.
