# Changelog

## 0.4.1 — 2026-12-31 (real-phone meal-panel / menu / save fixes)
- Inactive meal panels and collapsed accordion menu are no longer permanently hidden by the skin's orig-hidden snapshot; all three meal panels are transformed and switching meals shows the correct panel.
- Bottom nav and drawer always fall back to the 12 verified known paths when live menu links are absent; no more «منو یافت نشد».
- Sticky save label and click target follow the active meal (صبحانه/ناهار/شام) instead of always the first (breakfast) button.
- Legacy meal heading/icon/bordered wrapper chrome hidden; wrapper widths/floats reset so day-card selects are full width with labels above.
- Credit card, meal segmented control, and compact week bar are always built on the weekly page; giant empty date-range container hidden.

## 0.4.0 — 2026-12-31 (simple light redesign — Q1–Q8 real-device fixes)

### Changed (from Galaxy A34 / Firefox Android v0.3.1 screenshot, Q1–Q8)
- **Complete light-theme rewrite (Q7):** Replaced the dark Liquid Glass / aurora theme with a clean, high-contrast light theme (`#F6F7F9` page background, `#FFFFFF` cards, `#17202A` ink, `#667085` muted text, `#0E9384` primary teal, `#E4E7EC` borders, `16px` card radius, subtle shadow). Removed all `backdrop-filter`, aurora gradients, and heavy animations (tiny `<=150ms` background/opacity transitions only, honoring `prefers-reduced-motion`).
- **Q1 — Readable RTL meal segmented control, zero overlap:** Hid all legacy meal radio/label/tab hosts (including sibling `<label for="...">` and dedicated tab wrappers) so white legacy boxes no longer overlap the credit card. Rendered a crisp 3-segment control on `#EAECF0` track (`صبحانه` rightmost, `ناهار` middle, `شام` leftmost) with `#0E9384` active fill and white bold text.
- **Q2 — Clean single-line credit card:** Read display-only credit text from the sidebar or page credit `<fieldset>` before hiding redundant legacy credit boxes, rendering one unclipped white card directly below the top bar.
- **Q3 — Suppressed giant table header card:** Always hide `<thead>` and header `<tr>` rows (`display: none !important`) so column headers never render as an empty vertical card; show a small quiet select-all row only when the original select-all checkbox is enabled.
- **Q4 & Q5 — Real layout labels above fields & aligned stats:** Replaced pseudo-element overlays with real DOM label elements above `سلف` and `غذا` selects, inline beside `تعداد`, and above LTR-safe `کالری` and `مبلغ` stat tiles — zero bounding-box overlap and no duplicated values.
- **Q6 — Compact day cards, 24px checkboxes & readable status chips:** Rebuilt weekly day cards on a compact 4-row grid (`<= ~235px` tall) with `24px` checkboxes and clear text status chips (replacing mystery lock icons while preserving `disabled` states).
- **Q8 — Clear flow & light surfaces:** Restyled login, generic authenticated pages, slide-in drawer, light bottom nav, sticky save bar, and `index.html` (`نسخه ۰.۴.۰`) to match the simple light theme while preserving all WebForms postback, privacy, and toggle-off guarantees.

## 0.3.1 — 2026-12-31 (review fix)

- Credit chips now stay on one row (nowrap, equal-width) so they no longer wrap over the meal segmented control.

## 0.3.0 — 2026-12-31 (post-login chrome hiding, full-width layout & credit/drawer fixes)

### Fixed (from Galaxy A34 / Firefox Android post-login real-site evidence, P1–P8)
- **P1 — Legacy authenticated header hidden on all post-login pages:** Detect the Cullinan top banner inside `<form>` by live structural/content signals and hide it from page flow without touching main content.
- **P2 — Legacy sidebar hidden from page flow:** Detect the dark sidebar column via known-path menu anchors and hide it safely.
- **P3 & P4 — Full-width main content & first-class day cards:** Strip legacy white column backgrounds, floats, and fixed widths on authenticated layout wrappers.
- **P5 — Bottom spacing & clearance:** Increased body bottom padding and clearance between sticky save bar and bottom nav.
- **P6 — Credit display restored (display-only):** Read «اعتبار سلف» and «اعتبار رستوران» from DOM before hiding chrome.
- **P7 — Drawer user summary, live menu & logout:** Display-only user summary + live menu links + `__doPostBack` logout trigger.
- **P8 — Regression safety & fixtures:** Preserved login fixes and updated post-login fixtures.

## 0.2.1 — 2026-12-31 (review fixes)

- Centered captcha image on login; shortened bottom-nav labels (سبد / اعتبار) to avoid cramped wrapping.

## 0.2.0 — 2026-12-31 (real-device login fixes)

- Fixed B1–B7 login issues (hidden duplicate credentials, no hamburger on login, quiet announcements/footer, primary/secondary button hierarchy, error banner above login button, centered large captcha, duplicate label/placeholder cleanup).

## 0.1.2 — 2026-12-31 (login cleanup from real-device test)

- Cleaned up login page layout, inputs, and captcha presentation.

## 0.1.1 — 2026-12-31 (audit fixes on returned v0.1.0)

- Exact-path page detection, week switcher fixes, credit parsing, toggle-off restore, `tools/build.js`, and GitHub Pages install page.

## 0.1.0 — 2026-12-31

- Initial client-side RTL mobile skin for `https://self.jahromu.ac.ir/`.
