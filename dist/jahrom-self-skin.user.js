// ==UserScript==
// @name         Jahrom University Self-Service Mobile Skin
// @name:fa      پوسته موبایل سامانه تغذیه دانشگاه جهرم
// @namespace    https://self.jahromu.ac.ir/
// @version      0.1.2
// @description  Voluntary, per-student dark minimal RTL mobile skin for self.jahromu.ac.ir (client-side only, zero network).
// @description:fa پوسته موبایل تیره، ساده و راست‌به‌چپ برای سامانه تغذیه دانشگاه جهرم (کاملاً سمت کاربر و بدون درخواست شبکه).
// @homepageURL  https://github.com/AMIRChs/jahrom-self-skin
// @updateURL    https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @downloadURL  https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @match        https://self.jahromu.ac.ir/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  "use strict";
  window.__JSS_CSS__ = "/* ==========================================================================\n   Jahrom University Self-Service Mobile Skin (v0.1.2)\n   Scoped strictly under html.jss-active for instant, reversible toggle-off.\n   No external fonts, no CDN, no network requests.\n   Inspired by Open Props token structure, Modern CSS Reset (scoped),\n   Pico semantic form styling, and Bootstrap responsive card patterns.\n   ========================================================================== */\n\n/* Re-enable pill shown only when skin is toggled OFF */\n#jss-reopen-pill {\n  position: fixed;\n  inset-block-end: 16px;\n  inset-inline-end: 16px;\n  z-index: 2147483000;\n  min-height: 44px;\n  padding: 8px 16px;\n  border-radius: 999px;\n  border: 1px solid rgba(45, 212, 191, 0.45);\n  background: #0f1720;\n  color: #f3f6f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Tahoma, sans-serif;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n#jss-reopen-pill:focus-visible {\n  outline: 2px solid #2dd4bf;\n  outline-offset: 2px;\n}\n\n/* ==========================================================================\n   Design Tokens (scoped to html.jss-active)\n   ========================================================================== */\nhtml.jss-active {\n  --jss-bg: #0b0f14;\n  --jss-bg-elevated: #111822;\n  --jss-surface: rgba(255, 255, 255, 0.06);\n  --jss-surface-strong: rgba(255, 255, 255, 0.10);\n  --jss-surface-disabled: rgba(255, 255, 255, 0.03);\n  --jss-border: rgba(255, 255, 255, 0.10);\n  --jss-border-strong: rgba(255, 255, 255, 0.18);\n  --jss-text: #f3f6f9;\n  --jss-muted: #a7b3c0;\n  --jss-accent: #2dd4bf;\n  --jss-accent-soft: rgba(45, 212, 191, 0.16);\n  --jss-accent-ink: #042f2e;\n  --jss-danger: #fb7185;\n  --jss-danger-soft: rgba(251, 113, 133, 0.16);\n  --jss-radius-sm: 12px;\n  --jss-radius-md: 16px;\n  --jss-radius-lg: 20px;\n  --jss-radius-pill: 999px;\n  --jss-space-1: 4px;\n  --jss-space-2: 8px;\n  --jss-space-3: 12px;\n  --jss-space-4: 16px;\n  --jss-space-6: 24px;\n  --jss-tap: 48px;\n  --jss-font: system-ui, -apple-system, \"Segoe UI\", Tahoma, sans-serif;\n  --jss-topbar-h: 60px;\n  --jss-bottomnav-h: 68px;\n  --jss-sticky-save-h: 0px;\n  --jss-safe-bottom: env(safe-area-inset-bottom, 0px);\n  --jss-safe-top: env(safe-area-inset-top, 0px);\n  --jss-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\n\n  color-scheme: dark;\n  direction: rtl;\n  background-color: var(--jss-bg) !important;\n  overflow-x: clip;\n  -webkit-text-size-adjust: 100%;\n}\n\nhtml.jss-active.jss-has-sticky-save {\n  --jss-sticky-save-h: 72px;\n}\n\nhtml.jss-active.jss-page-login {\n  --jss-bottomnav-h: 0px;\n  --jss-sticky-save-h: 0px;\n}\n\n/* Credit chips add a second row to the fixed top bar; push content down. */\nhtml.jss-active:has(#jss-credit-strip:not(:empty)) body {\n  padding-block-start: calc(var(--jss-topbar-h) + var(--jss-safe-top) + var(--jss-space-3) + 38px) !important;\n}\n\n/* Scoped modern reset */\nhtml.jss-active *,\nhtml.jss-active *::before,\nhtml.jss-active *::after {\n  box-sizing: border-box;\n}\n\nhtml.jss-active body {\n  margin: 0 !important;\n  padding-block-start: calc(var(--jss-topbar-h) + var(--jss-safe-top) + var(--jss-space-3)) !important;\n  padding-block-end: calc(var(--jss-bottomnav-h) + var(--jss-sticky-save-h) + var(--jss-safe-bottom) + var(--jss-space-6)) !important;\n  padding-inline: var(--jss-space-3) !important;\n  min-height: 100vh;\n  max-width: 100vw;\n  overflow-x: clip !important;\n  background-color: var(--jss-bg) !important;\n  background-image:\n    radial-gradient(circle at 85% 0%, rgba(45, 212, 191, 0.11), transparent 46%),\n    radial-gradient(circle at 10% 25%, rgba(56, 189, 248, 0.06), transparent 42%) !important;\n  background-attachment: scroll !important;\n  color: var(--jss-text) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  line-height: 1.65 !important;\n  text-align: start;\n}\n\nhtml.jss-active.jss-reduce-effects body {\n  background-image: none !important;\n}\n\nhtml.jss-active img,\nhtml.jss-active svg,\nhtml.jss-active canvas {\n  max-width: 100%;\n  height: auto;\n}\n\nhtml.jss-active a {\n  color: var(--jss-accent);\n  text-decoration: none;\n}\n\nhtml.jss-active a:focus-visible,\nhtml.jss-active button:focus-visible,\nhtml.jss-active input:focus-visible,\nhtml.jss-active select:focus-visible,\nhtml.jss-active textarea:focus-visible,\nhtml.jss-active [tabindex]:focus-visible {\n  outline: 2px solid var(--jss-accent) !important;\n  outline-offset: 2px !important;\n}\n\n/* Hide legacy desktop chrome cleanly without deleting DOM nodes */\nhtml.jss-active [data-jss-hidden-chrome=\"1\"] {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  padding: 0 !important;\n  margin: -1px !important;\n  overflow: hidden !important;\n  clip: rect(0, 0, 0, 0) !important;\n  white-space: nowrap !important;\n  border: 0 !important;\n  pointer-events: none !important;\n  visibility: hidden !important;\n}\n\nhtml.jss-active .jss-visually-hidden-control {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  padding: 0 !important;\n  margin: -1px !important;\n  overflow: hidden !important;\n  clip: rect(0, 0, 0, 0) !important;\n  white-space: nowrap !important;\n  border: 0 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ==========================================================================\n   Shell: Top App Bar\n   ========================================================================== */\nhtml.jss-active #jss-topbar {\n  position: fixed;\n  inset-block-start: 0;\n  inset-inline: 0;\n  z-index: 9000;\n  padding-block-start: var(--jss-safe-top);\n  background: rgba(11, 15, 20, 0.86);\n  border-block-end: 1px solid var(--jss-border);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n}\n\nhtml.jss-active.jss-reduce-effects #jss-topbar {\n  background: #0e141c;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n\nhtml.jss-active .jss-topbar-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--jss-space-2);\n  min-height: var(--jss-topbar-h);\n  padding-inline: var(--jss-space-3);\n  max-width: 640px;\n  margin-inline: auto;\n}\n\nhtml.jss-active .jss-topbar-start {\n  display: flex;\n  align-items: center;\n  gap: var(--jss-space-2);\n  min-width: 0;\n  flex: 1;\n}\n\nhtml.jss-active .jss-topbar-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--jss-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\nhtml.jss-active .jss-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: var(--jss-tap);\n  min-height: var(--jss-tap);\n  padding: 0 var(--jss-space-2);\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-surface);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background-color 140ms var(--jss-ease), transform 120ms var(--jss-ease);\n}\n\nhtml.jss-active .jss-icon-btn:active {\n  transform: scale(0.97);\n}\n\nhtml.jss-active .jss-skin-toggle-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 12px;\n  border-radius: var(--jss-radius-pill);\n  border: 1px solid var(--jss-border-strong);\n  background: var(--jss-surface);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n\nhtml.jss-active .jss-credit-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 0 var(--jss-space-3) var(--jss-space-2);\n  max-width: 640px;\n  margin-inline: auto;\n}\n\nhtml.jss-active .jss-credit-strip:empty {\n  display: none;\n}\n\nhtml.jss-active .jss-credit-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 12px;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-accent-soft);\n  border: 1px solid rgba(45, 212, 191, 0.28);\n  color: var(--jss-text);\n  font-size: 12px;\n  font-weight: 600;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ==========================================================================\n   Shell: Bottom Navigation\n   ========================================================================== */\nhtml.jss-active #jss-bottomnav {\n  position: fixed;\n  inset-block-end: 0;\n  inset-inline: 0;\n  z-index: 9000;\n  padding-block-end: var(--jss-safe-bottom);\n  background: rgba(11, 15, 20, 0.90);\n  border-block-start: 1px solid var(--jss-border);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n}\n\nhtml.jss-active.jss-reduce-effects #jss-bottomnav {\n  background: #0e141c;\n  -webkit-backdrop-filter: none;\n  backdrop-filter: none;\n}\n\nhtml.jss-active .jss-bottomnav-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  max-width: 640px;\n  margin-inline: auto;\n  padding: 6px var(--jss-space-2);\n  gap: 4px;\n}\n\nhtml.jss-active .jss-nav-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  min-height: 54px;\n  padding: 6px 4px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--jss-muted);\n  font-family: var(--jss-font);\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: center;\n  line-height: 1.25;\n}\n\nhtml.jss-active .jss-nav-item[data-jss-current=\"1\"] {\n  background: var(--jss-accent-soft);\n  border-color: rgba(45, 212, 191, 0.28);\n  color: var(--jss-accent);\n}\n\nhtml.jss-active .jss-nav-item[disabled] {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\nhtml.jss-active .jss-nav-icon {\n  font-size: 17px;\n  line-height: 1;\n}\n\n/* ==========================================================================\n   Shell: Drawer\n   ========================================================================== */\nhtml.jss-active #jss-drawer-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 9200;\n  background: rgba(0, 0, 0, 0.62);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 180ms var(--jss-ease);\n}\n\nhtml.jss-active #jss-drawer-backdrop[data-jss-open=\"1\"] {\n  opacity: 1;\n  pointer-events: auto;\n}\n\nhtml.jss-active #jss-drawer {\n  position: fixed;\n  inset-block: 0;\n  inset-inline-start: 0;\n  z-index: 9300;\n  width: min(86vw, 340px);\n  background: var(--jss-bg-elevated);\n  border-inline-end: 1px solid var(--jss-border);\n  display: flex;\n  flex-direction: column;\n  transform: translateX(105%);\n  transition: transform 200ms var(--jss-ease);\n  padding-block-start: var(--jss-safe-top);\n  padding-block-end: var(--jss-safe-bottom);\n}\n\nhtml.jss-active #jss-drawer[data-jss-open=\"1\"] {\n  transform: translateX(0);\n}\n\nhtml.jss-active .jss-drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--jss-space-3) var(--jss-space-4);\n  border-block-end: 1px solid var(--jss-border);\n}\n\nhtml.jss-active .jss-drawer-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--jss-text);\n}\n\nhtml.jss-active .jss-drawer-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: var(--jss-space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-3);\n}\n\nhtml.jss-active .jss-drawer-group-title {\n  margin: var(--jss-space-2) var(--jss-space-2) var(--jss-space-1);\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--jss-muted);\n}\n\nhtml.jss-active .jss-drawer-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\nhtml.jss-active .jss-drawer-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  min-height: var(--jss-tap);\n  padding: 10px 14px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-surface);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 14px;\n  font-weight: 500;\n  text-align: start;\n  cursor: pointer;\n}\n\nhtml.jss-active .jss-drawer-row[data-jss-current=\"1\"] {\n  border-color: rgba(45, 212, 191, 0.45);\n  background: var(--jss-accent-soft);\n  color: var(--jss-accent);\n  font-weight: 700;\n}\n\nhtml.jss-active .jss-drawer-row-danger {\n  border-color: rgba(251, 113, 133, 0.35);\n  background: var(--jss-danger-soft);\n  color: var(--jss-danger);\n  font-weight: 600;\n}\n\nhtml.jss-active .jss-drawer-footer {\n  padding: var(--jss-space-3);\n  border-block-start: 1px solid var(--jss-border);\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-2);\n}\n\n/* ==========================================================================\n   Main Content Container & Generic Form / Card Layout\n   ========================================================================== */\nhtml.jss-active form {\n  max-width: 640px;\n  margin-inline: auto;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-3);\n}\n\nhtml.jss-active br {\n  display: none;\n}\n\nhtml.jss-active .jss-card,\nhtml.jss-active fieldset {\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.045));\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-lg) !important;\n  padding: var(--jss-space-4) !important;\n  margin: 0 !important;\n  width: 100%;\n  max-width: 100%;\n}\n\nhtml.jss-active.jss-reduce-effects .jss-card,\nhtml.jss-active.jss-reduce-effects fieldset {\n  background: #131b26;\n}\n\nhtml.jss-active legend {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--jss-text);\n  padding: 0 var(--jss-space-2);\n  margin-block-end: var(--jss-space-2);\n}\n\nhtml.jss-active label {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--jss-muted);\n  width: 100%;\n}\n\nhtml.jss-active label:has(input[type=\"radio\"]),\nhtml.jss-active label:has(input[type=\"checkbox\"]),\nhtml.jss-active label[data-jss-choice-row=\"1\"] {\n  flex-direction: row;\n  align-items: center;\n  gap: 12px;\n  min-height: var(--jss-tap);\n  padding: 10px 14px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-surface);\n  color: var(--jss-text);\n  font-weight: 500;\n  cursor: pointer;\n}\n\nhtml.jss-active input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]):not([type=\"image\"]),\nhtml.jss-active select,\nhtml.jss-active textarea {\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: var(--jss-tap) !important;\n  padding: 10px 14px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background-color: #0f1620 !important;\n  color: var(--jss-text) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  line-height: 1.4 !important;\n  appearance: none;\n  -webkit-appearance: none;\n}\n\nhtml.jss-active select {\n  background-image: linear-gradient(45deg, transparent 50%, var(--jss-muted) 50%),\n    linear-gradient(135deg, var(--jss-muted) 50%, transparent 50%);\n  background-position: 16px 50%, 11px 50%;\n  background-size: 5px 5px, 5px 5px;\n  background-repeat: no-repeat;\n  padding-inline-end: 34px !important;\n}\n\nhtml.jss-active textarea {\n  min-height: 96px !important;\n  resize: vertical;\n}\n\nhtml.jss-active input[type=\"checkbox\"],\nhtml.jss-active input[type=\"radio\"] {\n  width: 22px !important;\n  height: 22px !important;\n  min-width: 22px !important;\n  min-height: 22px !important;\n  accent-color: var(--jss-accent);\n  cursor: pointer;\n  margin: 0 !important;\n}\n\nhtml.jss-active input:disabled,\nhtml.jss-active select:disabled,\nhtml.jss-active textarea:disabled,\nhtml.jss-active button:disabled {\n  opacity: 0.48 !important;\n  cursor: not-allowed !important;\n}\n\nhtml.jss-active button:not([data-jss-injected-btn=\"1\"]),\nhtml.jss-active input[type=\"submit\"],\nhtml.jss-active input[type=\"button\"] {\n  width: 100%;\n  min-height: var(--jss-tap) !important;\n  padding: 12px 18px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid rgba(45, 212, 191, 0.35) !important;\n  background: var(--jss-accent) !important;\n  color: var(--jss-accent-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  cursor: pointer;\n}\n\n/* ==========================================================================\n   Login Page (v0.1.2: cleanup from real-device screenshot — legacy yellow\n   background + plate photo, full-width white banner, white-on-white\n   placeholder-only inputs, small captcha)\n   ========================================================================== */\nhtml.jss-active.jss-page-login form {\n  margin-block-start: var(--jss-space-3);\n  max-width: 440px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.04)) !important;\n  border: 1px solid var(--jss-border);\n  border-radius: var(--jss-radius-lg);\n  padding: var(--jss-space-4);\n  overflow: hidden;\n}\n\n/* Strip legacy yellow background / plate photo from every login container.\n   Inputs, buttons, links and the captcha image keep their own styling. */\nhtml.jss-active.jss-page-login body > div:not([data-jss-injected]),\nhtml.jss-active.jss-page-login body > section:not([data-jss-injected]),\nhtml.jss-active.jss-page-login body > header:not([data-jss-injected]),\nhtml.jss-active.jss-page-login body > footer:not([data-jss-injected]),\nhtml.jss-active.jss-page-login form div:not([data-jss-injected]),\nhtml.jss-active.jss-page-login form section:not([data-jss-injected]),\nhtml.jss-active.jss-page-login form table,\nhtml.jss-active.jss-page-login form tbody,\nhtml.jss-active.jss-page-login form tr,\nhtml.jss-active.jss-page-login form td,\nhtml.jss-active.jss-page-login form th,\nhtml.jss-active.jss-page-login form span:not([data-jss-injected]),\nhtml.jss-active.jss-page-login form p {\n  background-image: none !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  max-width: 100% !important;\n}\n\n/* Legacy layout tables stack as plain blocks. */\nhtml.jss-active.jss-page-login form table,\nhtml.jss-active.jss-page-login form tbody,\nhtml.jss-active.jss-page-login form tr,\nhtml.jss-active.jss-page-login form td,\nhtml.jss-active.jss-page-login form th {\n  display: block !important;\n  width: 100% !important;\n  padding: 0 !important;\n  border: 0 !important;\n  float: none !important;\n}\n\nhtml.jss-active.jss-page-login form > *,\nhtml.jss-active.jss-page-login form div:not([data-jss-injected]) {\n  float: none !important;\n  width: auto;\n  max-width: 100% !important;\n}\n\n/* Decorative/banner images identified by JS (everything except captcha). */\nhtml.jss-active.jss-page-login [data-jss-login-decor=\"1\"] {\n  display: none !important;\n}\n\nhtml.jss-active.jss-page-login form h1,\nhtml.jss-active.jss-page-login form h2,\nhtml.jss-active.jss-page-login form h3 {\n  color: var(--jss-text) !important;\n  text-align: center;\n}\n\nhtml.jss-active.jss-page-login form label {\n  color: var(--jss-muted) !important;\n}\n\n/* Injected field labels (placeholder-only legacy inputs). */\nhtml.jss-active.jss-page-login .jss-login-label {\n  display: block;\n  margin-block: var(--jss-space-2) 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--jss-muted);\n  text-align: start;\n}\n\n/* Dark, readable inputs — stronger than legacy white-on-white rules. */\nhtml.jss-active.jss-page-login body form input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]):not([type=\"image\"]) {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 52px !important;\n  margin-inline: 0 !important;\n  padding: 12px 14px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background: #0f1620 !important;\n  background-color: #0f1620 !important;\n  background-image: none !important;\n  color: var(--jss-text) !important;\n  -webkit-text-fill-color: var(--jss-text) !important;\n  caret-color: var(--jss-accent) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.4 !important;\n  text-align: start !important;\n  box-shadow: none !important;\n  appearance: none;\n  -webkit-appearance: none;\n}\n\nhtml.jss-active.jss-page-login body form input::placeholder {\n  color: #8fa0b3 !important;\n  -webkit-text-fill-color: #8fa0b3 !important;\n  opacity: 1 !important;\n}\nhtml.jss-active.jss-page-login body form input::-webkit-input-placeholder {\n  color: #8fa0b3 !important;\n  -webkit-text-fill-color: #8fa0b3 !important;\n  opacity: 1 !important;\n}\nhtml.jss-active.jss-page-login body form input::-moz-placeholder {\n  color: #8fa0b3 !important;\n  opacity: 1 !important;\n}\nhtml.jss-active.jss-page-login body form input:-ms-input-placeholder {\n  color: #8fa0b3 !important;\n  opacity: 1 !important;\n}\n\nhtml.jss-active.jss-page-login body form input:focus {\n  border-color: var(--jss-accent) !important;\n  outline: 2px solid rgba(45, 212, 191, 0.45) !important;\n  outline-offset: 1px !important;\n}\n\nhtml.jss-active.jss-page-login body form input:-webkit-autofill {\n  -webkit-box-shadow: 0 0 0 1000px #0f1620 inset !important;\n  -webkit-text-fill-color: var(--jss-text) !important;\n  caret-color: var(--jss-accent) !important;\n}\n\n/* Captcha: big, light-backed, centered, directly above its input. */\nhtml.jss-active.jss-page-login [data-jss-captcha-box=\"1\"] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: var(--jss-space-2);\n  width: 100%;\n  padding: var(--jss-space-2) 0 0;\n  background: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  color: var(--jss-text);\n  text-align: center;\n}\n\nhtml.jss-active.jss-page-login img[data-jss-captcha-img=\"1\"] {\n  display: block !important;\n  width: min(220px, 82vw) !important;\n  min-width: min(180px, 82vw) !important;\n  max-width: 100% !important;\n  height: auto !important;\n  margin-inline: auto !important;\n  padding: 8px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background: #ffffff !important;\n  background-color: #ffffff !important;\n  object-fit: contain;\n}\n\nhtml.jss-active.jss-page-login a:has(> img[data-jss-captcha-img=\"1\"]),\nhtml.jss-active.jss-page-login button:has(> img[data-jss-captcha-img=\"1\"]) {\n  display: block !important;\n  width: fit-content !important;\n  max-width: 100% !important;\n  min-height: 48px;\n  margin-inline: auto !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  cursor: pointer;\n}\n\nhtml.jss-active.jss-page-login form button:not([data-jss-injected-btn=\"1\"]),\nhtml.jss-active.jss-page-login form input[type=\"submit\"],\nhtml.jss-active.jss-page-login form input[type=\"button\"] {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 52px !important;\n  margin-inline: 0 !important;\n}\n\nhtml.jss-active.jss-page-login form a:not(:has(> img[data-jss-captcha-img=\"1\"])) {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: var(--jss-tap);\n  width: 100%;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-surface) !important;\n  background-image: none !important;\n  color: var(--jss-text);\n  font-weight: 600;\n}\n\n/* ==========================================================================\n   Weekly Reservation: Meal Segmented Control, Week Switcher, Day Cards, Save Bar\n   ========================================================================== */\nhtml.jss-active #jss-meal-seg {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 6px;\n  padding: 6px;\n  border-radius: var(--jss-radius-md);\n  background: var(--jss-surface);\n  border: 1px solid var(--jss-border);\n  direction: rtl;\n}\n\nhtml.jss-active .jss-meal-btn {\n  min-height: var(--jss-tap);\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--jss-muted);\n  font-family: var(--jss-font);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background-color 140ms var(--jss-ease), color 140ms var(--jss-ease);\n}\n\nhtml.jss-active .jss-meal-btn[aria-pressed=\"true\"] {\n  background: var(--jss-accent);\n  color: var(--jss-accent-ink);\n}\n\nhtml.jss-active #jss-week-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--jss-space-2);\n  padding: 6px;\n  border-radius: var(--jss-radius-md);\n  background: var(--jss-surface);\n  border: 1px solid var(--jss-border);\n}\n\nhtml.jss-active .jss-week-label {\n  flex: 1;\n  text-align: center;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--jss-text);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\nhtml.jss-active .jss-week-btn {\n  min-width: var(--jss-tap);\n  min-height: var(--jss-tap);\n  padding: 0 12px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-surface-strong);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n\n/* Sticky Save Bar above bottom nav */\nhtml.jss-active #jss-sticky-save {\n  position: fixed;\n  inset-block-end: calc(var(--jss-bottomnav-h) + var(--jss-safe-bottom));\n  inset-inline: 0;\n  z-index: 8900;\n  padding: var(--jss-space-2) var(--jss-space-3);\n  background: rgba(11, 15, 20, 0.92);\n  border-block-start: 1px solid var(--jss-border);\n}\n\nhtml.jss-active .jss-sticky-save-inner {\n  max-width: 640px;\n  margin-inline: auto;\n}\n\nhtml.jss-active #jss-sticky-save-btn {\n  width: 100%;\n  min-height: 50px;\n  border-radius: var(--jss-radius-md);\n  border: 0;\n  background: var(--jss-accent);\n  color: var(--jss-accent-ink);\n  font-family: var(--jss-font);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n}\n\nhtml.jss-active #jss-sticky-save-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n/* ==========================================================================\n   Tables -> Responsive Cards (zero DOM node cloning!)\n   ========================================================================== */\nhtml.jss-active table[data-jss-cardified=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  border: 0 !important;\n  background: transparent !important;\n  border-collapse: separate !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] thead {\n  display: none !important;\n}\n\n/* Keep header controls (e.g. select-all checkbox) reachable. */\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead {\n  display: block !important;\n  margin-block-end: var(--jss-space-2);\n}\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead > tr {\n  display: flex !important;\n  align-items: center;\n  gap: var(--jss-space-2);\n  padding: 8px var(--jss-space-4);\n  border-radius: var(--jss-radius-md);\n  border: 1px dashed var(--jss-border-strong);\n  background: var(--jss-surface);\n  color: var(--jss-muted);\n  font-size: 12px;\n}\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead th {\n  border: 0 !important;\n  background: transparent !important;\n  color: var(--jss-muted) !important;\n  padding: 2px !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: var(--jss-space-3) !important;\n  width: 100% !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: var(--jss-space-2) !important;\n  padding: var(--jss-space-4) !important;\n  border-radius: var(--jss-radius-lg) !important;\n  border: 1px solid var(--jss-border) !important;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.04)) !important;\n  width: 100% !important;\n  max-width: 100% !important;\n}\n\nhtml.jss-active.jss-reduce-effects table[data-jss-cardified=\"1\"] tbody > tr {\n  background: #131b26 !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-disabled=\"1\"] {\n  background: var(--jss-surface-disabled) !important;\n  border-color: rgba(255, 255, 255, 0.06) !important;\n  opacity: 0.65;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-checked=\"1\"] {\n  border-color: rgba(45, 212, 191, 0.55) !important;\n  box-shadow: 0 0 0 1px rgba(45, 212, 191, 0.25);\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-day-card=\"1\"]:not([data-jss-disabled=\"1\"]) {\n  cursor: pointer;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: var(--jss-space-3) !important;\n  padding: 4px 0 !important;\n  border: 0 !important;\n  border-block-end: 1px solid rgba(255, 255, 255, 0.05) !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  color: var(--jss-text) !important;\n  background: transparent !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td:last-child {\n  border-block-end: 0 !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-label]::before {\n  content: attr(data-jss-label);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--jss-muted);\n  flex-shrink: 0;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td:has(select),\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-has-select=\"1\"] {\n  flex-direction: column !important;\n  align-items: stretch !important;\n  gap: 6px !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-col=\"day\"] {\n  font-size: 16px !important;\n  font-weight: 800 !important;\n  color: var(--jss-accent) !important;\n}\n\n/* Empty grid message always visible */\nhtml.jss-active .empty-grid,\nhtml.jss-active [data-jss-empty-state=\"1\"] {\n  display: block !important;\n  visibility: visible !important;\n  opacity: 1 !important;\n  padding: var(--jss-space-4) !important;\n  border-radius: var(--jss-radius-md) !important;\n  border: 1px dashed var(--jss-border-strong) !important;\n  background: var(--jss-surface) !important;\n  color: var(--jss-muted) !important;\n  text-align: center !important;\n  font-size: 14px !important;\n  margin: var(--jss-space-2) 0 !important;\n}\n\n/* ==========================================================================\n   Toasts (lifted cleanly above bottom nav & sticky save bar)\n   ========================================================================== */\nhtml.jss-active [data-jss-toast=\"1\"] {\n  position: fixed !important;\n  inset-block-end: calc(var(--jss-bottomnav-h) + var(--jss-sticky-save-h) + var(--jss-safe-bottom) + 12px) !important;\n  inset-inline: var(--jss-space-3) !important;\n  max-width: 616px !important;\n  margin-inline: auto !important;\n  z-index: 9500 !important;\n  padding: 12px 16px !important;\n  border-radius: var(--jss-radius-md) !important;\n  background: #13222d !important;\n  border: 1px solid rgba(45, 212, 191, 0.45) !important;\n  color: var(--jss-text) !important;\n  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  min-height: 44px;\n}\n\nhtml.jss-active [data-jss-toast=\"1\"][data-jss-toast-type=\"error\"] {\n  background: #2b131b !important;\n  border-color: rgba(251, 113, 133, 0.55) !important;\n  color: #ffe4e6 !important;\n}\n\n/* ==========================================================================\n   Reduced Motion\n   ========================================================================== */\n@media (prefers-reduced-motion: reduce) {\n  html.jss-active *,\n  html.jss-active *::before,\n  html.jss-active *::after {\n    transition-duration: 0.01ms !important;\n    animation-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\nhtml.jss-active.jss-reduce-effects *,\nhtml.jss-active.jss-reduce-effects *::before,\nhtml.jss-active.jss-reduce-effects *::after {\n  transition-duration: 0.01ms !important;\n  animation-duration: 0.01ms !important;\n}\n";
})();

/* ==========================================================================
   Jahrom University Self-Service Mobile Skin (v0.1.2)
   Pure client-side, zero-network, WebForms-safe, idempotent & reversible.
   Never reads password, captcha, or Plain-named fields.
   Never logs, stores, or transmits personal data, balances, or IDs.
   ========================================================================== */
(function (root) {
  "use strict";

  var VERSION = "0.1.2";
  var STORAGE_ENABLED = "jss_v01_enabled";
  var STORAGE_REDUCE = "jss_v01_reduce_effects";

  var isApplying = false;
  var observer = null;
  var debounceTimer = null;
  var savedViewportContent = null;
  var keydownBound = false;

  // --------------------------------------------------------------------------
  // Safe localStorage helpers (settings booleans ONLY; zero personal data)
  // --------------------------------------------------------------------------
  function readPref(key, fallback) {
    try {
      var val = root.localStorage && root.localStorage.getItem(key);
      if (val === "1") return true;
      if (val === "0") return false;
    } catch (_e) {
      // Ignore storage access errors
    }
    return fallback;
  }

  function writePref(key, boolVal) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(key, boolVal ? "1" : "0");
      }
    } catch (_e) {
      // Ignore storage access errors
    }
  }

  // --------------------------------------------------------------------------
  // Utility helpers
  // --------------------------------------------------------------------------
  function normText(el) {
    if (!el || !el.textContent) return "";
    return el.textContent.replace(/\s+/g, " ").trim();
  }

  function getButtonLabel(el) {
    if (!el) return "";
    var tag = (el.tagName || "").toUpperCase();
    if (tag === "INPUT") {
      var t = (el.type || "").toLowerCase();
      if (t === "submit" || t === "button") {
        return (el.value || "").replace(/\s+/g, " ").trim();
      }
      return "";
    }
    return normText(el);
  }

  function isInjected(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.getAttribute && node.getAttribute("data-jss-injected") === "1") return true;
    return !!(node.closest && node.closest('[data-jss-injected="1"]'));
  }

  function createEl(tag, attrs, text) {
    var el = document.createElement(tag);
    el.setAttribute("data-jss-injected", "1");
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (attrs[k] !== null && attrs[k] !== undefined) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (text !== undefined && text !== null) {
      el.textContent = text;
    }
    return el;
  }

  // --------------------------------------------------------------------------
  // Style & Viewport management
  // --------------------------------------------------------------------------
  function injectStyle() {
    if (typeof root.__JSS_CSS__ !== "string" || !root.__JSS_CSS__) return;
    if (document.getElementById("jss-style")) return;
    var style = createEl("style", { id: "jss-style" });
    style.textContent = root.__JSS_CSS__;
    (document.head || document.documentElement).appendChild(style);
  }

  function ensureViewport() {
    var head = document.head || document.documentElement;
    if (!head) return;
    var existing = document.querySelector('meta[name="viewport"]');
    if (!existing) {
      var meta = createEl("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover"
      });
      head.appendChild(meta);
    } else if (!existing.getAttribute("data-jss-injected")) {
      var content = existing.getAttribute("content") || "";
      if (content.indexOf("width=device-width") === -1) {
        if (savedViewportContent === null) {
          savedViewportContent = content;
        }
        existing.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover");
      }
    }
  }

  function restoreViewport() {
    var existing = document.querySelector('meta[name="viewport"]');
    if (existing && savedViewportContent !== null && !existing.getAttribute("data-jss-injected")) {
      existing.setAttribute("content", savedViewportContent);
      savedViewportContent = null;
    }
  }

  // --------------------------------------------------------------------------
  // Page Fingerprinting (path + Persian labels + DOM structure)
  // --------------------------------------------------------------------------
  function detectPageType() {
    var path = "";
    try {
      path = (root.location && root.location.pathname ? root.location.pathname : "").toLowerCase();
    } catch (_e) {
      path = "";
    }

    var hasPassword = !!document.querySelector('input[type="password"]');
    var hasMenu = !!findMenuLinks().length;
    var hasPlainPass = !!document.querySelector('input[name*="Plain" i], input[id*="Plain" i]');

    // Exact verified paths win over structural fingerprints: the basket-sell
    // and daily-sale pages also contain a صبحانه/ناهار/شام select, so a
    // structure-first check mis-detects them as weekly reservation.
    if (path.indexOf("/login.aspx") !== -1 || path === "/" || path === "") {
      if (hasPassword || path.indexOf("login") !== -1) return "login";
    }
    if (path.indexOf("/reservation/reservation.aspx") !== -1) return "weekly-reservation";
    if (path.indexOf("/reservation/dailyreservation.aspx") !== -1) return "daily-sale";
    if (path.indexOf("/reservation/forgotreceipt.aspx") !== -1) return "forgot-receipt";
    if (path.indexOf("/foodbasket/") !== -1) return "food-basket";
    if (path.indexOf("/epay/epay_payment.aspx") !== -1) return "increase-credit";
    if (path.indexOf("/mycullinan/changepassword.aspx") !== -1) return "change-password";
    if (path.indexOf("/mycullinan/mytransaction.aspx") !== -1) return "transactions";
    if (path.indexOf("/mycullinan/myepaylist.aspx") !== -1) return "epay-list";
    if (path.indexOf("/mycullinan/mymessage.aspx") !== -1) return "messages";
    if (path.indexOf("/mycullinan/myprofile.aspx") !== -1) return "profile";
    if (path.indexOf("/survey/") !== -1) return "survey";

    // Fallbacks for unknown paths only.
    if (hasPassword && !hasMenu && !hasPlainPass) return "login";
    if (hasPlainPass) return "change-password";
    if (hasWeeklyReservationStructure()) return "weekly-reservation";
    return "generic";
  }

  function hasWeeklyReservationStructure() {
    if (findMealControl()) return true;
    var tables = document.querySelectorAll("table");
    for (var i = 0; i < tables.length; i++) {
      if (isInjected(tables[i])) continue;
      var tText = normText(tables[i]);
      if (tText.indexOf("شنبه") !== -1 && tText.indexOf("سلف") !== -1) {
        return true;
      }
    }
    return false;
  }

  function detectPageTitle(pageType) {
    var heading = document.querySelector("h1:not([data-jss-injected]), h2:not([data-jss-injected])");
    if (heading && !isInjected(heading)) {
      var hText = normText(heading);
      if (hText && hText.length <= 60) return hText;
    }
    var map = {
      "login": "ورود به سامانه تغذیه",
      "weekly-reservation": "رزرو هفتگی غذا",
      "profile": "پروفایل من",
      "transactions": "تراکنش‌های من",
      "epay-list": "پرداخت‌های اینترنتی",
      "messages": "پیام‌های من",
      "change-password": "تغییر گذرواژه و تماس",
      "forgot-receipt": "دریافت کد فراموشی",
      "daily-sale": "خرید روزفروش",
      "food-basket": "سبد غذایی",
      "increase-credit": "افزایش اعتبار اینترنتی",
      "survey": "نظرسنجی",
      "generic": "سامانه تغذیه دانشگاه جهرم"
    };
    var docTitle = (document.title || "").replace(/\s*[-—]\s*fixture\s*$/i, "").trim();
    if (docTitle && docTitle !== "کالینان" && docTitle.length <= 45) {
      return docTitle;
    }
    return map[pageType] || "سامانه تغذیه دانشگاه جهرم";
  }

  // --------------------------------------------------------------------------
  // Live Menu Discovery (never fabricate URLs; always trigger original nodes)
  // --------------------------------------------------------------------------
  function findMenuContainers() {
    var candidates = document.querySelectorAll(
      'nav:not([data-jss-injected]), .accordion:not([data-jss-injected]), [role="tabpanel"]:not([data-jss-injected]), aside:not([data-jss-injected]), [id*="menu" i]:not([data-jss-injected]), [class*="sidebar" i]:not([data-jss-injected])'
    );
    var out = [];
    for (var i = 0; i < candidates.length; i++) {
      if (!isInjected(candidates[i])) out.push(candidates[i]);
    }
    return out;
  }

  function findMenuLinks() {
    var containers = findMenuContainers();
    var links = [];
    var seen = [];
    for (var i = 0; i < containers.length; i++) {
      var anchors = containers[i].querySelectorAll("a");
      for (var j = 0; j < anchors.length; j++) {
        var a = anchors[j];
        if (isInjected(a)) continue;
        var label = normText(a);
        if (!label || label === "خروج") continue;
        if (seen.indexOf(a) === -1) {
          seen.push(a);
          links.push(a);
        }
      }
    }
    if (links.length < 3) {
      // Fallback: live sidebar markup is unknown (may be plain <div>s), so
      // also collect anchors pointing at the verified page paths anywhere.
      var known = /\/(mycullinan|reservation|foodbasket|epay|survey)\/[^?#]*\.aspx/i;
      var all = document.querySelectorAll("a[href]");
      for (var k = 0; k < all.length; k++) {
        var cand = all[k];
        if (isInjected(cand)) continue;
        var lbl = normText(cand);
        if (!lbl || lbl === "خروج") continue;
        if (known.test(cand.getAttribute("href") || "") && seen.indexOf(cand) === -1) {
          seen.push(cand);
          links.push(cand);
        }
      }
    }
    return links;
  }

  function findLogoutControl() {
    var all = document.querySelectorAll("a, button, input[type='submit'], input[type='button']");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (isInjected(el)) continue;
      var href = (el.getAttribute("href") || "").toLowerCase();
      var onclick = (el.getAttribute("onclick") || "").toLowerCase();
      var label = getButtonLabel(el);
      if (href.indexOf("logout") !== -1 || onclick.indexOf("logout") !== -1 || label === "خروج") {
        return el;
      }
    }
    return null;
  }

  function findCreditTexts() {
    // Display-only: amounts already visible in the sidebar/header DOM.
    // Digit-anchored match so the chip can never swallow following labels
    // (name / ID / next credit) the way a greedy text match would.
    var results = [];
    var sources = document.querySelectorAll(
      'header:not([data-jss-injected]), aside:not([data-jss-injected]), [class*="sidebar" i]:not([data-jss-injected]), [id*="sidebar" i]:not([data-jss-injected]), [class*="credit" i]:not([data-jss-injected])'
    );
    var patterns = [
      /اعتبار\s+سلف\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|تومان)?(?=\s|$)/,
      /اعتبار\s+رستوران\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|تومان)?(?=\s|$)/
    ];
    var labels = ["اعتبار سلف", "اعتبار رستوران"];
    for (var p = 0; p < patterns.length; p++) {
      for (var i = 0; i < sources.length; i++) {
        if (isInjected(sources[i])) continue;
        var m = normText(sources[i]).match(patterns[p]);
        if (m) {
          var chip = labels[p] + ": " + m[1].replace(/\s+/g, " ").trim() + (m[2] ? " " + m[2] : "");
          if (results.indexOf(chip) === -1) results.push(chip);
          break;
        }
      }
    }
    return results.slice(0, 2);
  }

  function matchNavLink(links, pathHints, textHints) {
    var i, j, a, href, txt;
    for (i = 0; i < links.length; i++) {
      a = links[i];
      href = (a.getAttribute("href") || "").toLowerCase();
      for (j = 0; j < pathHints.length; j++) {
        if (href.indexOf(pathHints[j]) !== -1) return a;
      }
    }
    for (i = 0; i < links.length; i++) {
      a = links[i];
      txt = normText(a);
      for (j = 0; j < textHints.length; j++) {
        if (txt.indexOf(textHints[j]) !== -1) return a;
      }
    }
    return null;
  }

  function triggerOriginalLink(el) {
    if (!el) return;
    try {
      // WebForms postback links (e.g. logout) use javascript:__doPostBack.
      // Call the site's own __doPostBack with the exact parsed target/arg;
      // this also works when the original control is in hidden chrome.
      var href = el.getAttribute && (el.getAttribute("href") || "");
      var m = href.match(/^javascript:\s*__doPostBack\(\s*'([^']*)'\s*,\s*'([^']*)'\s*\)/);
      if (m && typeof root.__doPostBack === "function") {
        root.__doPostBack(m[1], m[2]);
        return;
      }
      el.click();
    } catch (_e) {
      // Fail soft
    }
  }

  // --------------------------------------------------------------------------
  // Shell: Top App Bar, Bottom Nav, Drawer
  // --------------------------------------------------------------------------
  function hideLegacyChrome(pageType) {
    if (pageType === "login") return;
    var headers = document.querySelectorAll("body > header:not([data-jss-injected])");
    for (var i = 0; i < headers.length; i++) {
      headers[i].setAttribute("data-jss-hidden-chrome", "1");
    }
    var navs = document.querySelectorAll("nav.accordion:not([data-jss-injected]), body > nav:not([data-jss-injected])");
    for (var j = 0; j < navs.length; j++) {
      navs[j].setAttribute("data-jss-hidden-chrome", "1");
    }
    // Live sidebar is likely a plain <div> (exact classes unknown). Hide a
    // sidebar-like container only when it clearly is chrome: it holds >=3
    // live menu links and no table and no form input other than logout.
    var containers = findMenuContainers();
    for (var c = 0; c < containers.length; c++) {
      var el = containers[c];
      if (el.getAttribute("data-jss-hidden-chrome") === "1") continue;
      var tag = (el.tagName || "").toUpperCase();
      var hint = ((el.className || "") + " " + (el.id || "")).toLowerCase();
      var chromeLike = tag === "ASIDE" || tag === "NAV" || tag === "HEADER" ||
        hint.indexOf("sidebar") !== -1 || hint.indexOf("side-bar") !== -1 ||
        hint.indexOf("accordion") !== -1;
      if (!chromeLike) continue;
      if (el.querySelector("table")) continue;
      var inputs = el.querySelectorAll("input, select, textarea");
      var hasFormInput = false;
      for (var n = 0; n < inputs.length; n++) {
        var t = (inputs[n].type || "").toLowerCase();
        if (t !== "hidden" && t !== "submit" && t !== "button") { hasFormInput = true; break; }
      }
      if (hasFormInput) continue;
      var menuAnchors = 0;
      var anchors = el.querySelectorAll("a");
      for (var a = 0; a < anchors.length; a++) {
        if (!isInjected(anchors[a]) && normText(anchors[a]) && normText(anchors[a]) !== "خروج") menuAnchors++;
      }
      if (menuAnchors >= 3) el.setAttribute("data-jss-hidden-chrome", "1");
    }
  }

  function buildOrUpdateTopBar(pageType) {
    var existing = document.getElementById("jss-topbar");
    var titleText = detectPageTitle(pageType);
    var credits = pageType === "login" ? [] : findCreditTexts();

    if (!existing) {
      existing = createEl("header", { id: "jss-topbar", role: "banner" });

      var row = createEl("div", { class: "jss-topbar-row" });
      var start = createEl("div", { class: "jss-topbar-start" });

      if (pageType !== "login") {
        var menuBtn = createEl("button", {
          id: "jss-menu-btn",
          type: "button",
          class: "jss-icon-btn",
          "data-jss-injected-btn": "1",
          "aria-label": "باز کردن منو",
          "aria-controls": "jss-drawer",
          "aria-expanded": "false"
        }, "☰");
        menuBtn.addEventListener("click", function () {
          openDrawer();
        });
        start.appendChild(menuBtn);
      }

      var titleEl = createEl("h1", { id: "jss-topbar-title", class: "jss-topbar-title" }, titleText);
      start.appendChild(titleEl);
      row.appendChild(start);

      var toggleBtn = createEl("button", {
        id: "jss-skin-off-btn",
        type: "button",
        class: "jss-skin-toggle-btn",
        "data-jss-injected-btn": "1",
        "aria-label": "خاموش کردن پوسته موبایل"
      }, "پوسته: روشن");
      toggleBtn.addEventListener("click", function () {
        disableSkin();
      });
      row.appendChild(toggleBtn);
      existing.appendChild(row);

      var creditStrip = createEl("div", { id: "jss-credit-strip", class: "jss-credit-strip" });
      existing.appendChild(creditStrip);

      document.body.insertBefore(existing, document.body.firstChild);
    }

    var titleNode = document.getElementById("jss-topbar-title");
    if (titleNode && titleNode.textContent !== titleText) {
      titleNode.textContent = titleText;
    }

    var strip = document.getElementById("jss-credit-strip");
    if (strip) {
      var prevKey = strip.getAttribute("data-jss-credit-key") || "";
      var nextKey = credits.join("||");
      if (prevKey !== nextKey) {
        strip.setAttribute("data-jss-credit-key", nextKey);
        strip.textContent = "";
        for (var i = 0; i < credits.length; i++) {
          strip.appendChild(createEl("span", { class: "jss-credit-chip" }, credits[i]));
        }
      }
    }
  }

  function buildOrUpdateBottomNav(pageType) {
    var existing = document.getElementById("jss-bottomnav");
    if (pageType === "login") {
      if (existing) existing.remove();
      return;
    }

    var links = findMenuLinks();
    var reserveLink = matchNavLink(links, ["/reservation/reservation.aspx"], ["رزرو", "خرید هفتگی"]);
    var dailyBasketLink = matchNavLink(links, ["/reservation/dailyreservation.aspx", "/foodbasket/"], ["روزفروش", "سبد غذایی", "سبد"]);
    var creditLink = matchNavLink(links, ["/epay/epay_payment.aspx"], ["افزایش اعتبار", "پرداخت اینترنتی"]);

    if (!existing) {
      existing = createEl("nav", {
        id: "jss-bottomnav",
        "aria-label": "ناوبری پایین"
      });
      var grid = createEl("div", { class: "jss-bottomnav-grid" });

      var items = [
        { id: "jss-nav-reserve", label: "رزرو", icon: "🍽️", key: "reserve" },
        { id: "jss-nav-daily", label: "روزفروش/سبد", icon: "🛒", key: "daily" },
        { id: "jss-nav-credit", label: "اعتبار/پرداخت", icon: "💳", key: "credit" },
        { id: "jss-nav-more", label: "بیشتر", icon: "⋯", key: "more" }
      ];

      for (var i = 0; i < items.length; i++) {
        (function (item) {
          var btn = createEl("button", {
            id: item.id,
            type: "button",
            class: "jss-nav-item",
            "data-jss-injected-btn": "1",
            "data-jss-nav-key": item.key
          });
          btn.appendChild(createEl("span", { class: "jss-nav-icon", "aria-hidden": "true" }, item.icon));
          btn.appendChild(createEl("span", {}, item.label));
          btn.addEventListener("click", function () {
            if (item.key === "more") {
              openDrawer();
              return;
            }
            var liveLinks = findMenuLinks();
            var target = null;
            if (item.key === "reserve") {
              target = matchNavLink(liveLinks, ["/reservation/reservation.aspx"], ["رزرو", "خرید هفتگی"]);
            } else if (item.key === "daily") {
              target = matchNavLink(liveLinks, ["/reservation/dailyreservation.aspx", "/foodbasket/"], ["روزفروش", "سبد غذایی", "سبد"]);
            } else if (item.key === "credit") {
              target = matchNavLink(liveLinks, ["/epay/epay_payment.aspx"], ["افزایش اعتبار", "پرداخت اینترنتی"]);
            }
            if (target) {
              triggerOriginalLink(target);
            } else {
              openDrawer();
            }
          });
          grid.appendChild(btn);
        })(items[i]);
      }

      existing.appendChild(grid);
      document.body.appendChild(existing);
    }

    // Update active state & resolved href metadata
    var mapState = [
      { id: "jss-nav-reserve", active: pageType === "weekly-reservation", link: reserveLink },
      { id: "jss-nav-daily", active: pageType === "daily-sale" || pageType === "food-basket", link: dailyBasketLink },
      { id: "jss-nav-credit", active: pageType === "increase-credit" || pageType === "transactions" || pageType === "epay-list", link: creditLink }
    ];
    for (var s = 0; s < mapState.length; s++) {
      var btnEl = document.getElementById(mapState[s].id);
      if (!btnEl) continue;
      btnEl.setAttribute("data-jss-current", mapState[s].active ? "1" : "0");
      if (mapState[s].link) {
        btnEl.setAttribute("data-jss-resolved-href", mapState[s].link.getAttribute("href") || "");
      }
    }
  }

  function buildOrUpdateDrawer(pageType) {
    var backdrop = document.getElementById("jss-drawer-backdrop");
    var drawer = document.getElementById("jss-drawer");
    if (pageType === "login") {
      if (backdrop) backdrop.remove();
      if (drawer) drawer.remove();
      return;
    }

    if (!backdrop) {
      backdrop = createEl("div", { id: "jss-drawer-backdrop", "data-jss-open": "0" });
      backdrop.addEventListener("click", closeDrawer);
      document.body.appendChild(backdrop);
    }

    if (!drawer) {
      drawer = createEl("aside", {
        id: "jss-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "منوی سامانه",
        "data-jss-open": "0"
      });

      var header = createEl("div", { class: "jss-drawer-header" });
      header.appendChild(createEl("h2", { class: "jss-drawer-title" }, "منوی سامانه"));
      var closeBtn = createEl("button", {
        id: "jss-drawer-close",
        type: "button",
        class: "jss-icon-btn",
        "data-jss-injected-btn": "1",
        "aria-label": "بستن منو"
      }, "✕");
      closeBtn.addEventListener("click", closeDrawer);
      header.appendChild(closeBtn);
      drawer.appendChild(header);

      var body = createEl("div", { id: "jss-drawer-body", class: "jss-drawer-body" });
      drawer.appendChild(body);

      var footer = createEl("div", { id: "jss-drawer-footer", class: "jss-drawer-footer" });

      var reduceBtn = createEl("button", {
        id: "jss-reduce-effects-btn",
        type: "button",
        class: "jss-drawer-row",
        "data-jss-injected-btn": "1"
      });
      reduceBtn.addEventListener("click", function () {
        var next = !document.documentElement.classList.contains("jss-reduce-effects");
        setReduceEffects(next);
      });
      footer.appendChild(reduceBtn);

      var offBtn = createEl("button", {
        id: "jss-drawer-off-btn",
        type: "button",
        class: "jss-drawer-row",
        "data-jss-injected-btn": "1"
      }, "بازگشت به نمای اصلی سایت");
      offBtn.addEventListener("click", function () {
        closeDrawer();
        disableSkin();
      });
      footer.appendChild(offBtn);

      var logoutBtn = createEl("button", {
        id: "jss-drawer-logout-btn",
        type: "button",
        class: "jss-drawer-row jss-drawer-row-danger",
        "data-jss-injected-btn": "1"
      }, "خروج از حساب");
      logoutBtn.addEventListener("click", function () {
        closeDrawer();
        var origLogout = findLogoutControl();
        if (origLogout) {
          triggerOriginalLink(origLogout);
        }
      });
      footer.appendChild(logoutBtn);

      drawer.appendChild(footer);
      document.body.appendChild(drawer);
    }

    // Sync reduce-effects label
    var reduceEl = document.getElementById("jss-reduce-effects-btn");
    if (reduceEl) {
      var isReduced = document.documentElement.classList.contains("jss-reduce-effects");
      reduceEl.textContent = isReduced ? "کاهش افکت‌ها: روشن" : "کاهش افکت‌ها: خاموش";
    }

    // Sync logout visibility
    var logoutEl = document.getElementById("jss-drawer-logout-btn");
    if (logoutEl) {
      logoutEl.style.display = findLogoutControl() ? "flex" : "none";
    }

    // Populate live menu links cleanly
    var drawerBody = document.getElementById("jss-drawer-body");
    if (drawerBody) {
      var links = findMenuLinks();
      var sig = "";
      for (var i = 0; i < links.length; i++) {
        sig += normText(links[i]) + "|" + (links[i].getAttribute("href") || "") + ";";
      }
      if (drawerBody.getAttribute("data-jss-menu-sig") !== sig) {
        drawerBody.setAttribute("data-jss-menu-sig", sig);
        drawerBody.textContent = "";
        var list = createEl("div", { class: "jss-drawer-list" });
        for (var j = 0; j < links.length; j++) {
          (function (origLink) {
            var rowBtn = createEl("button", {
              type: "button",
              class: "jss-drawer-row",
              "data-jss-injected-btn": "1"
            }, normText(origLink));
            rowBtn.addEventListener("click", function () {
              closeDrawer();
              triggerOriginalLink(origLink);
            });
            list.appendChild(rowBtn);
          })(links[j]);
        }
        if (links.length === 0) {
          list.appendChild(createEl("div", { class: "jss-drawer-group-title" }, "منوی زنده در این صفحه یافت نشد."));
        }
        drawerBody.appendChild(list);
      }
    }

    if (!keydownBound) {
      keydownBound = true;
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          closeDrawer();
        }
      });
    }
  }

  function openDrawer() {
    var backdrop = document.getElementById("jss-drawer-backdrop");
    var drawer = document.getElementById("jss-drawer");
    var menuBtn = document.getElementById("jss-menu-btn");
    if (backdrop) backdrop.setAttribute("data-jss-open", "1");
    if (drawer) drawer.setAttribute("data-jss-open", "1");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    var backdrop = document.getElementById("jss-drawer-backdrop");
    var drawer = document.getElementById("jss-drawer");
    var menuBtn = document.getElementById("jss-menu-btn");
    if (backdrop) backdrop.setAttribute("data-jss-open", "0");
    if (drawer) drawer.setAttribute("data-jss-open", "0");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  // --------------------------------------------------------------------------
  // Login Page Enhancement (never reads password or captcha values)
  // v0.1.2, from Amir's real-phone screenshot: legacy white banner, yellow
  // background + plate photo, white-on-white placeholder-only inputs and a
  // small captcha survived the generic styling. Clean those up here.
  // --------------------------------------------------------------------------
  function saveInlineStyle(el) {
    if (!el.getAttribute("data-jss-inline-styled")) {
      el.setAttribute("data-jss-saved-style", el.getAttribute("style") || "");
      el.setAttribute("data-jss-inline-styled", "1");
    }
  }

  function setInlineImportant(el, prop, value) {
    saveInlineStyle(el);
    try { el.style.setProperty(prop, value, "important"); } catch (_e) { /* fail soft */ }
  }

  function inputHint(el) {
    return ((el.getAttribute("name") || "") + " " + (el.id || "") + " " +
      (el.getAttribute("placeholder") || "") + " " +
      (el.getAttribute("autocomplete") || "")).toLowerCase();
  }

  function findLoginInputs(form) {
    var inputs = form.querySelectorAll("input");
    var out = { username: null, password: null, captcha: null, text: [] };
    var i, el, type, hint;
    for (i = 0; i < inputs.length; i++) {
      el = inputs[i];
      if (isInjected(el)) continue;
      type = (el.type || "text").toLowerCase();
      if (type === "hidden" || type === "submit" || type === "button" ||
          type === "checkbox" || type === "radio" || type === "image") continue;
      hint = inputHint(el);
      if (type === "password" && !out.password) { out.password = el; continue; }
      out.text.push(el);
      if (!out.captcha && (hint.indexOf("captcha") !== -1 ||
          hint.indexOf("security") !== -1 || hint.indexOf("کد امنیتی") !== -1 ||
          hint.indexOf("کد") !== -1)) {
        out.captcha = el;
      } else if (!out.username && (hint.indexOf("user") !== -1 ||
          hint.indexOf("نام کاربری") !== -1 || type === "email")) {
        out.username = el;
      }
    }
    // Fallbacks by position: first text field is username; a text field
    // after the password field is the captcha code field.
    if (!out.username && out.text.length) out.username = out.text[0];
    if (!out.captcha && out.password) {
      var seenPassword = false;
      for (i = 0; i < inputs.length; i++) {
        if (inputs[i] === out.password) { seenPassword = true; continue; }
        if (seenPassword && out.text.indexOf(inputs[i]) !== -1 &&
            inputs[i] !== out.username) {
          out.captcha = inputs[i];
          break;
        }
      }
    }
    return out;
  }

  function findCaptchaImage(form, captchaInput) {
    var imgs = document.querySelectorAll("img");
    var all = document.querySelectorAll("*");
    function domIndex(el) {
      for (var k = 0; k < all.length; k++) if (all[k] === el) return k;
      return -1;
    }
    var captchaIdx = captchaInput ? domIndex(captchaInput) : -1;
    var best = null, bestScore = -Infinity;
    for (var j = 0; j < imgs.length; j++) {
      var img = imgs[j];
      if (isInjected(img)) continue;
      var hint = ((img.getAttribute("src") || "") + " " + (img.id || "") + " " +
        (img.getAttribute("alt") || "") + " " + (img.className || "")).toLowerCase();
      var score = 0;
      if (hint.indexOf("captcha") !== -1) score += 100;
      if (hint.indexOf("security") !== -1 || hint.indexOf("کد") !== -1) score += 60;
      if (hint.indexOf("banner") !== -1 || hint.indexOf("logo") !== -1 ||
          hint.indexOf("header") !== -1) score -= 80;
      // Rendered/natural size: captcha is small, banner is wide.
      var w = img.naturalWidth || img.width || 0;
      var renderedW = img.getBoundingClientRect ? img.getBoundingClientRect().width : 0;
      if ((w && w <= 320) || (renderedW && renderedW <= 280)) score += 25;
      if (w >= 480 || renderedW >= 320) score -= 60;
      // Proximity to the captcha input in DOM order.
      if (captchaIdx !== -1) {
        var dist = Math.abs(domIndex(img) - captchaIdx);
        score += Math.max(0, 40 - dist);
        if (domIndex(img) < captchaIdx) score += 5; // image above its input
      }
      if (form.contains(img)) score += 10;
      if (score > bestScore) { bestScore = score; best = img; }
    }
    // Only trust a clearly captcha-like / near-input image; never guess-hide
    // a lone image that might be the captcha.
    return bestScore > 0 ? best : null;
  }

  var captchaMovedFrom = null; // {node, parent, next} for toggle-off restore

  function enhanceLoginPage() {
    var form = document.querySelector("form");
    if (!form) return;
    setInlineImportant(form, "background-color", "#111822");
    setInlineImportant(form, "background-image",
      "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))");
    var fields = findLoginInputs(form);
    var captchaImg = findCaptchaImage(form, fields.captcha);

    // 1) Hide decorative/banner images (all except the captcha) and any
    //    now-empty wrapper that held only decoration.
    var imgs = document.querySelectorAll("img");
    var i, img;
    for (i = 0; i < imgs.length; i++) {
      img = imgs[i];
      if (isInjected(img) || img === captchaImg) continue;
      img.setAttribute("data-jss-login-decor", "1");
      var wrap = img.parentElement;
      while (wrap && wrap !== form && wrap !== document.body &&
             !wrap.querySelector("input, select, textarea, button") &&
             !normText(wrap) &&
             !(captchaImg && wrap.contains(captchaImg))) {
        wrap.setAttribute("data-jss-login-decor", "1");
        wrap = wrap.parentElement;
      }
    }

    // 2) Strip legacy backgrounds (yellow + plate photo) from containers.
    //    Inline !important beats legacy stylesheet/inline rules; the
    //    original style attribute is saved and restored on toggle-off.
    var containers = form.querySelectorAll("div, section, table, tbody, tr, td, th, span, p");
    for (i = 0; i < containers.length; i++) {
      var c = containers[i];
      if (isInjected(c)) continue;
      setInlineImportant(c, "background-image", "none");
      setInlineImportant(c, "background-color", "transparent");
      setInlineImportant(c, "box-shadow", "none");
      setInlineImportant(c, "padding", "0");
      setInlineImportant(c, "margin", "0");
      setInlineImportant(c, "float", "none");
      setInlineImportant(c, "max-width", "100%");
    }

    // 3) Captcha image: mark, enlarge via CSS, move directly above its
    //    input (moving the original node keeps click-to-refresh handlers).
    if (captchaImg) {
      captchaImg.setAttribute("data-jss-captcha-img", "1");
      captchaImg.removeAttribute("data-jss-login-decor");
      var node = captchaImg;
      var parent = captchaImg.parentElement;
      if (parent && parent !== form && !parent.querySelector("input, select, textarea") &&
          !normText(parent)) {
        node = parent; // wrapper/link/button around only the image
        if (parent.tagName !== "A" && parent.tagName !== "BUTTON") {
          parent.setAttribute("data-jss-captcha-box", "1");
        }
      }
      if (fields.captcha && fields.captcha.parentElement &&
          node !== fields.captcha && !node.contains(fields.captcha)) {
        var before = fields.captcha;
        // Keep an existing label for the captcha input above the image? No:
        // image first, then label+input. Insert right before the input;
        // the injected label (step 5) lands between image and input.
        if (before.previousElementSibling !== node &&
            !(node.parentElement === before.parentElement &&
              node.nextElementSibling === before)) {
          if (!captchaMovedFrom && node.parentElement) {
            captchaMovedFrom = {
              node: node,
              parent: node.parentElement,
              next: node.nextSibling
            };
          }
          before.parentElement.insertBefore(node, before);
        }
      }
    } else {
      // Fallback: text placeholder container mentioning the security code.
      var divs = form.querySelectorAll("div");
      for (i = 0; i < divs.length; i++) {
        if (isInjected(divs[i])) continue;
        var txt = normText(divs[i]);
        if (txt.indexOf("کد امنیتی") !== -1 && !divs[i].querySelector("input")) {
          divs[i].setAttribute("data-jss-captcha-box", "1");
          break;
        }
      }
    }

    // 4) Dark readable inputs (inline !important; placeholder via CSS).
    var styled = [fields.username, fields.password, fields.captcha];
    for (i = 0; i < fields.text.length; i++) {
      if (styled.indexOf(fields.text[i]) === -1) styled.push(fields.text[i]);
    }
    for (i = 0; i < styled.length; i++) {
      var input = styled[i];
      if (!input) continue;
      setInlineImportant(input, "display", "block");
      setInlineImportant(input, "width", "100%");
      setInlineImportant(input, "max-width", "100%");
      setInlineImportant(input, "min-height", "52px");
      setInlineImportant(input, "margin-inline", "0");
      setInlineImportant(input, "padding", "12px 14px");
      setInlineImportant(input, "border", "1px solid rgba(255,255,255,0.18)");
      setInlineImportant(input, "border-radius", "12px");
      setInlineImportant(input, "background-color", "#0f1620");
      setInlineImportant(input, "background-image", "none");
      setInlineImportant(input, "color", "#f3f6f9");
      setInlineImportant(input, "-webkit-text-fill-color", "#f3f6f9");
      setInlineImportant(input, "caret-color", "#2dd4bf");
      setInlineImportant(input, "font-size", "16px");
      setInlineImportant(input, "text-align", "start");
      setInlineImportant(input, "box-shadow", "none");
      setInlineImportant(input, "box-sizing", "border-box");
    }

    // 5) Visible labels for placeholder-only fields + aria-label.
    var labelSpecs = [
      { el: fields.username, key: "username", fallback: "نام کاربری" },
      { el: fields.password, key: "password", fallback: "گذرواژه" },
      { el: fields.captcha, key: "captcha", fallback: "کد امنیتی" }
    ];
    for (i = 0; i < labelSpecs.length; i++) {
      var spec = labelSpecs[i];
      if (!spec.el || !spec.el.parentElement) continue;
      var labelText = (spec.el.getAttribute("placeholder") || "").trim() || spec.fallback;
      if (!spec.el.getAttribute("aria-label")) {
        spec.el.setAttribute("aria-label", labelText);
        spec.el.setAttribute("data-jss-aria-added", "1");
      }
      var hasLabel = !!(spec.el.id &&
        form.querySelector('label[for="' + spec.el.id + '"]')) ||
        !!(spec.el.closest && spec.el.closest("label") &&
           normText(spec.el.closest("label")));
      if (hasLabel) continue;
      if (form.querySelector('[data-jss-label-for="' + spec.key + '"]')) continue;
      var lab = createEl("div", {
        class: "jss-login-label",
        "data-jss-label-for": spec.key,
        "aria-hidden": "true"
      }, labelText);
      spec.el.parentElement.insertBefore(lab, spec.el);
    }
  }

  // --------------------------------------------------------------------------
  // Weekly Reservation: Meal Segmented Control, Week Switcher, Day Cards, Save
  // --------------------------------------------------------------------------
  function findMealControl() {
    // Pattern A: <select> with options صبحانه / ناهار / شام
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel)) continue;
      var optText = "";
      for (var j = 0; j < sel.options.length; j++) {
        optText += " " + normText(sel.options[j]);
      }
      if (optText.indexOf("صبحانه") !== -1 && optText.indexOf("ناهار") !== -1) {
        return { kind: "select", el: sel };
      }
    }

    // Pattern B: radio / tab controls for صبحانه / ناهار / شام (even if شام is after table in DOM)
    var meals = ["صبحانه", "ناهار", "شام"];
    var found = {};
    var count = 0;
    var labels = document.querySelectorAll("label, a, button, [role='tab']");
    for (var k = 0; k < labels.length; k++) {
      var node = labels[k];
      if (isInjected(node)) continue;
      var txt = normText(node);
      for (var m = 0; m < meals.length; m++) {
        if (txt === meals[m] && !found[meals[m]]) {
          var radio = node.tagName === "LABEL"
            ? (node.querySelector('input[type="radio"]') || (node.htmlFor ? document.getElementById(node.htmlFor) : null))
            : null;
          found[meals[m]] = radio || node;
          count++;
        }
      }
    }
    if (count >= 2) {
      return { kind: "tabs", controls: found };
    }
    return null;
  }

  function enhanceMealSegmentedControl() {
    var meal = findMealControl();
    var existing = document.getElementById("jss-meal-seg");
    if (!meal) {
      if (existing) existing.remove();
      return;
    }

    var form = document.querySelector("form") || document.body;
    var mealsOrder = ["صبحانه", "ناهار", "شام"]; // First item renders rightmost in RTL

    if (!existing) {
      existing = createEl("div", {
        id: "jss-meal-seg",
        role: "group",
        "aria-label": "انتخاب وعده غذایی"
      });

      for (var i = 0; i < mealsOrder.length; i++) {
        (function (mealName) {
          var btn = createEl("button", {
            type: "button",
            class: "jss-meal-btn",
            "data-jss-injected-btn": "1",
            "data-jss-meal": mealName,
            "aria-pressed": "false"
          }, mealName);

          btn.addEventListener("click", function () {
            var currentMeal = findMealControl();
            if (!currentMeal) return;
            if (currentMeal.kind === "select") {
              var sel = currentMeal.el;
              for (var o = 0; o < sel.options.length; o++) {
                if (normText(sel.options[o]).indexOf(mealName) !== -1) {
                  if (sel.selectedIndex !== o) {
                    sel.selectedIndex = o;
                    sel.dispatchEvent(new Event("change", { bubbles: true }));
                  }
                  break;
                }
              }
            } else if (currentMeal.kind === "tabs" && currentMeal.controls[mealName]) {
              currentMeal.controls[mealName].click();
            }
            syncMealSegmentedState();
          });

          existing.appendChild(btn);
        })(mealsOrder[i]);
      }

      form.insertBefore(existing, form.firstChild);
    }

    // Hide raw selector visually while keeping it submittable in DOM
    if (meal.kind === "select") {
      var wrap = meal.el.closest("label") || meal.el;
      wrap.classList.add("jss-visually-hidden-control");
    } else if (meal.kind === "tabs") {
      Object.keys(meal.controls).forEach(function (k) {
        var ctrl = meal.controls[k];
        var host = (ctrl.closest && ctrl.closest("label")) || ctrl;
        host.classList.add("jss-visually-hidden-control");
      });
    }

    syncMealSegmentedState();
  }

  function syncMealSegmentedState() {
    var seg = document.getElementById("jss-meal-seg");
    var meal = findMealControl();
    if (!seg || !meal) return;

    var activeMeal = "";
    if (meal.kind === "select") {
      var sel = meal.el;
      if (sel.selectedIndex >= 0 && sel.options[sel.selectedIndex]) {
        activeMeal = normText(sel.options[sel.selectedIndex]);
      }
    } else if (meal.kind === "tabs") {
      var keys = Object.keys(meal.controls);
      for (var k = 0; k < keys.length; k++) {
        var ctrl = meal.controls[keys[k]];
        if (ctrl.checked || ctrl.getAttribute("aria-selected") === "true" || (ctrl.className && String(ctrl.className).indexOf("active") !== -1)) {
          activeMeal = keys[k];
          break;
        }
      }
    }

    var btns = seg.querySelectorAll(".jss-meal-btn");
    for (var i = 0; i < btns.length; i++) {
      var m = btns[i].getAttribute("data-jss-meal") || "";
      var isActive = activeMeal.indexOf(m) !== -1;
      btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function findWeekControl() {
    // Pattern A: <select> with options containing هفته
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel)) continue;
      var nameAttr = (sel.getAttribute("name") || "").toLowerCase();
      var optText = "";
      for (var j = 0; j < sel.options.length; j++) {
        optText += " " + normText(sel.options[j]);
      }
      if (nameAttr.indexOf("week") !== -1 || optText.indexOf("هفته") !== -1) {
        return { kind: "select", el: sel };
      }
    }

    // Pattern B: buttons with aria-label / title هفته قبلی / هفته بعدی
    // Exclude injected nodes: our own week buttons carry the same aria-labels,
    // and matching them made prev/next click themselves (dead buttons).
    var prevBtn = document.querySelector('[aria-label*="هفته قبلی"]:not([data-jss-injected]), [title*="هفته قبلی"]:not([data-jss-injected])');
    var nextBtn = document.querySelector('[aria-label*="هفته بعدی"]:not([data-jss-injected]), [title*="هفته بعدی"]:not([data-jss-injected])');
    var currBtn = document.querySelector('[aria-label*="هفته جاری"]:not([data-jss-injected]), [title*="هفته جاری"]:not([data-jss-injected])');
    if (prevBtn || nextBtn) {
      return { kind: "buttons", prev: prevBtn, curr: currBtn, next: nextBtn };
    }
    return null;
  }

  function enhanceWeekSwitcher() {
    var week = findWeekControl();
    var existing = document.getElementById("jss-week-bar");
    if (!week) {
      if (existing) existing.remove();
      return;
    }

    var form = document.querySelector("form") || document.body;
    if (!existing) {
      existing = createEl("div", {
        id: "jss-week-bar",
        role: "group",
        "aria-label": "انتخاب هفته"
      });

      var prev = createEl("button", {
        id: "jss-week-prev",
        type: "button",
        class: "jss-week-btn",
        "data-jss-injected-btn": "1",
        "aria-label": "هفته قبلی"
      }, "‹ قبلی");

      var label = createEl("div", {
        id: "jss-week-label",
        class: "jss-week-label"
      }, "هفته جاری");

      var next = createEl("button", {
        id: "jss-week-next",
        type: "button",
        class: "jss-week-btn",
        "data-jss-injected-btn": "1",
        "aria-label": "هفته بعدی"
      }, "بعدی ›");

      prev.addEventListener("click", function () {
        var w = findWeekControl();
        if (!w) return;
        if (w.kind === "select" && w.el.selectedIndex > 0) {
          w.el.selectedIndex -= 1;
          w.el.dispatchEvent(new Event("change", { bubbles: true }));
        } else if (w.kind === "buttons" && w.prev) {
          w.prev.click();
        }
        syncWeekSwitcherState();
      });

      next.addEventListener("click", function () {
        var w = findWeekControl();
        if (!w) return;
        if (w.kind === "select" && w.el.selectedIndex < w.el.options.length - 1) {
          w.el.selectedIndex += 1;
          w.el.dispatchEvent(new Event("change", { bubbles: true }));
        } else if (w.kind === "buttons" && w.next) {
          w.next.click();
        }
        syncWeekSwitcherState();
      });

      existing.appendChild(prev);
      existing.appendChild(label);
      existing.appendChild(next);

      var mealSeg = document.getElementById("jss-meal-seg");
      if (mealSeg && mealSeg.parentNode === form) {
        form.insertBefore(existing, mealSeg.nextSibling);
      } else {
        form.insertBefore(existing, form.firstChild);
      }
    }

    if (week.kind === "select") {
      var wrap = week.el.closest("label") || week.el;
      wrap.classList.add("jss-visually-hidden-control");
    } else if (week.kind === "buttons") {
      // Hide original icon buttons (our bar drives them); leave any
      // Jalali date-range text in the page visible.
      [week.prev, week.curr, week.next].forEach(function (b) {
        if (b) b.classList.add("jss-visually-hidden-control");
      });
    }

    syncWeekSwitcherState();
  }

  function syncWeekSwitcherState() {
    var week = findWeekControl();
    var labelEl = document.getElementById("jss-week-label");
    var prevEl = document.getElementById("jss-week-prev");
    var nextEl = document.getElementById("jss-week-next");
    if (!week || !labelEl) return;

    if (week.kind === "select") {
      var sel = week.el;
      var currentOpt = sel.options[sel.selectedIndex];
      labelEl.textContent = currentOpt ? normText(currentOpt) : "هفته";
      if (prevEl) prevEl.disabled = sel.selectedIndex <= 0;
      if (nextEl) nextEl.disabled = sel.selectedIndex >= sel.options.length - 1;
    } else if (week.kind === "buttons") {
      if (prevEl) prevEl.disabled = !week.prev || !!week.prev.disabled;
      if (nextEl) nextEl.disabled = !week.next || !!week.next.disabled;
      var currText = week.curr ? normText(week.curr) : "";
      labelEl.textContent = currText.length > 2 ? currText : "هفته جاری";
    }
  }

  function findSaveButton() {
    var buttons = document.querySelectorAll('button, input[type="submit"], input[type="button"]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (isInjected(btn)) continue;
      var nameAttr = (btn.getAttribute("name") || "").toLowerCase();
      var label = getButtonLabel(btn);
      if (
        nameAttr.indexOf("btnsave") !== -1 ||
        label.indexOf("ذخیره") !== -1 ||
        label.indexOf("ثبت رزرو") !== -1
      ) {
        return btn;
      }
    }
    return null;
  }

  function enhanceStickySaveBar(pageType) {
    var existing = document.getElementById("jss-sticky-save");
    var origBtn = pageType === "weekly-reservation" ? findSaveButton() : null;

    if (!origBtn) {
      if (existing) existing.remove();
      document.documentElement.classList.remove("jss-has-sticky-save");
      return;
    }

    document.documentElement.classList.add("jss-has-sticky-save");

    if (!existing) {
      existing = createEl("div", { id: "jss-sticky-save" });
      var inner = createEl("div", { class: "jss-sticky-save-inner" });
      var stickyBtn = createEl("button", {
        id: "jss-sticky-save-btn",
        type: "button",
        "data-jss-injected-btn": "1"
      });
      stickyBtn.addEventListener("click", function () {
        var liveSave = findSaveButton();
        if (liveSave && !liveSave.disabled) {
          liveSave.click();
        }
      });
      inner.appendChild(stickyBtn);
      existing.appendChild(inner);
      document.body.appendChild(existing);
    }

    var btnNode = document.getElementById("jss-sticky-save-btn");
    if (btnNode) {
      var liveLabel = getButtonLabel(origBtn) || "ذخیره";
      if (btnNode.textContent !== liveLabel) {
        btnNode.textContent = liveLabel;
      }
      btnNode.disabled = !!origBtn.disabled;
    }
  }

  // --------------------------------------------------------------------------
  // Table Cardification (Weekly Reservation Day Cards + Generic Data Grids)
  // --------------------------------------------------------------------------
  function classifyHeader(label) {
    if (label.indexOf("روز") !== -1) return "day";
    if (label.indexOf("تاریخ") !== -1) return "date";
    if (label.indexOf("سلف") !== -1) return "self";
    if (label.indexOf("غذا") !== -1) return "food";
    if (label.indexOf("قیمت") !== -1 || label.indexOf("مبلغ") !== -1) return "price";
    if (label.indexOf("وضعیت") !== -1) return "status";
    if (label.indexOf("رزرو") !== -1) return "check";
    if (label.indexOf("تعداد") !== -1) return "qty";
    if (label.indexOf("کالری") !== -1) return "cal";
    return "";
  }

  function cardifyTables(pageType) {
    var tables = document.querySelectorAll("table");
    for (var t = 0; t < tables.length; t++) {
      var table = tables[t];
      if (isInjected(table)) continue;

      var headers = [];
      var headerCells = table.querySelectorAll("thead th");
      if (!headerCells.length) {
        var firstRow = table.querySelector("tr");
        if (firstRow) headerCells = firstRow.querySelectorAll("th");
      }
      for (var h = 0; h < headerCells.length; h++) {
        headers.push(normText(headerCells[h]));
      }

      var rows = table.querySelectorAll("tbody > tr");
      if (!rows.length) continue;

      table.setAttribute("data-jss-cardified", "1");
      var theadEl = table.querySelector("thead");
      if (theadEl && theadEl.querySelector("input, button, select, a")) {
        table.setAttribute("data-jss-header-controls", "1");
      }

      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var cells = row.querySelectorAll("td");
        if (!cells.length) continue;

        // Check for empty-grid single cell
        var rowText = normText(row);
        if (
          cells.length === 1 &&
          (rowText.indexOf("داده ای برای نمایش وجود ندارد") !== -1 || rowText.indexOf("موردی یافت نشد") !== -1)
        ) {
          row.setAttribute("data-jss-empty-state", "1");
          continue;
        }

        for (var c = 0; c < cells.length; c++) {
          var cell = cells[c];
          var hLabel = headers[c] || "";
          if (hLabel) {
            cell.setAttribute("data-jss-label", hLabel);
            var colRole = classifyHeader(hLabel);
            if (colRole) cell.setAttribute("data-jss-col", colRole);
          }
          if (cell.querySelector("select")) {
            cell.setAttribute("data-jss-has-select", "1");
          }
        }

        if (pageType === "weekly-reservation") {
          row.setAttribute("data-jss-day-card", "1");
          var checkbox = row.querySelector('input[type="checkbox"]');
          var controls = row.querySelectorAll("input, select, button");
          var allDisabled = controls.length > 0;
          for (var k = 0; k < controls.length; k++) {
            if (!controls[k].disabled) {
              allDisabled = false;
              break;
            }
          }
          var rowDisabled = (checkbox && checkbox.disabled) || allDisabled;
          row.setAttribute("data-jss-disabled", rowDisabled ? "1" : "0");
          row.setAttribute("data-jss-checked", checkbox && checkbox.checked ? "1" : "0");

          if (!row.getAttribute("data-jss-bound")) {
            row.setAttribute("data-jss-bound", "1");
            (function (trEl) {
              trEl.addEventListener("click", function (ev) {
                if (!document.documentElement.classList.contains("jss-active")) return;
                var cb = trEl.querySelector('input[type="checkbox"]');
                if (!cb || cb.disabled) return;
                var target = ev.target;
                if (target && target.closest && target.closest("input, select, button, a, label, option, textarea")) {
                  // Let native control handle its own event; sync visual state after
                  setTimeout(function () {
                    trEl.setAttribute("data-jss-checked", cb.checked ? "1" : "0");
                  }, 0);
                  return;
                }
                cb.click();
                trEl.setAttribute("data-jss-checked", cb.checked ? "1" : "0");
              });
            })(row);
          }
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Generic Forms, Empty States & Toasts
  // --------------------------------------------------------------------------
  function enhanceGenericElements() {
    // Radio/checkbox labels -> full-width tappable rows (fallback for browsers without :has)
    var labels = document.querySelectorAll("label");
    for (var i = 0; i < labels.length; i++) {
      if (isInjected(labels[i])) continue;
      if (labels[i].querySelector('input[type="radio"], input[type="checkbox"]')) {
        labels[i].setAttribute("data-jss-choice-row", "1");
      }
    }

    // Empty-grid paragraphs/divs
    var emptyCandidates = document.querySelectorAll(".empty-grid, [class*='empty' i]");
    for (var e = 0; e < emptyCandidates.length; e++) {
      if (!isInjected(emptyCandidates[e])) {
        emptyCandidates[e].setAttribute("data-jss-empty-state", "1");
      }
    }

    // Toasts / notifications lifted above bottom nav
    var toasts = document.querySelectorAll('.toast, [class*="toast" i], [role="alert"]');
    if (!toasts.length) {
      // Live Cullinan toast class is unknown; match its known message text
      // on the smallest containing element instead.
      var divs = document.querySelectorAll("div, span");
      var best = null;
      for (var d = 0; d < divs.length; d++) {
        if (isInjected(divs[d])) continue;
        var dtxt = normText(divs[d]);
        if (dtxt.length > 8 && dtxt.length < 220 &&
            (dtxt.indexOf("خطا در اجرای عملیات") !== -1 || dtxt.indexOf("توجه !") !== -1 || dtxt.indexOf("توجه!") !== -1)) {
          if (!best || dtxt.length < normText(best).length) best = divs[d];
        }
      }
      if (best) toasts = [best];
    }
    for (var t = 0; t < toasts.length; t++) {
      var toast = toasts[t];
      if (isInjected(toast)) continue;
      toast.setAttribute("data-jss-toast", "1");
      var txt = normText(toast);
      if (txt.indexOf("خطا") !== -1) {
        toast.setAttribute("data-jss-toast-type", "error");
      } else {
        toast.setAttribute("data-jss-toast-type", "info");
      }
    }
  }

  // --------------------------------------------------------------------------
  // Core Apply / Observer / Lifecycle (Idempotent & Reversible)
  // --------------------------------------------------------------------------
  function applySkin() {
    if (isApplying) return;
    isApplying = true;
    try {
      injectStyle();
      ensureViewport();

      var html = document.documentElement;
      html.classList.add("jss-active");
      if (!html.getAttribute("dir")) {
        html.setAttribute("dir", "rtl");
      }

      if (readPref(STORAGE_REDUCE, false)) {
        html.classList.add("jss-reduce-effects");
      } else {
        html.classList.remove("jss-reduce-effects");
      }

      var pageType = detectPageType();
      html.setAttribute("data-jss-page", pageType);
      if (pageType === "login") {
        html.classList.add("jss-page-login");
      } else {
        html.classList.remove("jss-page-login");
      }

      hideLegacyChrome(pageType);
      buildOrUpdateTopBar(pageType);
      buildOrUpdateBottomNav(pageType);
      buildOrUpdateDrawer(pageType);

      if (pageType === "login") {
        enhanceLoginPage();
      } else if (pageType === "weekly-reservation") {
        enhanceMealSegmentedControl();
        enhanceWeekSwitcher();
        enhanceStickySaveBar(pageType);
      } else {
        enhanceStickySaveBar(pageType);
      }

      cardifyTables(pageType);
      enhanceGenericElements();
    } catch (_err) {
      // Fail soft: skin error must never break underlying WebForms page
      if (root.console && typeof root.console.warn === "function") {
        root.console.warn("[jahrom-self-skin] non-fatal apply error");
      }
    } finally {
      isApplying = false;
    }
  }

  function startObserver() {
    if (observer || typeof MutationObserver === "undefined" || !document.body) return;
    observer = new MutationObserver(function (mutations) {
      if (isApplying) return;
      var relevant = false;
      for (var i = 0; i < mutations.length && !relevant; i++) {
        var mut = mutations[i];
        if (isInjected(mut.target)) continue;
        var nodes = [];
        mut.addedNodes.forEach(function (n) { nodes.push(n); });
        mut.removedNodes.forEach(function (n) { nodes.push(n); });
        if (!nodes.length) { relevant = true; break; }
        for (var q = 0; q < nodes.length; q++) {
          if (nodes[q].nodeType === 1 && !isInjected(nodes[q])) { relevant = true; break; }
          if (nodes[q].nodeType === 3 && nodes[q].textContent.trim()) { relevant = true; break; }
        }
      }
      if (!relevant) return;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        if (readPref(STORAGE_ENABLED, true)) {
          applySkin();
        }
      }, 80);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function stopObserver() {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function showReopenPill() {
    if (document.getElementById("jss-reopen-pill")) return;
    // Keep minimal inline style on pill so it remains usable after jss-style is removed
    var pill = createEl("button", {
      id: "jss-reopen-pill",
      type: "button",
      "aria-label": "روشن کردن پوسته موبایل"
    }, "پوسته موبایل");
    pill.style.cssText =
      "position:fixed;bottom:16px;left:16px;z-index:2147483000;min-height:44px;padding:8px 16px;" +
      "border-radius:999px;border:1px solid #2dd4bf;background:#0f1720;color:#f3f6f9;" +
      "font-family:system-ui,Tahoma,sans-serif;font-size:13px;font-weight:600;cursor:pointer;";
    pill.addEventListener("click", function () {
      enableSkin();
    });
    if (document.body) document.body.appendChild(pill);
  }

  function disableSkin() {
    isApplying = true;
    try {
      stopObserver();
      writePref(STORAGE_ENABLED, false);
      restoreViewport();

      var html = document.documentElement;
      html.classList.remove("jss-active", "jss-reduce-effects", "jss-page-login", "jss-has-sticky-save");
      html.removeAttribute("data-jss-page");

      // Remove all injected DOM nodes (including injected style & viewport)
      var injected = document.querySelectorAll('[data-jss-injected="1"]');
      for (var i = 0; i < injected.length; i++) {
        injected[i].remove();
      }

      // Restore hidden controls & strip data-jss-* markers from host DOM
      var marked = document.querySelectorAll(
        "[data-jss-hidden-chrome], [data-jss-cardified], [data-jss-label], [data-jss-col], " +
        "[data-jss-has-select], [data-jss-day-card], [data-jss-disabled], [data-jss-checked], " +
        "[data-jss-empty-state], [data-jss-toast], [data-jss-toast-type], [data-jss-choice-row], [data-jss-header-controls], " +
        "[data-jss-captcha-box], [data-jss-captcha-img], [data-jss-login-decor], [data-jss-aria-added], .jss-visually-hidden-control"
      );
      var attrsToRemove = [
        "data-jss-hidden-chrome", "data-jss-cardified", "data-jss-label", "data-jss-col",
        "data-jss-has-select", "data-jss-day-card", "data-jss-disabled", "data-jss-checked",
        "data-jss-empty-state", "data-jss-toast", "data-jss-toast-type", "data-jss-choice-row", "data-jss-header-controls",
        "data-jss-captcha-box", "data-jss-captcha-img", "data-jss-login-decor"
      ];
      for (var j = 0; j < marked.length; j++) {
        marked[j].classList.remove("jss-visually-hidden-control");
        if (marked[j].getAttribute("data-jss-aria-added")) {
          marked[j].removeAttribute("aria-label");
          marked[j].removeAttribute("data-jss-aria-added");
        }
        for (var a = 0; a < attrsToRemove.length; a++) {
          marked[j].removeAttribute(attrsToRemove[a]);
        }
      }

      // Move the captcha image/wrapper back to its original place.
      if (captchaMovedFrom && captchaMovedFrom.parent &&
          captchaMovedFrom.node) {
        try {
          captchaMovedFrom.parent.insertBefore(
            captchaMovedFrom.node, captchaMovedFrom.next);
        } catch (_e2) { /* original parent may be gone after postback */ }
        captchaMovedFrom = null;
      }

      // Restore original inline styles saved by login cleanup.
      var styledEls = document.querySelectorAll("[data-jss-inline-styled]");
      for (var s2 = 0; s2 < styledEls.length; s2++) {
        var saved = styledEls[s2].getAttribute("data-jss-saved-style") || "";
        if (saved) styledEls[s2].setAttribute("style", saved);
        else styledEls[s2].removeAttribute("style");
        styledEls[s2].removeAttribute("data-jss-saved-style");
        styledEls[s2].removeAttribute("data-jss-inline-styled");
      }

      showReopenPill();
    } catch (_err) {
      // Fail soft
    } finally {
      isApplying = false;
    }
  }

  function enableSkin() {
    var pill = document.getElementById("jss-reopen-pill");
    if (pill) pill.remove();
    writePref(STORAGE_ENABLED, true);
    applySkin();
    startObserver();
  }

  function setReduceEffects(flag) {
    writePref(STORAGE_REDUCE, !!flag);
    if (flag) {
      document.documentElement.classList.add("jss-reduce-effects");
    } else {
      document.documentElement.classList.remove("jss-reduce-effects");
    }
    var reduceEl = document.getElementById("jss-reduce-effects-btn");
    if (reduceEl) {
      reduceEl.textContent = flag ? "کاهش افکت‌ها: روشن" : "کاهش افکت‌ها: خاموش";
    }
  }

  function registerOptionalMenuCommand() {
    try {
      if (typeof root.GM_registerMenuCommand === "function") {
        root.GM_registerMenuCommand("تغییر وضعیت پوسته موبایل (روشن/خاموش)", function () {
          if (document.documentElement.classList.contains("jss-active")) {
            disableSkin();
          } else {
            enableSkin();
          }
        });
      }
    } catch (_e) {
      // Optional only
    }
  }

  function init() {
    if (root.__JSS__ && root.__JSS__.initialized) {
      // Idempotent re-invocation (e.g. bookmarklet clicked twice)
      if (!document.documentElement.classList.contains("jss-active")) {
        enableSkin();
      } else {
        applySkin();
      }
      return;
    }

    root.__JSS__ = {
      version: VERSION,
      initialized: true,
      enable: enableSkin,
      disable: disableSkin,
      apply: applySkin,
      setReduceEffects: setReduceEffects,
      isEnabled: function () {
        return document.documentElement.classList.contains("jss-active");
      }
    };

    registerOptionalMenuCommand();

    if (readPref(STORAGE_ENABLED, true)) {
      applySkin();
      startObserver();
    } else {
      showReopenPill();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : globalThis);
