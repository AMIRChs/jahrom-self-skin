// ==UserScript==
// @name         Jahrom University Self-Service Mobile Skin
// @name:fa      پوسته موبایل سامانه تغذیه دانشگاه جهرم
// @namespace    https://self.jahromu.ac.ir/
// @version      0.4.1
// @description  Voluntary, per-student simple light RTL mobile skin for self.jahromu.ac.ir (client-side only, zero network).
// @description:fa پوسته موبایل روشن، ساده و راست‌به‌چپ برای سامانه تغذیه دانشگاه جهرم (کاملاً سمت کاربر و بدون درخواست شبکه).
// @homepageURL  https://github.com/AMIRChs/jahrom-self-skin
// @updateURL    https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @downloadURL  https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @match        https://self.jahromu.ac.ir/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  "use strict";
  window.__JSS_CSS__ = "/* ==========================================================================\n   Jahrom University Self-Service Mobile Skin (v0.4.1 — Simple Light Theme)\n   Scoped under html.jss-active for instant, reversible toggle-off.\n   Zero external network calls, zero blur effects, zero heavy animation.\n   ========================================================================== */\n\nhtml.jss-active {\n  --jss-bg: #F6F7F9;\n  --jss-card: #FFFFFF;\n  --jss-ink: #17202A;\n  --jss-muted: #667085;\n  --jss-primary: #0E9384;\n  --jss-primary-hover: #0B7A6E;\n  --jss-primary-soft: #E6F6F4;\n  --jss-border: #E4E7EC;\n  --jss-input-border: #D0D5DD;\n  --jss-track: #EAECF0;\n  --jss-disabled-bg: #F9FAFB;\n  --jss-disabled-ctrl: #F2F4F7;\n  --jss-disabled-ink: #475467;\n  --jss-danger: #B42318;\n  --jss-danger-bg: #FEF3F2;\n  --jss-danger-border: #FECDCA;\n  --jss-success: #067647;\n  --jss-success-bg: #ECFDF3;\n  --jss-success-border: #ABEFC6;\n  --jss-info: #0E7490;\n  --jss-info-bg: #ECFEFF;\n  --jss-info-border: #A5F3FC;\n  --jss-radius-card: 16px;\n  --jss-radius-ctrl: 12px;\n  --jss-shadow: 0 1px 3px rgba(16, 24, 40, 0.08);\n  --jss-font: system-ui, -apple-system, \"Segoe UI\", Tahoma, sans-serif;\n  --jss-topbar-h: 56px;\n  --jss-bottomnav-h: 64px;\n  --jss-savebar-h: 68px;\n  --jss-safe-top: env(safe-area-inset-top, 0px);\n  --jss-safe-bottom: env(safe-area-inset-bottom, 0px);\n  color-scheme: light;\n  direction: rtl;\n  background-color: var(--jss-bg) !important;\n  overflow-x: hidden !important;\n}\n\nhtml.jss-active *,\nhtml.jss-active *::before,\nhtml.jss-active *::after {\n  box-sizing: border-box !important;\n}\n\nhtml.jss-active body {\n  margin: 0 !important;\n  padding-top: calc(var(--jss-topbar-h) + var(--jss-safe-top) + 12px) !important;\n  padding-bottom: calc(var(--jss-bottomnav-h) + var(--jss-safe-bottom) + 28px) !important;\n  padding-inline: 14px !important;\n  background-color: var(--jss-bg) !important;\n  background-image: none !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.7 !important;\n  direction: rtl !important;\n  overflow-x: hidden !important;\n  min-height: 100vh !important;\n  -webkit-text-size-adjust: 100%;\n}\n\nhtml.jss-active.jss-has-sticky-save body {\n  padding-bottom: calc(var(--jss-bottomnav-h) + var(--jss-savebar-h) + var(--jss-safe-bottom) + 32px) !important;\n}\n\nhtml.jss-active.jss-page-login body {\n  padding-bottom: calc(var(--jss-safe-bottom) + 32px) !important;\n}\n\n/* ==========================================================================\n   Hidden Original Elements, Legacy Chrome & Visually-Hidden Native Controls\n   ========================================================================== */\nhtml.jss-active.jss-page-login [data-jss-orig-hidden=\"1\"],\nhtml.jss-active [data-jss-hidden-chrome=\"1\"],\nhtml.jss-active [data-jss-hidden-icon=\"1\"],\nhtml.jss-active [data-jss-login-decor=\"1\"] {\n  display: none !important;\n  visibility: hidden !important;\n}\n\nhtml.jss-active .jss-visually-hidden-control {\n  position: fixed !important;\n  top: -9999px !important;\n  left: -9999px !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  overflow: hidden !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ==========================================================================\n   Main Form & Authenticated Layout Normalization\n   ========================================================================== */\nhtml.jss-active form {\n  display: block !important;\n  width: 100% !important;\n  max-width: 560px !important;\n  margin: 0 auto !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml.jss-active:not(.jss-page-login) [data-jss-main-wrap=\"1\"] {\n  display: block !important;\n  float: none !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  margin-inline: 0 !important;\n  padding: 0 !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: var(--jss-ink) !important;\n}\n\nhtml.jss-active a {\n  color: var(--jss-primary);\n}\n\nhtml.jss-active fieldset:not([data-jss-hidden-chrome=\"1\"]) {\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n  padding: 14px !important;\n  margin: 0 0 12px 0 !important;\n  width: 100% !important;\n  max-width: 100% !important;\n}\n\nhtml.jss-active legend {\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  padding: 0 6px !important;\n}\n\n/* ==========================================================================\n   Top App Bar (White, Clean, Single Row)\n   ========================================================================== */\nhtml.jss-active #jss-topbar {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  z-index: 2147482000 !important;\n  background: var(--jss-card) !important;\n  border-bottom: 1px solid var(--jss-border) !important;\n  padding-top: var(--jss-safe-top) !important;\n  padding-inline: 12px !important;\n  box-shadow: var(--jss-shadow) !important;\n}\n\nhtml.jss-active .jss-topbar-row {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 8px !important;\n  height: var(--jss-topbar-h) !important;\n  max-width: 560px !important;\n  margin: 0 auto !important;\n}\n\nhtml.jss-active .jss-topbar-start {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  min-width: 0 !important;\n  flex: 1 1 auto !important;\n}\n\nhtml.jss-active .jss-topbar-title {\n  margin: 0 !important;\n  padding: 0 !important;\n  font-size: 18px !important;\n  font-weight: 700 !important;\n  line-height: 1.4 !important;\n  color: var(--jss-ink) !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml.jss-active .jss-icon-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 48px !important;\n  height: 48px !important;\n  min-width: 48px !important;\n  min-height: 48px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background: var(--jss-card) !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 20px !important;\n  line-height: 1 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active .jss-icon-btn:active {\n  background: var(--jss-track) !important;\n}\n\nhtml.jss-active .jss-skin-toggle-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-height: 40px !important;\n  padding: 6px 12px !important;\n  margin: 0 !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: 999px !important;\n  background: var(--jss-bg) !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 13px !important;\n  font-weight: 600 !important;\n  white-space: nowrap !important;\n  cursor: pointer !important;\n  flex-shrink: 0 !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active .jss-skin-toggle-btn:active {\n  background: var(--jss-track) !important;\n}\n\n/* ==========================================================================\n   Credit Card (One Simple White Card, Single Line, Display-Only)\n   ========================================================================== */\nhtml.jss-active #jss-credit-card {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 12px !important;\n  width: 100% !important;\n  min-height: 50px !important;\n  padding: 12px 16px !important;\n  margin: 0 0 12px 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n  overflow: visible !important;\n}\n\nhtml.jss-active .jss-credit-label {\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  color: var(--jss-muted) !important;\n  line-height: 1.5 !important;\n  white-space: nowrap !important;\n  flex-shrink: 0 !important;\n}\n\nhtml.jss-active .jss-credit-value {\n  font-size: 16px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.5 !important;\n  white-space: nowrap !important;\n  text-align: left !important;\n  unicode-bidi: isolate !important;\n}\n\n/* ==========================================================================\n   Meal Segmented Control (Light-Grey Track, Primary Active Pill, RTL Order)\n   ========================================================================== */\nhtml.jss-active #jss-meal-seg {\n  display: grid !important;\n  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\n  gap: 4px !important;\n  width: 100% !important;\n  padding: 4px !important;\n  margin: 0 0 12px 0 !important;\n  background: var(--jss-track) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: 14px !important;\n  direction: rtl !important;\n}\n\nhtml.jss-active .jss-meal-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  padding: 8px 6px !important;\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: 10px !important;\n  background-color: transparent !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  font-weight: 600 !important;\n  line-height: 1.3 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease, opacity 120ms ease !important;\n}\n\nhtml.jss-active .jss-meal-btn[aria-pressed=\"true\"] {\n  background-color: var(--jss-primary) !important;\n  color: #FFFFFF !important;\n  font-weight: 700 !important;\n  box-shadow: var(--jss-shadow) !important;\n}\n\n/* ==========================================================================\n   Week Switcher Bar (قبلی / هفته جاری + بازه / بعدی)\n   ========================================================================== */\nhtml.jss-active #jss-week-bar {\n  display: grid !important;\n  grid-template-columns: auto minmax(0, 1fr) auto !important;\n  align-items: center !important;\n  gap: 8px !important;\n  width: 100% !important;\n  padding: 6px 8px !important;\n  margin: 0 0 12px 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n}\n\nhtml.jss-active .jss-week-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-height: 48px !important;\n  min-width: 72px !important;\n  padding: 0 12px !important;\n  margin: 0 !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background: var(--jss-bg) !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  white-space: nowrap !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active .jss-week-btn:disabled {\n  opacity: 0.45 !important;\n  cursor: not-allowed !important;\n}\n\nhtml.jss-active .jss-week-label {\n  text-align: center !important;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.45 !important;\n  padding: 0 4px !important;\n}\n\nhtml.jss-active .jss-week-range {\n  display: block !important;\n  font-size: 12px !important;\n  font-weight: 500 !important;\n  color: var(--jss-muted) !important;\n  margin-top: 2px !important;\n}\n\n/* Optional quiet Select-All row (only rendered if functional/enabled) */\nhtml.jss-active #jss-select-all-row {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  width: 100% !important;\n  min-height: 44px !important;\n  padding: 8px 14px !important;\n  margin: 0 0 10px 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  color: var(--jss-ink) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n}\n\nhtml.jss-active #jss-select-all-row input[type=\"checkbox\"] {\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  min-height: 24px !important;\n  margin: 0 !important;\n  accent-color: var(--jss-primary) !important;\n}\n\n/* Rules / Info Notice (quiet compact light strip if present) */\nhtml.jss-active [data-jss-rules-notice=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  padding: 8px 12px !important;\n  margin: 0 0 10px 0 !important;\n  background: var(--jss-info-bg) !important;\n  border: 1px solid var(--jss-info-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  color: var(--jss-info) !important;\n  font-size: 13px !important;\n  line-height: 1.5 !important;\n}\n\n/* ==========================================================================\n   Form Controls (Light, High-Contrast, >=48px Tap Targets, >=16px Font)\n   ========================================================================== */\nhtml.jss-active:not(.jss-page-login) input:not([type]),\nhtml.jss-active:not(.jss-page-login) input[type=\"text\"],\nhtml.jss-active:not(.jss-page-login) input[type=\"password\"],\nhtml.jss-active:not(.jss-page-login) input[type=\"email\"],\nhtml.jss-active:not(.jss-page-login) input[type=\"tel\"],\nhtml.jss-active:not(.jss-page-login) input[type=\"number\"],\nhtml.jss-active:not(.jss-page-login) input[type=\"search\"],\nhtml.jss-active:not(.jss-page-login) select {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 48px !important;\n  height: 48px !important;\n  padding: 8px 12px !important;\n  margin: 0 !important;\n  border: 1px solid var(--jss-input-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-card) !important;\n  background-image: none !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.4 !important;\n  box-shadow: none !important;\n}\n\nhtml.jss-active:not(.jss-page-login) textarea {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 96px !important;\n  padding: 10px 12px !important;\n  margin: 0 !important;\n  border: 1px solid var(--jss-input-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-card) !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.6 !important;\n}\n\nhtml.jss-active select option {\n  background-color: var(--jss-card) !important;\n  color: var(--jss-ink) !important;\n}\n\nhtml.jss-active:not(.jss-page-login) input:disabled,\nhtml.jss-active:not(.jss-page-login) select:disabled,\nhtml.jss-active:not(.jss-page-login) textarea:disabled {\n  background-color: var(--jss-disabled-ctrl) !important;\n  color: var(--jss-disabled-ink) !important;\n  border-color: var(--jss-border) !important;\n  opacity: 1 !important;\n  cursor: not-allowed !important;\n}\n\nhtml.jss-active input[type=\"checkbox\"] {\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  min-height: 24px !important;\n  margin: 0 !important;\n  accent-color: var(--jss-primary) !important;\n  cursor: pointer !important;\n  flex-shrink: 0 !important;\n}\n\nhtml.jss-active input[type=\"checkbox\"]:disabled {\n  cursor: not-allowed !important;\n  opacity: 0.7 !important;\n}\n\nhtml.jss-active:not(.jss-page-login) button:not([data-jss-injected-btn=\"1\"]),\nhtml.jss-active:not(.jss-page-login) input[type=\"submit\"]:not([data-jss-injected-btn=\"1\"]),\nhtml.jss-active:not(.jss-page-login) input[type=\"button\"]:not([data-jss-injected-btn=\"1\"]) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-height: 48px !important;\n  padding: 10px 16px !important;\n  margin: 6px 0 !important;\n  border: 0 !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-primary) !important;\n  color: #FFFFFF !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active:not(.jss-page-login) button:not([data-jss-injected-btn=\"1\"]):disabled,\nhtml.jss-active:not(.jss-page-login) input[type=\"submit\"]:disabled,\nhtml.jss-active:not(.jss-page-login) input[type=\"button\"]:disabled {\n  background-color: #D0D5DD !important;\n  color: var(--jss-muted) !important;\n  cursor: not-allowed !important;\n}\n\nhtml.jss-active [data-jss-choice-row=\"1\"] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  min-height: 48px !important;\n  padding: 8px 12px !important;\n  margin: 6px 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  color: var(--jss-ink) !important;\n}\n\n/* ==========================================================================\n   Cardified Tables — Shared Header Suppression (NO Giant Header Card!)\n   ========================================================================== */\nhtml.jss-active table[data-jss-cardified=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  border: 0 !important;\n  border-collapse: separate !important;\n  background: transparent !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] thead,\nhtml.jss-active table[data-jss-cardified=\"1\"] tr[data-jss-header-row=\"1\"] {\n  display: none !important;\n  visibility: hidden !important;\n  height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] > tbody {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 10px !important;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\n/* ==========================================================================\n   Weekly Reservation Day Cards (Compact <= ~235px, Labels ABOVE Fields)\n   ========================================================================== */\nhtml.jss-active tr[data-jss-day-card=\"1\"] {\n  display: grid !important;\n  grid-template-columns: 32px minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr) !important;\n  gap: 4px 8px !important;\n  width: 100% !important;\n  padding: 8px 12px !important;\n  margin: 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n  color: var(--jss-ink) !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"][data-jss-disabled=\"1\"] {\n  background: var(--jss-disabled-bg) !important;\n  border-color: var(--jss-border) !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"][data-jss-checked=\"1\"] {\n  border-color: var(--jss-primary) !important;\n  background: #F4FBF9 !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td {\n  display: block !important;\n  border: 0 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  min-width: 0 !important;\n  text-align: start !important;\n  vertical-align: middle !important;\n}\n\n/* Row 1: Header (Checkbox + Day/Date + Status Chip) */\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"check\"] {\n  grid-row: 1 !important;\n  grid-column: 1 / 2 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  min-height: 26px !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"day\"] {\n  grid-row: 1 !important;\n  grid-column: 2 / 4 !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  min-height: 26px !important;\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.35 !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"][data-jss-has-date-col=\"1\"] > td[data-jss-col=\"day\"] {\n  grid-column: 2 / 3 !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"date\"] {\n  grid-row: 1 !important;\n  grid-column: 3 / 4 !important;\n  display: flex !important;\n  align-items: center !important;\n  min-height: 26px !important;\n  font-size: 13px !important;\n  font-weight: 600 !important;\n  color: var(--jss-muted) !important;\n  direction: ltr !important;\n  justify-content: flex-end !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"][data-jss-disabled=\"1\"] > td[data-jss-col=\"day\"] {\n  color: var(--jss-disabled-ink) !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"status\"] {\n  grid-row: 1 !important;\n  grid-column: 4 / 5 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  min-height: 26px !important;\n}\n\nhtml.jss-active .jss-status-chip {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 2px 10px !important;\n  border-radius: 999px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  line-height: 1.5 !important;\n  white-space: nowrap !important;\n  background: var(--jss-track) !important;\n  color: var(--jss-disabled-ink) !important;\n  border: 1px solid var(--jss-border) !important;\n}\n\nhtml.jss-active .jss-status-chip[data-jss-status-kind=\"active\"] {\n  background: var(--jss-success-bg) !important;\n  color: var(--jss-success) !important;\n  border-color: var(--jss-success-border) !important;\n}\n\nhtml.jss-active .jss-status-chip[data-jss-status-kind=\"locked\"] {\n  background: var(--jss-danger-bg) !important;\n  color: var(--jss-danger) !important;\n  border-color: var(--jss-danger-border) !important;\n}\n\n/* Row 2: سلف (Real label ABOVE full-width 48px select) */\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"self\"] {\n  grid-row: 2 !important;\n  grid-column: 1 / -1 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 2px !important;\n}\n\n/* Row 3: غذا (Real label ABOVE full-width 48px select) */\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"food\"] {\n  grid-row: 3 !important;\n  grid-column: 1 / -1 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 2px !important;\n}\n\nhtml.jss-active .jss-field-label {\n  display: block !important;\n  position: static !important;\n  font-size: 12px !important;\n  font-weight: 600 !important;\n  color: var(--jss-muted) !important;\n  line-height: 1.25 !important;\n  margin: 0 !important;\n  padding: 0 2px !important;\n  text-align: start !important;\n}\n\nhtml.jss-active .jss-readonly-box {\n  display: flex !important;\n  align-items: center !important;\n  min-height: 48px !important;\n  padding: 8px 12px !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background: var(--jss-disabled-ctrl) !important;\n  color: var(--jss-disabled-ink) !important;\n  font-size: 15px !important;\n}\n\n/* Row 4: Bottom Row — تعداد (inline label + 48px select) + کالری + مبلغ */\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"qty\"] {\n  grid-row: 4 !important;\n  grid-column: 1 / 3 !important;\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  gap: 6px !important;\n  min-height: 48px !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"qty\"] .jss-field-label {\n  flex-shrink: 0 !important;\n  white-space: nowrap !important;\n  padding: 0 !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"qty\"] select {\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  width: auto !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"cal\"],\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"price\"] {\n  grid-row: 4 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 1px !important;\n  min-height: 48px !important;\n  padding: 4px 6px !important;\n  background: var(--jss-bg) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: 10px !important;\n  text-align: center !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"cal\"] {\n  grid-column: 3 / 4 !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"price\"] {\n  grid-column: 4 / 5 !important;\n}\n\nhtml.jss-active .jss-stat-label {\n  display: block !important;\n  font-size: 11px !important;\n  font-weight: 600 !important;\n  color: var(--jss-muted) !important;\n  line-height: 1.25 !important;\n  white-space: nowrap !important;\n}\n\nhtml.jss-active .jss-stat-val {\n  display: block !important;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.3 !important;\n  direction: ltr !important;\n  unicode-bidi: isolate !important;\n  white-space: nowrap !important;\n}\n\n/* Hide any duplicate plain-text food column when an interactive food select exists */\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"food-dup\"] {\n  display: none !important;\n}\n\n/* ==========================================================================\n   Generic Data Tables (Transactions, ePay, Messages, etc.)\n   ========================================================================== */\nhtml.jss-active table[data-jss-cardified=\"1\"]:not([data-jss-weekly-table=\"1\"]) > tbody > tr:not([data-jss-header-row=\"1\"]) {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 2px !important;\n  width: 100% !important;\n  padding: 12px 14px !important;\n  margin: 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"]:not([data-jss-weekly-table=\"1\"]) > tbody > tr > td {\n  display: flex !important;\n  align-items: baseline !important;\n  justify-content: space-between !important;\n  gap: 12px !important;\n  border: 0 !important;\n  border-bottom: 1px solid #F2F4F7 !important;\n  padding: 6px 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  color: var(--jss-ink) !important;\n  font-size: 14px !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"]:not([data-jss-weekly-table=\"1\"]) > tbody > tr > td:last-child {\n  border-bottom: 0 !important;\n}\n\nhtml.jss-active .jss-cell-label {\n  font-size: 13px !important;\n  font-weight: 600 !important;\n  color: var(--jss-muted) !important;\n  flex-shrink: 0 !important;\n}\n\nhtml.jss-active [data-jss-empty-state=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  padding: 20px 16px !important;\n  margin: 8px 0 !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  text-align: center !important;\n  color: var(--jss-muted) !important;\n  font-size: 15px !important;\n}\n\n/* ==========================================================================\n   Sticky Save Bar (Primary Full-Width Button Above Bottom Nav)\n   ========================================================================== */\nhtml.jss-active #jss-sticky-save {\n  position: fixed !important;\n  left: 0 !important;\n  right: 0 !important;\n  bottom: calc(var(--jss-bottomnav-h) + var(--jss-safe-bottom)) !important;\n  z-index: 2147482000 !important;\n  padding: 10px 14px !important;\n  background: var(--jss-card) !important;\n  border-top: 1px solid var(--jss-border) !important;\n}\n\nhtml.jss-active .jss-sticky-save-inner {\n  max-width: 560px !important;\n  margin: 0 auto !important;\n}\n\nhtml.jss-active #jss-sticky-save-btn {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  padding: 10px 16px !important;\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-primary) !important;\n  color: #FFFFFF !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active #jss-sticky-save-btn:active {\n  background-color: var(--jss-primary-hover) !important;\n}\n\nhtml.jss-active #jss-sticky-save-btn:disabled {\n  background-color: #D0D5DD !important;\n  color: var(--jss-muted) !important;\n  cursor: not-allowed !important;\n}\n\n/* ==========================================================================\n   Bottom Navigation (Light White Bar, Top Border, 4 Items)\n   ========================================================================== */\nhtml.jss-active #jss-bottomnav {\n  position: fixed !important;\n  left: 0 !important;\n  right: 0 !important;\n  bottom: 0 !important;\n  z-index: 2147482100 !important;\n  background: var(--jss-card) !important;\n  border-top: 1px solid var(--jss-border) !important;\n  padding-bottom: var(--jss-safe-bottom) !important;\n}\n\nhtml.jss-active .jss-bottomnav-grid {\n  display: grid !important;\n  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n  max-width: 560px !important;\n  height: var(--jss-bottomnav-h) !important;\n  margin: 0 auto !important;\n  padding: 4px 6px !important;\n  gap: 4px !important;\n}\n\nhtml.jss-active .jss-nav-item {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 2px !important;\n  min-height: 48px !important;\n  padding: 4px 2px !important;\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: 10px !important;\n  background: transparent !important;\n  color: var(--jss-muted) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 12px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active .jss-nav-icon {\n  font-size: 18px !important;\n  line-height: 1.1 !important;\n}\n\nhtml.jss-active .jss-nav-item[data-jss-current=\"1\"] {\n  background: var(--jss-primary-soft) !important;\n  color: var(--jss-primary) !important;\n  font-weight: 700 !important;\n}\n\n/* ==========================================================================\n   Slide-in Navigation Drawer (Light, Simple)\n   ========================================================================== */\nhtml.jss-active #jss-drawer-backdrop {\n  position: fixed !important;\n  inset: 0 !important;\n  z-index: 2147482500 !important;\n  background: rgba(16, 24, 40, 0.42) !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  transition: opacity 150ms ease !important;\n}\n\nhtml.jss-active #jss-drawer-backdrop[data-jss-open=\"1\"] {\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\nhtml.jss-active #jss-drawer {\n  position: fixed !important;\n  top: 0 !important;\n  bottom: 0 !important;\n  right: 0 !important;\n  z-index: 2147482600 !important;\n  width: min(310px, 85vw) !important;\n  background: var(--jss-card) !important;\n  color: var(--jss-ink) !important;\n  border-left: 1px solid var(--jss-border) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  padding-top: var(--jss-safe-top) !important;\n  padding-bottom: var(--jss-safe-bottom) !important;\n  visibility: hidden !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  transition: opacity 150ms ease !important;\n}\n\nhtml.jss-active #jss-drawer[data-jss-open=\"1\"] {\n  visibility: visible !important;\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\nhtml.jss-active .jss-drawer-header {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  padding: 10px 14px !important;\n  border-bottom: 1px solid var(--jss-border) !important;\n}\n\nhtml.jss-active .jss-drawer-title {\n  margin: 0 !important;\n  font-size: 17px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n}\n\nhtml.jss-active .jss-drawer-body {\n  flex: 1 1 auto !important;\n  overflow-y: auto !important;\n  padding: 12px !important;\n}\n\nhtml.jss-active .jss-drawer-user {\n  padding: 10px 12px !important;\n  margin-bottom: 10px !important;\n  background: var(--jss-bg) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n}\n\nhtml.jss-active .jss-drawer-user-name {\n  font-size: 15px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.4 !important;\n}\n\nhtml.jss-active .jss-drawer-user-meta {\n  font-size: 13px !important;\n  color: var(--jss-muted) !important;\n  margin-top: 2px !important;\n}\n\nhtml.jss-active .jss-drawer-list {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n}\n\nhtml.jss-active .jss-drawer-footer {\n  padding: 10px 12px !important;\n  border-top: 1px solid var(--jss-border) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n\nhtml.jss-active .jss-drawer-row {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-start !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  padding: 10px 12px !important;\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background: transparent !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  font-weight: 600 !important;\n  text-align: start !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active .jss-drawer-row:active {\n  background: var(--jss-track) !important;\n}\n\nhtml.jss-active .jss-drawer-row-danger {\n  background: var(--jss-danger-bg) !important;\n  color: var(--jss-danger) !important;\n  border: 1px solid var(--jss-danger-border) !important;\n  font-weight: 700 !important;\n}\n\nhtml.jss-active .jss-drawer-group-title {\n  font-size: 13px !important;\n  color: var(--jss-muted) !important;\n  padding: 8px 4px !important;\n}\n\n/* ==========================================================================\n   Toasts (Readable, Lifted Above Bottom Nav & Sticky Save Bar)\n   ========================================================================== */\nhtml.jss-active [data-jss-toast=\"1\"] {\n  position: fixed !important;\n  left: 14px !important;\n  right: 14px !important;\n  bottom: calc(var(--jss-bottomnav-h) + var(--jss-safe-bottom) + 12px) !important;\n  z-index: 2147482300 !important;\n  max-width: 532px !important;\n  margin: 0 auto !important;\n  padding: 12px 14px !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background: var(--jss-info-bg) !important;\n  color: var(--jss-info) !important;\n  border: 1px solid var(--jss-info-border) !important;\n  box-shadow: var(--jss-shadow) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  line-height: 1.5 !important;\n}\n\nhtml.jss-active.jss-has-sticky-save [data-jss-toast=\"1\"] {\n  bottom: calc(var(--jss-bottomnav-h) + var(--jss-savebar-h) + var(--jss-safe-bottom) + 12px) !important;\n}\n\nhtml.jss-active [data-jss-toast=\"1\"][data-jss-toast-type=\"error\"] {\n  background: var(--jss-danger-bg) !important;\n  color: var(--jss-danger) !important;\n  border-color: var(--jss-danger-border) !important;\n}\n\n/* ==========================================================================\n   Login Page (Light Simple White Card, Large Captcha, Quiet Announcements)\n   ========================================================================== */\nhtml.jss-active.jss-page-login #jss-menu-btn,\nhtml.jss-active.jss-page-login #jss-bottomnav,\nhtml.jss-active.jss-page-login #jss-drawer,\nhtml.jss-active.jss-page-login #jss-drawer-backdrop {\n  display: none !important;\n}\n\nhtml.jss-active.jss-page-login form {\n  max-width: 420px !important;\n  margin: 8px auto 0 !important;\n  padding: 20px 16px !important;\n  background: var(--jss-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-shadow) !important;\n}\n\nhtml.jss-active.jss-page-login .jss-login-label {\n  display: block !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  color: var(--jss-ink) !important;\n  margin: 12px 0 6px 0 !important;\n  text-align: start !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-captcha-box=\"1\"] {\n  display: flex !important;\n  justify-content: center !important;\n  align-items: center !important;\n  margin: 14px auto 8px auto !important;\n  padding: 8px !important;\n  background: var(--jss-bg) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n}\n\nhtml.jss-active.jss-page-login img[data-jss-captcha-img=\"1\"] {\n  display: block !important;\n  width: auto !important;\n  min-width: 170px !important;\n  max-width: min(220px, 76vw) !important;\n  height: auto !important;\n  margin: 12px auto 8px auto !important;\n  padding: 6px !important;\n  background: #FFFFFF !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: 10px !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-captcha-box=\"1\"] img[data-jss-captcha-img=\"1\"] {\n  margin: 0 auto !important;\n  border: 0 !important;\n  padding: 0 !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-login-error=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  margin: 12px 0 10px 0 !important;\n  padding: 10px 12px !important;\n  background: var(--jss-danger-bg) !important;\n  border: 1px solid var(--jss-danger-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  color: var(--jss-danger) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  text-align: center !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"primary-btn\"] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  margin: 12px 0 8px 0 !important;\n  padding: 10px 16px !important;\n  border: 0 !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-primary) !important;\n  color: #FFFFFF !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"secondary-btn\"] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  margin: 8px 0 !important;\n  padding: 10px 14px !important;\n  border: 1px solid var(--jss-input-border) !important;\n  border-radius: var(--jss-radius-ctrl) !important;\n  background-color: var(--jss-card) !important;\n  color: var(--jss-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  transition: background-color 120ms ease !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"recovery-link\"] {\n  display: block !important;\n  width: 100% !important;\n  min-height: 44px !important;\n  line-height: 44px !important;\n  margin: 6px 0 !important;\n  text-align: center !important;\n  color: var(--jss-primary) !important;\n  background: transparent !important;\n  border: 0 !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  text-decoration: none !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcements-heading\"] {\n  display: block !important;\n  width: 100% !important;\n  margin: 18px 0 6px 0 !important;\n  padding: 8px 0 4px 0 !important;\n  border: 0 !important;\n  border-top: 1px solid var(--jss-border) !important;\n  background: transparent !important;\n  color: var(--jss-muted) !important;\n  font-size: 13px !important;\n  font-weight: 700 !important;\n  text-align: start !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcements-list\"] {\n  list-style: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcement-item\"] {\n  display: block !important;\n  padding: 6px 8px !important;\n  border-radius: 8px !important;\n  background: var(--jss-bg) !important;\n  color: var(--jss-ink) !important;\n  font-size: 13px !important;\n  line-height: 1.5 !important;\n  text-align: start !important;\n  text-decoration: none !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"footer\"] {\n  display: block !important;\n  margin-top: 18px !important;\n  padding-top: 10px !important;\n  border-top: 1px solid var(--jss-border) !important;\n  text-align: center !important;\n  font-size: 12px !important;\n  color: var(--jss-muted) !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"footer-link\"] {\n  display: inline !important;\n  color: var(--jss-muted) !important;\n  text-decoration: underline !important;\n  font-size: 12px !important;\n}\n\n/* ==========================================================================\n   Reduced Motion\n   ========================================================================== */\n@media (prefers-reduced-motion: reduce) {\n  html.jss-active *,\n  html.jss-active *::before,\n  html.jss-active *::after {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n\n/* Direct text suppression on status/readonly cells where an injected chip/box renders the value */\nhtml.jss-active td[data-jss-status-direct=\"1\"] {\n  font-size: 0 !important;\n  line-height: 0 !important;\n}\n\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"cal\"],\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"price\"] {\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: var(--jss-ink) !important;\n  line-height: 1.3 !important;\n}\n\nhtml.jss-active:not(.jss-page-login) label:not([data-jss-choice-row=\"1\"]):not(#jss-select-all-row):not(.jss-visually-hidden-control) {\n  display: block !important;\n  margin: 10px 0 6px 0 !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  color: var(--jss-ink) !important;\n}\n\n/* v0.4.1: legacy meal-panel wrappers (bordered box, floated/narrow columns,\n   inline widths) must never squeeze day cards. */\nhtml.jss-active [data-jss-panel-wrap=\"1\"] {\n  display: block !important;\n  position: static !important;\n  float: none !important;\n  clear: both !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  height: auto !important;\n  max-height: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n  transform: none !important;\n}\nhtml.jss-active tr[data-jss-day-card=\"1\"] select,\nhtml.jss-active tr[data-jss-day-card=\"1\"] input[type=\"text\"] {\n  position: static !important;\n  float: none !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  transform: none !important;\n}\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"day\"] {\n  white-space: normal !important;\n  overflow: visible !important;\n  text-overflow: clip !important;\n  overflow-wrap: anywhere !important;\n}\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"qty\"] select {\n  flex: 1 1 0 !important;\n  width: 100% !important;\n}\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"cal\"],\nhtml.jss-active tr[data-jss-day-card=\"1\"] > td[data-jss-col=\"price\"] {\n  min-width: 0 !important;\n  overflow: hidden !important;\n}\n";
})();

/* ==========================================================================
   Jahrom University Self-Service Mobile Skin (v0.4.1 — Simple Light Theme)
   Pure client-side, zero-network, WebForms-safe, idempotent & reversible.
   Never reads password, captcha, or Plain-named fields.
   Never logs, stores, or transmits personal data, balances, or IDs.
   ========================================================================== */
(function (root) {
  "use strict";

  var VERSION = "0.4.1";
  var STORAGE_ENABLED = "jss_v01_enabled";

  var isApplying = false;
  var observer = null;
  var debounceTimer = null;
  var savedViewportContent = null;
  var keydownBound = false;
  var movedNodes = []; // [{ node, parent, next }] for exact reverse restore on toggle-off

  // --------------------------------------------------------------------------
  // Safe localStorage helpers (boolean skin toggle ONLY; zero personal data)
  // --------------------------------------------------------------------------
  function readPref(key, fallback) {
    try {
      var val = root.localStorage && root.localStorage.getItem(key);
      if (val === "1") return true;
      if (val === "0") return false;
    } catch (_e) {
      // Ignore storage errors
    }
    return fallback;
  }

  function writePref(key, boolVal) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(key, boolVal ? "1" : "0");
      }
    } catch (_e) {
      // Ignore storage errors
    }
  }

  // --------------------------------------------------------------------------
  // Utility helpers
  // --------------------------------------------------------------------------
  function normText(el) {
    if (!el || !el.textContent) return "";
    return el.textContent.replace(/\s+/g, " ").trim();
  }

  function normOriginalText(el) {
    if (!el) return "";
    var out = "";
    var nodes = el.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) {
        out += " " + n.textContent;
      } else if (n.nodeType === 1 && !isInjected(n) && n.getAttribute("data-jss-hidden-icon") !== "1") {
        out += " " + normOriginalText(n);
      }
    }
    return out.replace(/\s+/g, " ").trim();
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

  function isOrigHidden(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.getAttribute && node.getAttribute("data-jss-orig-hidden") === "1") return true;
    return !!(node.closest && node.closest('[data-jss-orig-hidden="1"]'));
  }

  function snapshotOrigHidden() {
    if (!document.body) return;
    var alreadyActive = document.documentElement.classList.contains("jss-active");
    var all = document.body.querySelectorAll("*");
    var i, el, tag, type, hiddenByAttr, hiddenByInline, hiddenByComputed;

    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (isInjected(el)) continue;
      if (el.getAttribute("data-jss-orig-hidden") === "1") continue;
      tag = (el.tagName || "").toUpperCase();
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META" || tag === "NOSCRIPT") continue;
      if (tag === "INPUT") {
        type = (el.type || "").toLowerCase();
        if (type === "hidden") continue;
      }

      hiddenByAttr = !!el.hidden || el.getAttribute("hidden") !== null;
      hiddenByInline = !!(el.style && (el.style.display === "none" || el.style.visibility === "hidden"));
      hiddenByComputed = false;

      if (!alreadyActive && !hiddenByAttr && !hiddenByInline && typeof root.getComputedStyle === "function") {
        try {
          var cs = root.getComputedStyle(el);
          if (cs && (cs.display === "none" || cs.visibility === "hidden")) {
            hiddenByComputed = true;
          }
        } catch (_e) {
          // Ignore computedStyle errors
        }
      }

      if (hiddenByAttr || hiddenByInline || hiddenByComputed) {
        el.setAttribute("data-jss-orig-hidden", "1");
      }
    }
  }

  function moveNodeSafely(node, targetParent, beforeNode) {
    if (!node || !targetParent || node === beforeNode || node.contains(targetParent)) return false;
    if (beforeNode && node.parentElement === targetParent && node.nextElementSibling === beforeNode) {
      return false;
    }
    var alreadyRecorded = false;
    for (var i = 0; i < movedNodes.length; i++) {
      if (movedNodes[i].node === node) {
        alreadyRecorded = true;
        break;
      }
    }
    if (!alreadyRecorded && node.parentElement) {
      movedNodes.push({
        node: node,
        parent: node.parentElement,
        next: node.nextSibling
      });
    }
    targetParent.insertBefore(node, beforeNode || null);
    return true;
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
  // Page Fingerprinting (exact verified paths win over structural hints)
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

    if (hasPassword && !hasMenu && !hasPlainPass) return "login";
    if (hasPlainPass) return "change-password";
    if (hasWeeklyReservationStructure()) return "weekly-reservation";
    return "generic";
  }

  function hasWeeklyReservationStructure() {
    if (findMealControl()) return true;
    var tables = document.querySelectorAll("table");
    for (var i = 0; i < tables.length; i++) {
      if (isInjected(tables[i]) || isOrigHidden(tables[i])) continue;
      var tText = normText(tables[i]);
      if (tText.indexOf("شنبه") !== -1 && tText.indexOf("سلف") !== -1) {
        return true;
      }
    }
    return false;
  }

  function detectPageTitle(pageType) {
    var heading = document.querySelector("h1:not([data-jss-injected]), h2:not([data-jss-injected])");
    if (heading && !isInjected(heading) && !isOrigHidden(heading)) {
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
  // Live Menu, Logout & Legacy Chrome Discovery
  // --------------------------------------------------------------------------
  var KNOWN_MENU_PATH_RE = /\/(mycullinan|reservation|foodbasket|epay|survey)\/[^?#]*\.aspx/i;
  var SIDEBAR_SECTION_LABELS = ["کالینان من", "خرید غذا", "سبد غذایی", "پرداخت اینترنتی", "نظرسنجی"];

  function findMenuContainers() {
    var candidates = document.querySelectorAll(
      'nav:not([data-jss-injected]), .accordion:not([data-jss-injected]), [role="tabpanel"]:not([data-jss-injected]), aside:not([data-jss-injected]), [id*="menu" i]:not([data-jss-injected]), [class*="sidebar" i]:not([data-jss-injected])'
    );
    var out = [];
    for (var i = 0; i < candidates.length; i++) {
      if (!isInjected(candidates[i]) && !isOrigHidden(candidates[i])) out.push(candidates[i]);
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
    if (links.length < 12) {
      var all = document.querySelectorAll("a[href]");
      for (var k = 0; k < all.length; k++) {
        var cand = all[k];
        if (isInjected(cand)) continue;
        var lbl = normText(cand);
        if (!lbl || lbl === "خروج") continue;
        var knownLabel = false;
        for (var km = 0; km < KNOWN_MENU.length; km++) {
          if (lbl === KNOWN_MENU[km].label) { knownLabel = true; break; }
        }
        if ((KNOWN_MENU_PATH_RE.test(cand.getAttribute("href") || "") || knownLabel) && seen.indexOf(cand) === -1) {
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

  function containsMainContent(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = (el.tagName || "").toUpperCase();
    if (el === document.body || el === document.documentElement || tag === "FORM") return true;
    if (el.querySelector('[id*="cphMain" i], [name*="cphMain" i], .empty-grid, #jss-credit-card, #jss-meal-seg, #jss-week-bar')) {
      return true;
    }
    var inputs = el.querySelectorAll("input, select, textarea");
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i];
      if (isInjected(inp) || isOrigHidden(inp)) continue;
      var t = (inp.type || "").toLowerCase();
      if (inp.tagName === "SELECT" || inp.tagName === "TEXTAREA" ||
          (t !== "hidden" && t !== "submit" && t !== "button" && t !== "image")) {
        return true;
      }
    }
    var tables = el.querySelectorAll("table");
    for (var tb = 0; tb < tables.length; tb++) {
      if (isInjected(tables[tb]) || isOrigHidden(tables[tb])) continue;
      if (tables[tb].querySelector("th") || tables[tb].querySelectorAll("tr").length >= 3) {
        return true;
      }
    }
    var btns = el.querySelectorAll('button, input[type="submit"], input[type="button"]');
    for (var b = 0; b < btns.length; b++) {
      if (isInjected(btns[b]) || isOrigHidden(btns[b])) continue;
      var lbl = getButtonLabel(btns[b]);
      if (lbl.indexOf("ذخیره") !== -1 || lbl.indexOf("ثبت رزرو") !== -1) return true;
    }
    return false;
  }

  function hasHeaderBannerText(el) {
    if (!el) return false;
    var txt = normText(el);
    var lower = txt.toLowerCase();
    return txt.indexOf("سامانه تغذیه کالینان") !== -1 || lower.indexOf("cullinan automation") !== -1;
  }

  function findLegacySidebar() {
    var allAnchors = document.querySelectorAll("a[href]");
    var menuAnchors = [];
    var i, a, href, lbl;
    for (i = 0; i < allAnchors.length; i++) {
      a = allAnchors[i];
      if (isInjected(a)) continue;
      href = a.getAttribute("href") || "";
      lbl = normText(a);
      if (!lbl || lbl === "خروج") continue;
      if (KNOWN_MENU_PATH_RE.test(href)) {
        menuAnchors.push(a);
      }
    }

    var candidate = null;
    if (menuAnchors.length >= 3) {
      var cur = menuAnchors[0].parentElement;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        var allInside = true;
        for (i = 1; i < menuAnchors.length; i++) {
          if (!cur.contains(menuAnchors[i])) {
            allInside = false;
            break;
          }
        }
        if (allInside) {
          if (!containsMainContent(cur)) {
            candidate = cur;
          }
          break;
        }
        cur = cur.parentElement;
      }
    }

    if (!candidate) {
      var containers = findMenuContainers();
      for (i = 0; i < containers.length; i++) {
        if (containsMainContent(containers[i])) continue;
        var cTxt = normText(containers[i]);
        var hits = 0;
        for (var s = 0; s < SIDEBAR_SECTION_LABELS.length; s++) {
          if (cTxt.indexOf(SIDEBAR_SECTION_LABELS[s]) !== -1) hits++;
        }
        if (hits >= 2 || containers[i].querySelectorAll("a").length >= 3) {
          candidate = containers[i];
          break;
        }
      }
    }

    if (!candidate) return null;

    while (candidate.parentElement &&
           !containsMainContent(candidate.parentElement) &&
           !hasHeaderBannerText(candidate.parentElement)) {
      candidate = candidate.parentElement;
    }
    return candidate;
  }

  function findLegacyHeaders(sidebarEl) {
    var signals = [];
    var i, el, txt, lower;

    var bodyHeaders = document.querySelectorAll("body > header:not([data-jss-injected])");
    for (i = 0; i < bodyHeaders.length; i++) {
      if (!containsMainContent(bodyHeaders[i])) signals.push(bodyHeaders[i]);
    }

    var logoutEl = findLogoutControl();
    if (logoutEl && (!sidebarEl || !sidebarEl.contains(logoutEl))) {
      signals.push(logoutEl);
    }

    var imgs = document.querySelectorAll("img");
    for (i = 0; i < imgs.length; i++) {
      el = imgs[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (sidebarEl && sidebarEl.contains(el)) continue;
      var hint = ((el.getAttribute("src") || "") + " " + (el.getAttribute("alt") || "") + " " +
        (el.id || "") + " " + (el.className || "")).toLowerCase();
      if (hint.indexOf("captcha") !== -1) continue;
      if (hint.indexOf("cullinan") !== -1 || hint.indexOf("diamond") !== -1 ||
          hint.indexOf("logo") !== -1 || hint.indexOf("banner") !== -1 ||
          hint.indexOf("header") !== -1 || hint.indexOf("logout") !== -1 ||
          hint.indexOf("power") !== -1) {
        if (!containsMainContent(el)) signals.push(el);
      }
    }

    var textEls = document.querySelectorAll("div, header, footer, nav, section, span, p, td");
    for (i = 0; i < textEls.length; i++) {
      el = textEls[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (sidebarEl && sidebarEl.contains(el)) continue;
      if (containsMainContent(el)) continue;
      txt = normText(el);
      if (!txt || txt.length > 260) continue;
      lower = txt.toLowerCase();
      if (txt.indexOf("سامانه تغذیه کالینان") !== -1 ||
          lower.indexOf("cullinan automation") !== -1 ||
          txt.indexOf("تاریخ امروز") !== -1 ||
          lower.indexOf("cullinan feeding automation") !== -1 ||
          lower.indexOf("powered by 7diamonds") !== -1) {
        signals.push(el);
      }
    }

    var containers = [];
    for (i = 0; i < signals.length; i++) {
      var cur = signals[i];
      if (!cur || containsMainContent(cur)) continue;
      while (cur.parentElement &&
             !containsMainContent(cur.parentElement) &&
             cur.parentElement !== sidebarEl &&
             !(sidebarEl && cur.parentElement.contains(sidebarEl))) {
        cur = cur.parentElement;
      }
      if (containers.indexOf(cur) === -1) {
        containers.push(cur);
      }
    }
    return containers;
  }

  // Read credit display-only from existing sidebar/page DOM BEFORE hiding chrome.
  // Never log, store, or transmit credit values.
  function findCreditInfo(sidebarEl) {
    var sources = [];
    if (sidebarEl && !isInjected(sidebarEl)) sources.push(sidebarEl);

    var queried = document.querySelectorAll(
      'fieldset:not([data-jss-injected]), header:not([data-jss-injected]), aside:not([data-jss-injected]), [class*="credit" i]:not([data-jss-injected]), [id*="credit" i]:not([data-jss-injected]), [class*="sidebar" i]:not([data-jss-injected]), [id*="sidebar" i]:not([data-jss-injected])'
    );
    for (var q = 0; q < queried.length; q++) {
      if (sources.indexOf(queried[q]) === -1) sources.push(queried[q]);
    }

    var smallEls = document.querySelectorAll("div, span, p, li");
    for (var s = 0; s < smallEls.length; s++) {
      var se = smallEls[s];
      if (isInjected(se)) continue;
      if (se.closest && se.closest("table")) continue;
      var st = normText(se);
      if (st.length >= 6 && st.length <= 240 && st.indexOf("اعتبار") !== -1) {
        if (sources.indexOf(se) === -1) sources.push(se);
      }
    }

    var specs = [
      { label: "اعتبار سلف", re: /اعتبار\s+سلف\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/ },
      { label: "اعتبار شما", re: /اعتبار\s+شما\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/ },
      { label: "اعتبار رستوران", re: /اعتبار\s+رستوران\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/ },
      { label: "اعتبار", re: /اعتبار\s*[:：]\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/ }
    ];

    for (var p = 0; p < specs.length; p++) {
      for (var i = 0; i < sources.length; i++) {
        if (isInjected(sources[i])) continue;
        var m = normText(sources[i]).match(specs[p].re);
        if (m) {
          var unit = m[2] ? " " + m[2].replace("ريال", "ریال") : "";
          return {
            label: specs[p].label,
            amount: m[1].replace(/\s+/g, " ").trim() + unit
          };
        }
      }
    }
    return null;
  }

  // Hide redundant legacy page-body credit box (e.g. <fieldset><legend>اعتبار</legend>...)
  // after reading its display text so it never clips or duplicates our clean credit card.
  function hideLegacyCreditBlocks(pageType, creditInfo) {
    if (pageType === "login" || !creditInfo) return;
    var form = document.querySelector("form");
    if (!form) return;

    var candidates = form.querySelectorAll("fieldset, div");
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el.getAttribute("data-jss-hidden-chrome") === "1") continue;
      if (el.querySelector("input, select, textarea, table, button")) continue;
      var txt = normText(el);
      if (txt.length < 6 || txt.length > 140) continue;
      if (txt.indexOf("اعتبار") !== -1 && (txt.indexOf("ریال") !== -1 || txt.indexOf("ريال") !== -1 || txt.indexOf("تومان") !== -1)) {
        // Prefer hiding the enclosing fieldset if it only holds credit info
        var target = el;
        var fs = el.closest && el.closest("fieldset");
        if (fs && !isInjected(fs) && !fs.querySelector("input, select, textarea, table, button") && normText(fs).length <= 160) {
          target = fs;
        }
        target.setAttribute("data-jss-hidden-chrome", "1");
      }
    }
  }

  // Display-only user summary from existing sidebar DOM BEFORE hiding it.
  // Never log, store, or transmit personal data.
  function findUserSummary(sidebarEl) {
    var summary = { name: "", idLine: "" };
    if (!sidebarEl) return summary;
    var fullText = normText(sidebarEl);
    var idMatch = fullText.match(/شماره\s+شناسایی\s*[:：]?\s*([0-9۰-۹A-Za-z\-]+)/);
    if (idMatch) {
      summary.idLine = "شماره شناسایی: " + idMatch[1].trim();
    }

    var candidates = sidebarEl.querySelectorAll("div, span, p, h2, h3, h4, strong, b");
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el.querySelector && el.querySelector("a, input, ul, ol")) continue;
      if (el.closest && el.closest("a, button")) continue;
      var txt = normText(el);
      if (txt.length < 3 || txt.length > 50) continue;
      if (txt.indexOf("اعتبار") !== -1 || txt.indexOf("شماره شناسایی") !== -1 ||
          txt.indexOf("خروج") !== -1 || txt.indexOf("ریال") !== -1 ||
          txt.indexOf("ريال") !== -1 || txt.indexOf("تومان") !== -1) continue;
      if (SIDEBAR_SECTION_LABELS.indexOf(txt) !== -1) continue;
      if (/^[0-9۰-۹,٬\.\s\-\/]+$/.test(txt)) continue;
      summary.name = txt;
      break;
    }
    return summary;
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


  var KNOWN_MENU = [
    { label: "پروفایل من", path: "/MyCullinan/MyProfile.aspx" },
    { label: "تراکنش های من", path: "/MyCullinan/MyTransaction.aspx" },
    { label: "پرداخت های اینترنتی من", path: "/MyCullinan/MyePayList.aspx" },
    { label: "پیام های من", path: "/MyCullinan/MyMessage.aspx" },
    { label: "تغییر کلمه عبور و تلفن همراه و Email", path: "/MyCullinan/ChangePassword.aspx" },
    { label: "خرید هفتگی غذا", path: "/Reservation/Reservation.aspx" },
    { label: "دریافت کد فراموشی", path: "/Reservation/ForgotReceipt.aspx" },
    { label: "خرید روزفروش", path: "/Reservation/DailyReservation.aspx" },
    { label: "خرید از سبد غذایی", path: "/FoodBasket/FoodBasketBuy.aspx" },
    { label: "فروش به سبد غذایی", path: "/FoodBasket/FoodBasketSale.aspx" },
    { label: "افزایش اعتبار اینترنتی", path: "/ePay/ePay_Payment.aspx" },
    { label: "پاسخ به نظرسنجی", path: "/Survey/Survey_Answer.aspx" }
  ];
  var MEAL_NAMES = ["صبحانه", "ناهار", "شام"];

  // True visibility per the SITE's own styles (ignores our visually-hidden
  // class and orig-hidden snapshot marks, which must never decide this).
  function isSiteVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    var cur = el;
    while (cur && cur !== document.documentElement) {
      if (cur.hidden) return false;
      var st = (cur.getAttribute && cur.getAttribute("style")) || "";
      if (/display\s*:\s*none/i.test(st) || /visibility\s*:\s*hidden/i.test(st)) return false;
      if (typeof root.getComputedStyle === "function" && !cur.classList.contains("jss-visually-hidden-control")) {
        try {
          var cs = root.getComputedStyle(cur);
          if (cs && (cs.display === "none" || cs.visibility === "hidden")) return false;
        } catch (_e) {}
      }
      cur = cur.parentElement;
    }
    return true;
  }

  function navigateKnown(path) {
    try { root.location.href = path; } catch (_e) {}
  }

  // Prefer a live menu anchor; ALWAYS fall back to the verified known path.
  function goToMenuTarget(pathHints, textHints, fallbackPath) {
    var live = matchNavLink(findMenuLinks(), pathHints, textHints);
    if (live) { triggerOriginalLink(live); return true; }
    navigateKnown(fallbackPath);
    return true;
  }

  // --------------------------------------------------------------------------
  // Shell: Legacy Chrome Hiding, Top Bar, Credit Card, Bottom Nav, Drawer
  // --------------------------------------------------------------------------
  function hideLegacyChrome(pageType, chromeInfo) {
    if (pageType === "login") return;
    if (chromeInfo) {
      if (chromeInfo.sidebar && !containsMainContent(chromeInfo.sidebar)) {
        chromeInfo.sidebar.setAttribute("data-jss-hidden-chrome", "1");
      }
      if (chromeInfo.headers && chromeInfo.headers.length) {
        for (var h = 0; h < chromeInfo.headers.length; h++) {
          if (!containsMainContent(chromeInfo.headers[h])) {
            chromeInfo.headers[h].setAttribute("data-jss-hidden-chrome", "1");
          }
        }
      }
    }
    var headers = document.querySelectorAll("body > header:not([data-jss-injected])");
    for (var i = 0; i < headers.length; i++) {
      if (!containsMainContent(headers[i])) {
        headers[i].setAttribute("data-jss-hidden-chrome", "1");
      }
    }
    var navs = document.querySelectorAll("nav.accordion:not([data-jss-injected]), body > nav:not([data-jss-injected])");
    for (var j = 0; j < navs.length; j++) {
      if (!containsMainContent(navs[j])) {
        navs[j].setAttribute("data-jss-hidden-chrome", "1");
      }
    }
    var containers = findMenuContainers();
    for (var c = 0; c < containers.length; c++) {
      var el = containers[c];
      if (el.getAttribute("data-jss-hidden-chrome") === "1") continue;
      if (containsMainContent(el)) continue;
      var tag = (el.tagName || "").toUpperCase();
      var hint = ((el.className || "") + " " + (el.id || "")).toLowerCase();
      var chromeLike = tag === "ASIDE" || tag === "NAV" || tag === "HEADER" ||
        hint.indexOf("sidebar") !== -1 || hint.indexOf("side-bar") !== -1 ||
        hint.indexOf("accordion") !== -1;
      if (!chromeLike) continue;
      var menuAnchors = 0;
      var anchors = el.querySelectorAll("a");
      for (var a = 0; a < anchors.length; a++) {
        if (!isInjected(anchors[a]) && normText(anchors[a]) && normText(anchors[a]) !== "خروج") menuAnchors++;
      }
      if (menuAnchors >= 3) el.setAttribute("data-jss-hidden-chrome", "1");
    }
  }

  function normalizeAuthenticatedLayout(pageType) {
    if (pageType === "login") return;
    var form = document.querySelector("form");
    if (!form) return;

    var mainAnchor = form.querySelector('[id*="cphMain" i], [name*="cphMain" i], table[data-jss-cardified="1"], .empty-grid, fieldset, select, textarea');
    if (mainAnchor && (mainAnchor.tagName === "INPUT" || mainAnchor.tagName === "SELECT" || mainAnchor.tagName === "TEXTAREA")) {
      mainAnchor = mainAnchor.parentElement;
    }
    var cur = mainAnchor;
    while (cur && cur !== form && cur !== document.body && cur !== document.documentElement) {
      if (!isInjected(cur) && !isOrigHidden(cur) && cur.getAttribute("data-jss-hidden-chrome") !== "1") {
        cur.setAttribute("data-jss-main-wrap", "1");
        setInlineImportant(cur, "width", "100%");
        setInlineImportant(cur, "max-width", "100%");
        setInlineImportant(cur, "min-width", "0");
        setInlineImportant(cur, "float", "none");
        setInlineImportant(cur, "margin-right", "0");
        setInlineImportant(cur, "margin-left", "0");
        setInlineImportant(cur, "background-color", "transparent");
        setInlineImportant(cur, "background-image", "none");
        setInlineImportant(cur, "color", "#17202A");
      }
      cur = cur.parentElement;
    }

    var wrappers = form.querySelectorAll("div, main, section, article, p, span");
    for (var i = 0; i < wrappers.length; i++) {
      var w = wrappers[i];
      if (isInjected(w) || isOrigHidden(w)) continue;
      if (w.getAttribute("data-jss-hidden-chrome") === "1" ||
          (w.closest && w.closest('[data-jss-hidden-chrome="1"]'))) continue;
      if (w.getAttribute("data-jss-toast") === "1" ||
          w.getAttribute("data-jss-empty-state") === "1" ||
          w.getAttribute("data-jss-rules-notice") === "1" ||
          w.classList.contains("jss-visually-hidden-control")) continue;

      var rawStyle = (w.getAttribute("style") || "").toLowerCase();
      if (rawStyle.indexOf("background") !== -1 || rawStyle.indexOf("float") !== -1 ||
          rawStyle.indexOf("width") !== -1 || rawStyle.indexOf("margin") !== -1 ||
          rawStyle.indexOf("color") !== -1) {
        setInlineImportant(w, "background-color", "transparent");
        setInlineImportant(w, "background-image", "none");
        setInlineImportant(w, "float", "none");
        if (rawStyle.indexOf("width") !== -1 || rawStyle.indexOf("float") !== -1) {
          setInlineImportant(w, "width", "100%");
          setInlineImportant(w, "min-width", "0");
        }
        setInlineImportant(w, "max-width", "100%");
        setInlineImportant(w, "color", "#17202A");
      }
    }
  }

  function buildOrUpdateTopBar(pageType) {
    var existing = document.getElementById("jss-topbar");
    var titleText = detectPageTitle(pageType);

    if (!existing) {
      existing = createEl("header", { id: "jss-topbar", role: "banner" });
      var row = createEl("div", { class: "jss-topbar-row" });
      var start = createEl("div", { id: "jss-topbar-start", class: "jss-topbar-start" });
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
      document.body.insertBefore(existing, document.body.firstChild);
    }

    var existingMenuBtn = document.getElementById("jss-menu-btn");
    if (pageType === "login") {
      if (existingMenuBtn) existingMenuBtn.remove();
    } else if (!existingMenuBtn) {
      var startEl = document.getElementById("jss-topbar-start");
      if (startEl) {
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
        startEl.insertBefore(menuBtn, startEl.firstChild);
      }
    }

    var titleNode = document.getElementById("jss-topbar-title");
    if (titleNode && titleNode.textContent !== titleText) {
      titleNode.textContent = titleText;
    }
  }

  // Q2: One simple white credit card in normal flow, single line, display-only
  function buildOrUpdateCreditCard(pageType, creditInfo) {
    var existing = document.getElementById("jss-credit-card");
    if (pageType === "login" || !creditInfo) {
      if (existing) existing.remove();
      return;
    }

    var form = document.querySelector("form") || document.body;
    if (!existing) {
      existing = createEl("div", {
        id: "jss-credit-card",
        role: "status",
        "aria-label": "اعتبار"
      });
      existing.appendChild(createEl("span", { id: "jss-credit-label", class: "jss-credit-label" }, creditInfo.label));
      existing.appendChild(createEl("span", { id: "jss-credit-value", class: "jss-credit-value" }, creditInfo.amount));
      form.insertBefore(existing, form.firstChild);
    } else {
      var lblEl = document.getElementById("jss-credit-label");
      var valEl = document.getElementById("jss-credit-value");
      if (lblEl && lblEl.textContent !== creditInfo.label) lblEl.textContent = creditInfo.label;
      if (valEl && valEl.textContent !== creditInfo.amount) valEl.textContent = creditInfo.amount;
      if (existing.parentNode === form && form.firstChild !== existing) {
        form.insertBefore(existing, form.firstChild);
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
    var dailyBasketLink = matchNavLink(links, ["/foodbasket/foodbasketbuy.aspx", "/foodbasket/"], ["خرید از سبد", "سبد غذایی"]);
    var creditLink = matchNavLink(links, ["/epay/epay_payment.aspx"], ["افزایش اعتبار", "پرداخت اینترنتی"]);

    if (!existing) {
      existing = createEl("nav", {
        id: "jss-bottomnav",
        "aria-label": "ناوبری پایین"
      });
      var grid = createEl("div", { class: "jss-bottomnav-grid" });

      var items = [
        { id: "jss-nav-reserve", label: "رزرو", icon: "🍽️", key: "reserve" },
        { id: "jss-nav-daily", label: "سبد", icon: "🛒", key: "daily" },
        { id: "jss-nav-credit", label: "اعتبار", icon: "💳", key: "credit" },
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
            if (item.key === "reserve") {
              goToMenuTarget(["/reservation/reservation.aspx"], ["رزرو", "خرید هفتگی"], "/Reservation/Reservation.aspx");
            } else if (item.key === "daily") {
              goToMenuTarget(["/foodbasket/foodbasketbuy.aspx", "/foodbasket/"], ["خرید از سبد", "سبد غذایی"], "/FoodBasket/FoodBasketBuy.aspx");
            } else if (item.key === "credit") {
              goToMenuTarget(["/epay/epay_payment.aspx"], ["افزایش اعتبار", "پرداخت اینترنتی"], "/ePay/ePay_Payment.aspx");
            }
          });
          grid.appendChild(btn);
        })(items[i]);
      }

      existing.appendChild(grid);
      document.body.appendChild(existing);
    }

    var mapState = [
      { id: "jss-nav-reserve", active: pageType === "weekly-reservation", link: reserveLink },
      { id: "jss-nav-daily", active: pageType === "daily-sale" || pageType === "food-basket", link: dailyBasketLink },
      { id: "jss-nav-credit", active: pageType === "increase-credit" || pageType === "transactions" || pageType === "epay-list", link: creditLink }
    ];
    for (var s = 0; s < mapState.length; s++) {
      var btnEl = document.getElementById(mapState[s].id);
      if (!btnEl) continue;
      btnEl.setAttribute("data-jss-current", mapState[s].active ? "1" : "0");
      var fallbacks = { "jss-nav-reserve": "/Reservation/Reservation.aspx", "jss-nav-daily": "/FoodBasket/FoodBasketBuy.aspx", "jss-nav-credit": "/ePay/ePay_Payment.aspx" };
      btnEl.setAttribute("data-jss-resolved-href",
        mapState[s].link ? (mapState[s].link.getAttribute("href") || fallbacks[mapState[s].id]) : fallbacks[mapState[s].id]);
    }
  }

  function buildOrUpdateDrawer(pageType, userSummary) {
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
        } else if (typeof root.__doPostBack === "function") {
          root.__doPostBack("ctl00$logout", "");
        }
      });
      footer.appendChild(logoutBtn);

      drawer.appendChild(footer);
      document.body.appendChild(drawer);
    }

    var logoutEl = document.getElementById("jss-drawer-logout-btn");
    if (logoutEl) {
      logoutEl.style.display = "flex";
    }

    var drawerBody = document.getElementById("jss-drawer-body");
    if (drawerBody) {
      var links = findMenuLinks();
      var uName = (userSummary && userSummary.name) ? userSummary.name : "";
      var uId = (userSummary && userSummary.idLine) ? userSummary.idLine : "";
      var sig = uName + "#" + uId + "::";
      for (var i = 0; i < links.length; i++) {
        sig += normText(links[i]) + "|" + (links[i].getAttribute("href") || "") + ";";
      }
      if (drawerBody.getAttribute("data-jss-menu-sig") !== sig) {
        drawerBody.setAttribute("data-jss-menu-sig", sig);
        drawerBody.textContent = "";
        if (uName || uId) {
          var userCard = createEl("div", { id: "jss-drawer-user", class: "jss-drawer-user" });
          if (uName) {
            userCard.appendChild(createEl("div", { class: "jss-drawer-user-name" }, uName));
          }
          if (uId) {
            userCard.appendChild(createEl("div", { class: "jss-drawer-user-meta" }, uId));
          }
          drawerBody.appendChild(userCard);
        }
        var list = createEl("div", { class: "jss-drawer-list" });
        // Always render all 12 verified destinations; prefer live anchors.
        for (var j = 0; j < KNOWN_MENU.length; j++) {
          (function (known) {
            var live = matchNavLink(links, [known.path.toLowerCase()], [known.label]);
            var rowBtn = createEl("button", {
              type: "button",
              class: "jss-drawer-row",
              "data-jss-injected-btn": "1",
              "data-jss-known-path": known.path
            }, known.label);
            rowBtn.addEventListener("click", function () {
              closeDrawer();
              var liveNow = matchNavLink(findMenuLinks(), [known.path.toLowerCase()], [known.label]);
              if (liveNow) triggerOriginalLink(liveNow);
              else navigateKnown(known.path);
            });
            list.appendChild(rowBtn);
          })(KNOWN_MENU[j]);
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
  // Login Page Enhancement (Light Theme; preserves B1–B7 fixes)
  // Never reads password, captcha, or Plain-named input .value!
  // --------------------------------------------------------------------------
  function inputHint(el) {
    return ((el.getAttribute("name") || "") + " " + (el.id || "") + " " +
      (el.getAttribute("placeholder") || "") + " " +
      (el.getAttribute("data-jss-saved-placeholder") || "") + " " +
      (el.getAttribute("autocomplete") || "")).toLowerCase();
  }

  function findLoginInputs(form) {
    var inputs = form.querySelectorAll("input");
    var out = { username: null, password: null, captcha: null, text: [] };
    var i, el, type, hint;
    for (i = 0; i < inputs.length; i++) {
      el = inputs[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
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
    if (!out.username && out.text.length) out.username = out.text[0];
    if (!out.captcha && out.password) {
      var seenPassword = false;
      for (i = 0; i < inputs.length; i++) {
        if (isOrigHidden(inputs[i])) continue;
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
      if (isInjected(img) || isOrigHidden(img)) continue;
      var hint = ((img.getAttribute("src") || "") + " " + (img.id || "") + " " +
        (img.getAttribute("alt") || "") + " " + (img.className || "")).toLowerCase();
      var score = 0;
      if (hint.indexOf("captcha") !== -1) score += 100;
      if (hint.indexOf("security") !== -1 || hint.indexOf("کد") !== -1) score += 60;
      if (hint.indexOf("banner") !== -1 || hint.indexOf("logo") !== -1 ||
          hint.indexOf("header") !== -1) score -= 80;
      var w = img.naturalWidth || img.width || 0;
      var renderedW = img.getBoundingClientRect ? img.getBoundingClientRect().width : 0;
      if ((w && w <= 320) || (renderedW && renderedW <= 280)) score += 25;
      if (w >= 480 || renderedW >= 320) score -= 60;
      if (captchaIdx !== -1) {
        var dist = Math.abs(domIndex(img) - captchaIdx);
        score += Math.max(0, 40 - dist);
        if (domIndex(img) < captchaIdx) score += 5;
      }
      if (form.contains(img)) score += 10;
      if (score > bestScore) { bestScore = score; best = img; }
    }
    return bestScore > 0 ? best : null;
  }

  function classifyLoginElements(form, captchaImg) {
    var result = { primaryBtn: null, errorNode: null };
    var i, el, txt;

    var headingCandidates = form.querySelectorAll("h1, h2, h3, h4, button, a, span, div, p, input[type='button'], input[type='submit']");
    for (i = 0; i < headingCandidates.length; i++) {
      el = headingCandidates[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el.querySelector && el.querySelector("input, ul, ol")) continue;
      txt = getButtonLabel(el);
      if (txt === "اطلاعیه ها" || txt === "اطلاعیه‌ها" || txt === "اطلاعیه‌ها و اخبار" || txt === "اطلاعیه") {
        el.setAttribute("data-jss-role", "announcements-heading");
      }
    }

    var lists = form.querySelectorAll("ul, ol");
    for (i = 0; i < lists.length; i++) {
      var list = lists[i];
      if (isInjected(list) || isOrigHidden(list)) continue;
      if (list.querySelector("input")) continue;
      list.setAttribute("data-jss-role", "announcements-list");
      var listItems = list.querySelectorAll("li");
      for (var li = 0; li < listItems.length; li++) {
        var itemEl = listItems[li];
        if (isInjected(itemEl) || isOrigHidden(itemEl)) continue;
        var linkInLi = itemEl.querySelector("a, button");
        if (linkInLi && !isInjected(linkInLi)) {
          linkInLi.setAttribute("data-jss-role", "announcement-item");
        } else if (normText(itemEl)) {
          itemEl.setAttribute("data-jss-role", "announcement-item");
        }
      }
    }

    var allAnchors = form.querySelectorAll("a");
    for (i = 0; i < allAnchors.length; i++) {
      el = allAnchors[i];
      if (isInjected(el) || isOrigHidden(el) || el.getAttribute("data-jss-role")) continue;
      if (captchaImg && el.contains(captchaImg)) continue;
      txt = normText(el);
      if (/(?:13|14|۱۳|۱۴)[0-9۰-۹]{2}\/[0-9۰-۹]{1,2}\/[0-9۰-۹]{1,2}/.test(txt) ||
          (txt.indexOf("اطلاعیه") !== -1 && txt.length > 10)) {
        el.setAttribute("data-jss-role", "announcement-item");
      }
    }

    var footerCandidates = document.querySelectorAll("footer, div, p, span, td");
    var footerNodes = [];
    for (i = 0; i < footerCandidates.length; i++) {
      el = footerCandidates[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el === form || el === document.body) continue;
      if (el.querySelector && el.querySelector("input, form, ul, ol")) continue;
      txt = normText(el);
      if (!txt || txt.length > 180) continue;
      if (txt.indexOf("پدیده عصر فناوری") !== -1 ||
          txt.toLowerCase().indexOf("powered by") !== -1 ||
          txt.indexOf("تمامی حقوق") !== -1) {
        footerNodes.push(el);
      }
    }
    for (i = 0; i < footerNodes.length; i++) {
      var fn = footerNodes[i];
      var hasInnerMatch = false;
      for (var k = 0; k < footerNodes.length; k++) {
        if (k !== i && fn.contains(footerNodes[k])) {
          hasInnerMatch = true;
          break;
        }
      }
      if (!hasInnerMatch) {
        var pEl = fn.parentElement;
        if (pEl && pEl !== form && pEl !== document.body &&
            !pEl.querySelector("input, ul, ol") && normText(pEl).length <= 180 &&
            (normText(pEl).toLowerCase().indexOf("powered by") !== -1 ||
             normText(pEl).indexOf("پدیده عصر فناوری") !== -1)) {
          pEl.setAttribute("data-jss-role", "footer");
        } else {
          fn.setAttribute("data-jss-role", "footer");
        }
      }
    }
    var footerLinks = document.querySelectorAll('[data-jss-role="footer"] a, a');
    for (i = 0; i < footerLinks.length; i++) {
      el = footerLinks[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      txt = normText(el);
      if ((el.closest && el.closest('[data-jss-role="footer"]')) ||
          txt.indexOf("پدیده عصر فناوری") !== -1) {
        el.setAttribute("data-jss-role", "footer-link");
      }
    }

    var actionEls = form.querySelectorAll('button, input[type="submit"], input[type="button"], a');
    var fallbackPrimary = null;

    for (i = 0; i < actionEls.length; i++) {
      el = actionEls[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el.getAttribute("data-jss-role")) continue;
      if (captchaImg && el.contains(captchaImg)) continue;

      var tag = (el.tagName || "").toUpperCase();
      txt = getButtonLabel(el);
      if (!txt) continue;

      if (txt.indexOf("بازیابی") !== -1 || txt.indexOf("فراموشی") !== -1 || txt.indexOf("فراموش") !== -1) {
        el.setAttribute("data-jss-role", "recovery-link");
        continue;
      }

      if (txt.indexOf("سمت سرور") !== -1 ||
          txt.indexOf("پنجره") !== -1 ||
          txt.indexOf("خدمات هوشمند") !== -1 ||
          txt.indexOf("یکپارچه") !== -1 ||
          txt.indexOf("احراز هویت") !== -1 ||
          txt.toLowerCase().indexOf("sso") !== -1) {
        el.setAttribute("data-jss-role", "secondary-btn");
        continue;
      }

      if (!result.primaryBtn && (txt === "ورود" || txt === "ورود به سامانه" || txt === "ورود کاربر")) {
        el.setAttribute("data-jss-role", "primary-btn");
        result.primaryBtn = el;
        continue;
      }

      if (!fallbackPrimary && (tag === "BUTTON" || (tag === "INPUT" && (el.type || "").toLowerCase() === "submit"))) {
        fallbackPrimary = el;
      } else if (tag === "BUTTON" || tag === "INPUT") {
        el.setAttribute("data-jss-role", "secondary-btn");
      }
    }

    if (!result.primaryBtn && fallbackPrimary) {
      fallbackPrimary.setAttribute("data-jss-role", "primary-btn");
      result.primaryBtn = fallbackPrimary;
    } else if (fallbackPrimary && fallbackPrimary !== result.primaryBtn && !fallbackPrimary.getAttribute("data-jss-role")) {
      fallbackPrimary.setAttribute("data-jss-role", "secondary-btn");
    }

    var errCandidates = form.querySelectorAll('span, div, p, label, [role="alert"]');
    var bestErr = null;
    for (i = 0; i < errCandidates.length; i++) {
      el = errCandidates[i];
      if (isInjected(el) || isOrigHidden(el)) continue;
      if (el.getAttribute("data-jss-role")) continue;
      if (el.closest && el.closest('[data-jss-role="announcements-list"], [data-jss-role="footer"]')) continue;
      if (el.querySelector && el.querySelector("input, select, textarea, button, ul, ol")) continue;
      txt = normText(el);
      if (txt.length < 5 || txt.length > 220) continue;

      var idClass = ((el.id || "") + " " + (el.className || "")).toLowerCase();
      var looksLikeError =
        txt.indexOf("صحیح نمی باشد") !== -1 ||
        txt.indexOf("صحیح نمی‌باشد") !== -1 ||
        txt.indexOf("کد امنیتی صحیح") !== -1 ||
        txt.indexOf("نامعتبر") !== -1 ||
        txt.indexOf("اشتباه") !== -1 ||
        txt.indexOf("خطا") !== -1 ||
        txt.indexOf("الزامی") !== -1 ||
        idClass.indexOf("error") !== -1 ||
        idClass.indexOf("validator") !== -1 ||
        el.getAttribute("role") === "alert";

      if (looksLikeError) {
        if (!bestErr || txt.length < normText(bestErr).length) {
          bestErr = el;
        }
      }
    }
    if (bestErr) {
      bestErr.setAttribute("data-jss-login-error", "1");
      result.errorNode = bestErr;
    }

    return result;
  }

  function enhanceLoginPage() {
    var form = document.querySelector("form");
    if (!form) return;

    var fields = findLoginInputs(form);
    var captchaImg = findCaptchaImage(form, fields.captcha);
    var roles = classifyLoginElements(form, captchaImg);

    var imgs = document.querySelectorAll("img");
    var i, img;
    for (i = 0; i < imgs.length; i++) {
      img = imgs[i];
      if (isInjected(img) || isOrigHidden(img) || img === captchaImg) continue;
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

    var containers = form.querySelectorAll("div, section, table, tbody, tr, td, th, span, p");
    for (i = 0; i < containers.length; i++) {
      var c = containers[i];
      if (isInjected(c) || isOrigHidden(c)) continue;
      if (c.getAttribute("data-jss-login-error") === "1") continue;
      if (c.getAttribute("data-jss-role")) continue;
      setInlineImportant(c, "background-image", "none");
      setInlineImportant(c, "background-color", "transparent");
      setInlineImportant(c, "box-shadow", "none");
      setInlineImportant(c, "padding", "0");
      setInlineImportant(c, "margin", "0");
      setInlineImportant(c, "float", "none");
      setInlineImportant(c, "max-width", "100%");
    }

    if (captchaImg) {
      captchaImg.setAttribute("data-jss-captcha-img", "1");
      captchaImg.removeAttribute("data-jss-login-decor");
      var node = captchaImg;
      var parent = captchaImg.parentElement;
      if (parent && parent !== form && !parent.querySelector("input, select, textarea") &&
          !normText(parent)) {
        node = parent;
        if (parent.tagName !== "A" && parent.tagName !== "BUTTON") {
          parent.setAttribute("data-jss-captcha-box", "1");
        }
      }
      if (fields.captcha && fields.captcha.parentElement &&
          node !== fields.captcha && !node.contains(fields.captcha)) {
        moveNodeSafely(node, fields.captcha.parentElement, fields.captcha);
      }
    }

    // Light-theme visible inputs ONLY (never touch originally-hidden inputs)
    var styled = [fields.username, fields.password, fields.captcha];
    for (i = 0; i < fields.text.length; i++) {
      if (styled.indexOf(fields.text[i]) === -1) styled.push(fields.text[i]);
    }
    for (i = 0; i < styled.length; i++) {
      var input = styled[i];
      if (!input || isOrigHidden(input)) continue;
      setInlineImportant(input, "display", "block");
      setInlineImportant(input, "width", "100%");
      setInlineImportant(input, "max-width", "100%");
      setInlineImportant(input, "min-height", "48px");
      setInlineImportant(input, "height", "48px");
      setInlineImportant(input, "margin", "0 0 8px 0");
      setInlineImportant(input, "padding", "10px 14px");
      setInlineImportant(input, "border", "1px solid #D0D5DD");
      setInlineImportant(input, "border-radius", "12px");
      setInlineImportant(input, "background-color", "#FFFFFF");
      setInlineImportant(input, "background-image", "none");
      setInlineImportant(input, "color", "#17202A");
      setInlineImportant(input, "-webkit-text-fill-color", "#17202A");
      setInlineImportant(input, "caret-color", "#0E9384");
      setInlineImportant(input, "font-size", "16px");
      setInlineImportant(input, "text-align", "start");
      setInlineImportant(input, "box-shadow", "none");
      setInlineImportant(input, "box-sizing", "border-box");
    }

    var labelSpecs = [
      { el: fields.username, key: "username", fallback: "نام کاربری" },
      { el: fields.password, key: "password", fallback: "گذرواژه" },
      { el: fields.captcha, key: "captcha", fallback: "کد امنیتی" }
    ];
    for (i = 0; i < labelSpecs.length; i++) {
      var spec = labelSpecs[i];
      if (!spec.el || !spec.el.parentElement || isOrigHidden(spec.el)) continue;

      var origPh = (spec.el.getAttribute("data-jss-saved-placeholder") ||
        spec.el.getAttribute("placeholder") || "").trim();
      var existingLabelNode = (spec.el.id && form.querySelector('label[for="' + spec.el.id + '"]')) ||
        (spec.el.closest && spec.el.closest("label")) || null;
      var visibleLabelText = existingLabelNode ? normText(existingLabelNode) : "";

      if (!visibleLabelText) {
        visibleLabelText = origPh || spec.fallback;
        if (!form.querySelector('[data-jss-label-for="' + spec.key + '"]')) {
          var lab = createEl("div", {
            class: "jss-login-label",
            "data-jss-label-for": spec.key,
            "aria-hidden": "true"
          }, visibleLabelText);
          spec.el.parentElement.insertBefore(lab, spec.el);
        }
      }

      if (!spec.el.getAttribute("aria-label")) {
        spec.el.setAttribute("aria-label", visibleLabelText);
        spec.el.setAttribute("data-jss-aria-added", "1");
      }

      var currentPh = (spec.el.getAttribute("placeholder") || "").trim();
      if (currentPh && visibleLabelText &&
          (currentPh === visibleLabelText ||
           currentPh.indexOf(visibleLabelText) !== -1 ||
           visibleLabelText.indexOf(currentPh) !== -1)) {
        if (spec.el.getAttribute("data-jss-saved-placeholder") === null) {
          spec.el.setAttribute("data-jss-saved-placeholder", currentPh);
        }
        spec.el.setAttribute("placeholder", "");
      }
    }

    if (roles.errorNode && roles.primaryBtn && roles.primaryBtn.parentElement &&
        roles.errorNode !== roles.primaryBtn && !roles.errorNode.contains(roles.primaryBtn)) {
      moveNodeSafely(roles.errorNode, roles.primaryBtn.parentElement, roles.primaryBtn);
    }
  }

  // --------------------------------------------------------------------------
  // Weekly Reservation: Meal Segmented, Week Bar, Select-All, Compact Day Cards
  // --------------------------------------------------------------------------
  function findMealControl() {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel)) continue;
      if (sel.closest && sel.closest("table")) continue;
      var optText = "";
      for (var j = 0; j < sel.options.length; j++) {
        optText += " " + normText(sel.options[j]);
      }
      if (optText.indexOf("صبحانه") !== -1 && optText.indexOf("ناهار") !== -1) {
        return { kind: "select", el: sel };
      }
    }

    var meals = ["صبحانه", "ناهار", "شام"];
    var found = {};
    var hosts = [];
    var count = 0;
    var labels = document.querySelectorAll("label, a, button, [role='tab'], li, span, div, input[type='radio'], input[type='submit'], input[type='button']");
    for (var k = 0; k < labels.length; k++) {
      var node = labels[k];
      if (isInjected(node)) continue;
      if (node.closest && node.closest('[data-jss-hidden-chrome="1"], table')) continue;
      // A meal heading inside a panel that contains a table is NOT a tab.
      var panelAncestor = node.parentElement;
      var insideMealPanel = false;
      for (var pa = 0; pa < 4 && panelAncestor; pa++) {
        if (panelAncestor.querySelector && panelAncestor.querySelector("table")) { insideMealPanel = true; break; }
        panelAncestor = panelAncestor.parentElement;
      }
      if (insideMealPanel && node.tagName !== "A" && node.tagName !== "BUTTON" && node.tagName !== "LABEL" && node.tagName !== "INPUT") continue;
      var txt = node.tagName === "INPUT" ? getButtonLabel(node) : normText(node);
      if (!txt && node.tagName === "INPUT" && node.id) {
        var assoc = document.querySelector('label[for="' + node.id + '"]');
        if (assoc) txt = normText(assoc);
      }
      for (var m = 0; m < meals.length; m++) {
        if ((txt === meals[m] || (txt.indexOf(meals[m]) === 0 && txt.length <= meals[m].length + 3)) && !found[meals[m]]) {
          var radio = node.tagName === "LABEL"
            ? (node.querySelector('input[type="radio"]') || (node.htmlFor ? document.getElementById(node.htmlFor) : null))
            : null;
          found[meals[m]] = radio || node;
          hosts.push(node);
          if (radio && hosts.indexOf(radio) === -1) hosts.push(radio);
          var liWrap = node.closest && node.closest("li");
          if (liWrap && !liWrap.querySelector("table") && normText(liWrap) === meals[m] && hosts.indexOf(liWrap) === -1) {
            hosts.push(liWrap);
          }
          count++;
        }
      }
    }
    if (count >= 2) {
      return { kind: "tabs", controls: found, hosts: hosts };
    }
    return null;
  }

  function hideLegacyMealHosts(meal) {
    if (meal.kind === "select") {
      var wrap = meal.el.closest("label") || meal.el;
      wrap.classList.add("jss-visually-hidden-control");
      return;
    }
    if (meal.kind === "tabs") {
      var list = meal.hosts || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i] && !isInjected(list[i])) {
          list[i].classList.add("jss-visually-hidden-control");
        }
      }
      // If all meal tabs sit inside a dedicated tab-strip container (e.g. <ul> or <div>)
      // that contains NO table, save button, or other form controls, hide the strip too
      // so no empty white tab box or border remains visible (Bug Q1).
      if (list.length >= 2 && list[0].parentElement) {
        var cur = list[0].parentElement;
        while (cur && cur !== document.body && cur.tagName !== "FORM") {
          var allInside = true;
          for (var j = 1; j < list.length; j++) {
            if (!cur.contains(list[j])) { allInside = false; break; }
          }
          if (allInside) {
            var hasOtherContent = !!cur.querySelector("table, select, textarea, input[type='checkbox'], input[type='text'], input[type='submit']");
            if (!hasOtherContent && normText(cur).length <= 60) {
              cur.classList.add("jss-visually-hidden-control");
            }
            break;
          }
          cur = cur.parentElement;
        }
      }
    }
  }

  function enhanceMealSegmentedControl() {
    var meal = findMealControl();
    var existing = document.getElementById("jss-meal-seg");

    var form = document.querySelector("form") || document.body;
    var mealsOrder = ["صبحانه", "ناهار", "شام"]; // RTL: first item is rightmost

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
            if (!currentMeal) {
              // Last resort: any clickable whose text is exactly this meal.
              var cands = document.querySelectorAll("a, button, label, [role='tab'], li, span, div");
              for (var ci = 0; ci < cands.length; ci++) {
                if (isInjected(cands[ci])) continue;
                if (cands[ci].closest && cands[ci].closest("table")) continue;
                if (normText(cands[ci]) === mealName) { cands[ci].click(); break; }
              }
              setTimeout(function () { applySkin(); }, 120);
              return;
            }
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
            setTimeout(function () { applySkin(); }, 120);
          });

          existing.appendChild(btn);
        })(mealsOrder[i]);
      }

      var creditCard = document.getElementById("jss-credit-card");
      if (creditCard && creditCard.parentNode === form) {
        form.insertBefore(existing, creditCard.nextSibling);
      } else {
        form.insertBefore(existing, form.firstChild);
      }
    } else {
      var cc = document.getElementById("jss-credit-card");
      if (cc && cc.parentNode === form && cc.nextSibling !== existing) {
        form.insertBefore(existing, cc.nextSibling);
      }
    }

    if (meal) hideLegacyMealHosts(meal);
    syncMealSegmentedState();
  }

  function syncMealSegmentedState() {
    var seg = document.getElementById("jss-meal-seg");
    if (!seg) return;
    var activeMeal = detectActiveMeal();
    var btns = seg.querySelectorAll(".jss-meal-btn");
    var anyActive = false;
    for (var i = 0; i < btns.length; i++) {
      var m = btns[i].getAttribute("data-jss-meal") || "";
      var isActive = activeMeal === m;
      if (isActive) anyActive = true;
      btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
    if (!anyActive && btns.length > 1) btns[1].setAttribute("aria-pressed", "true");
  }

  function findWeekRangeText() {
    var form = document.querySelector("form");
    if (!form) return { text: "", node: null };
    var rangeRe = /(?:13|14|۱۳|۱۴)[0-9۰-۹]{2}\/[0-9۰-۹]{1,2}\/[0-9۰-۹]{1,2}\s*(?:تا|-|–|الی)\s*(?:13|14|۱۳|۱۴)[0-9۰-۹]{2}\/[0-9۰-۹]{1,2}\/[0-9۰-۹]{1,2}/;
    var els = form.querySelectorAll("div, span, p");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (isInjected(el)) continue;
      if (el.getAttribute("data-jss-hidden-chrome") === "1" ||
          (el.closest && el.closest('[data-jss-hidden-chrome="1"], table'))) continue;
      if (el.querySelector("input, select, textarea, table, button")) continue;
      var txt = normText(el);
      if (txt.length <= 80) {
        var m = txt.match(rangeRe);
        if (m) {
          return { text: m[0], node: el };
        }
      }
    }
    return { text: "", node: null };
  }

  function findWeekControl() {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel)) continue;
      if (sel.closest && sel.closest("table")) continue;
      var nameAttr = (sel.getAttribute("name") || "").toLowerCase();
      var optText = "";
      for (var j = 0; j < sel.options.length; j++) {
        optText += " " + normText(sel.options[j]);
      }
      if (nameAttr.indexOf("week") !== -1 || optText.indexOf("هفته") !== -1) {
        return { kind: "select", el: sel };
      }
    }

    var prevBtn = null, nextBtn = null, currBtn = null;
    var cands = document.querySelectorAll("a, button, input[type='submit'], input[type='button'], input[type='image']");
    for (var c = 0; c < cands.length; c++) {
      var el = cands[c];
      if (isInjected(el)) continue;
      if (el.closest && el.closest("table")) continue;
      var hint = ((el.getAttribute("aria-label") || "") + " " + (el.getAttribute("title") || "") + " " +
        (el.getAttribute("alt") || "") + " " + getButtonLabel(el) + " " + (el.id || "") + " " +
        (el.getAttribute("name") || "")).toLowerCase();
      if (!prevBtn && (hint.indexOf("هفته قبلی") !== -1 || hint.indexOf("prevweek") !== -1 || hint.indexOf("btnprev") !== -1)) prevBtn = el;
      else if (!nextBtn && (hint.indexOf("هفته بعدی") !== -1 || hint.indexOf("nextweek") !== -1 || hint.indexOf("btnnext") !== -1)) nextBtn = el;
      else if (!currBtn && (hint.indexOf("هفته جاری") !== -1 || hint.indexOf("currweek") !== -1 || hint.indexOf("currentweek") !== -1)) currBtn = el;
    }
    if (prevBtn || nextBtn || currBtn) {
      return { kind: "buttons", prev: prevBtn, curr: currBtn, next: nextBtn };
    }
    if (findWeekRangeText().text) return { kind: "buttons", prev: null, curr: null, next: null };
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
      });
      label.appendChild(createEl("span", { id: "jss-week-title" }, "هفته جاری"));
      label.appendChild(createEl("span", { id: "jss-week-range", class: "jss-week-range" }, ""));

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
      var creditCard = document.getElementById("jss-credit-card");
      var anchor = (mealSeg && mealSeg.parentNode === form) ? mealSeg : ((creditCard && creditCard.parentNode === form) ? creditCard : null);
      if (anchor) {
        form.insertBefore(existing, anchor.nextSibling);
      } else {
        form.insertBefore(existing, form.firstChild);
      }
    }

    if (week.kind === "select") {
      var wrap = week.el.closest("label") || week.el;
      wrap.classList.add("jss-visually-hidden-control");
    } else if (week.kind === "buttons") {
      [week.prev, week.curr, week.next].forEach(function (b) {
        if (b) b.classList.add("jss-visually-hidden-control");
      });
    }

    syncWeekSwitcherState();
  }

  function syncWeekSwitcherState() {
    var week = findWeekControl();
    var titleEl = document.getElementById("jss-week-title");
    var rangeEl = document.getElementById("jss-week-range");
    var prevEl = document.getElementById("jss-week-prev");
    var nextEl = document.getElementById("jss-week-next");
    if (!week || !titleEl) return;

    var rangeInfo = findWeekRangeText();
    if (rangeInfo.node) {
      var hideTarget = rangeInfo.node;
      var anc2 = hideTarget.parentElement, hops2 = 0;
      while (anc2 && hops2 < 4 && anc2.tagName !== "FORM" && anc2 !== document.body) {
        if (anc2.querySelector("table, select, textarea")) break;
        if (normText(anc2).length > 160) break;
        hideTarget = anc2;
        anc2 = anc2.parentElement; hops2++;
      }
      hideTarget.setAttribute("data-jss-hidden-chrome", "1");
    }

    if (week.kind === "select") {
      var sel = week.el;
      var currentOpt = sel.options[sel.selectedIndex];
      titleEl.textContent = currentOpt ? normText(currentOpt) : "هفته جاری";
      if (prevEl) prevEl.disabled = sel.selectedIndex <= 0;
      if (nextEl) nextEl.disabled = sel.selectedIndex >= sel.options.length - 1;
    } else if (week.kind === "buttons") {
      if (prevEl) prevEl.disabled = !week.prev || !!week.prev.disabled;
      if (nextEl) nextEl.disabled = !week.next || !!week.next.disabled;
      var currText = week.curr ? normText(week.curr) : "";
      titleEl.textContent = currText.length > 2 ? currText : "هفته جاری";
    }

    if (rangeEl) {
      rangeEl.textContent = rangeInfo.text || "";
      rangeEl.style.display = rangeInfo.text ? "block" : "none";
    }
  }


  function detectActiveMeal() {
    var i, m;
    // 1) Visible save button label (ذخیره ناهار etc.)
    var saves = findAllSaveButtons();
    for (i = 0; i < saves.length; i++) {
      if (!isSiteVisible(saves[i])) continue;
      var lbl = getButtonLabel(saves[i]);
      for (m = 0; m < MEAL_NAMES.length; m++) {
        if (lbl.indexOf(MEAL_NAMES[m]) !== -1) return MEAL_NAMES[m];
      }
    }
    // 2) Visible meal panel heading next to a table
    var heads = document.querySelectorAll("h1, h2, h3, h4, legend, div, span, p");
    for (i = 0; i < heads.length; i++) {
      var h = heads[i];
      if (isInjected(h) || !isSiteVisible(h)) continue;
      var ht = normText(h);
      if (MEAL_NAMES.indexOf(ht) === -1) continue;
      var anc = h.parentElement, hops = 0, hasTable = false;
      while (anc && hops < 5) {
        if (anc.querySelector && anc.querySelector("table")) { hasTable = true; break; }
        anc = anc.parentElement; hops++;
      }
      if (hasTable) return ht;
    }
    // 3) Checked radio / active tab / select value
    var meal = findMealControl();
    if (meal && meal.kind === "select") {
      var sel = meal.el;
      if (sel.selectedIndex >= 0 && sel.options[sel.selectedIndex]) {
        var ot = normText(sel.options[sel.selectedIndex]);
        for (m = 0; m < MEAL_NAMES.length; m++) if (ot.indexOf(MEAL_NAMES[m]) !== -1) return MEAL_NAMES[m];
      }
    } else if (meal && meal.kind === "tabs") {
      var keys = Object.keys(meal.controls);
      for (i = 0; i < keys.length; i++) {
        var ctrl = meal.controls[keys[i]];
        var lbl2 = (ctrl.id && document.querySelector('label[for="' + ctrl.id + '"]')) || null;
        if (ctrl.checked || ctrl.getAttribute("aria-selected") === "true" ||
            (ctrl.className && String(ctrl.className).indexOf("active") !== -1) ||
            (lbl2 && lbl2.className && String(lbl2.className).indexOf("active") !== -1)) return keys[i];
      }
    }
    return "";
  }

  function findAllSaveButtons() {
    var out = [];
    var buttons = document.querySelectorAll('button, input[type="submit"], input[type="button"], a');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (isInjected(btn)) continue;
      if (btn.closest && btn.closest('[data-jss-hidden-chrome="1"]')) continue;
      var nameAttr = ((btn.getAttribute("name") || "") + " " + (btn.id || "")).toLowerCase();
      var label = getButtonLabel(btn);
      if (nameAttr.indexOf("btnsave") !== -1 || nameAttr.indexOf("btn_save") !== -1 ||
          label.indexOf("ذخیره") !== -1 || label.indexOf("ثبت رزرو") !== -1) out.push(btn);
    }
    return out;
  }

  function findSaveButton() {
    var saves = findAllSaveButtons();
    if (!saves.length) return null;
    var active = detectActiveMeal();
    var i;
    if (active) {
      for (i = 0; i < saves.length; i++) {
        if (getButtonLabel(saves[i]).indexOf(active) !== -1 && isSiteVisible(saves[i])) return saves[i];
      }
      for (i = 0; i < saves.length; i++) {
        if (getButtonLabel(saves[i]).indexOf(active) !== -1) return saves[i];
      }
    }
    for (i = 0; i < saves.length; i++) if (isSiteVisible(saves[i])) return saves[i];
    return saves[0];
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
    var allSaves = findAllSaveButtons();
    for (var sv = 0; sv < allSaves.length; sv++) allSaves[sv].classList.add("jss-visually-hidden-control");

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
      var activeMeal = detectActiveMeal();
      var liveLabel = activeMeal ? ("ذخیره " + activeMeal) : (getButtonLabel(origBtn) || "ذخیره");
      if (btnNode.textContent !== liveLabel) {
        btnNode.textContent = liveLabel;
      }
      btnNode.disabled = !!origBtn.disabled;
    }
  }

  // --------------------------------------------------------------------------
  // Table Cardification (NO Giant Header Card, Real Labels Above Fields)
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

  function buildOrUpdateSelectAllRow(table, headerCheckbox) {
    var existing = document.getElementById("jss-select-all-row");
    if (!headerCheckbox || headerCheckbox.disabled) {
      if (existing) existing.remove();
      return;
    }
    if (!existing && table.parentNode) {
      existing = createEl("label", { id: "jss-select-all-row" });
      var proxy = createEl("input", {
        id: "jss-select-all-cb",
        type: "checkbox"
      });
      proxy.checked = !!headerCheckbox.checked;
      proxy.addEventListener("change", function () {
        headerCheckbox.click();
      });
      existing.appendChild(proxy);
      existing.appendChild(createEl("span", {}, "انتخاب همه روزهای فعال"));
      table.parentNode.insertBefore(existing, table);
    } else if (existing) {
      var cb = document.getElementById("jss-select-all-cb");
      if (cb) cb.checked = !!headerCheckbox.checked;
    }
  }

  function ensureCellLabel(cell, className, text) {
    var existing = cell.querySelector("." + className + '[data-jss-injected="1"]');
    if (existing) {
      if (existing.textContent !== text) existing.textContent = text;
      return;
    }
    var lbl = createEl("span", { class: className }, text);
    cell.insertBefore(lbl, cell.firstChild);
  }

  function enhanceStatusCell(cell, rowDisabled) {
    var existingChip = cell.querySelector('.jss-status-chip[data-jss-injected="1"]');
    var rawText = normOriginalText(cell);

    var iconEl = cell.querySelector("img, svg, i");
    var iconHint = "";
    if (iconEl) {
      iconHint = (iconEl.getAttribute("alt") || iconEl.getAttribute("title") || "").trim();
      iconEl.setAttribute("data-jss-hidden-icon", "1");
    }

    var labelText = rawText || iconHint || (rowDisabled ? "غیرفعال" : "قابل رزرو");
    var kind = "muted";
    if (labelText.indexOf("رزرو شده") !== -1 || labelText.indexOf("فعال") === 0 || labelText.indexOf("قابل رزرو") !== -1) {
      kind = "active";
    } else if (labelText.indexOf("قفل") !== -1 || labelText.indexOf("بسته") !== -1) {
      kind = "locked";
    }

    // Hide bare original text nodes if we are rendering a clean chip pill
    if (!existingChip) {
      if (rawText) {
        // Wrap or suppress duplicate text only via hiding raw text? No, keep original text in DOM if it's inside an element, or replace cleanly:
        var origChildren = cell.childNodes;
        for (var i = 0; i < origChildren.length; i++) {
          var ch = origChildren[i];
          if (ch.nodeType === 1 && !isInjected(ch)) {
            ch.setAttribute("data-jss-hidden-icon", "1");
          }
        }
        // If there are direct text nodes, style the cell chip only when text isn't duplicated
        var hasDirectText = false;
        for (var t = 0; t < origChildren.length; t++) {
          if (origChildren[t].nodeType === 3 && origChildren[t].textContent.trim()) {
            hasDirectText = true;
            break;
          }
        }
        if (hasDirectText) {
          cell.setAttribute("data-jss-status-direct", "1");
          // Style the cell's text directly via a single injected chip is risky if direct text stays visible;
          // instead, only inject chip when no direct text node is visible!
          // Actually wrap? No, never remove/recreate text. Just style the cell itself as the chip container!
          cell.classList.add("jss-status-cell-pill");
          var directSpan = createEl("span", { class: "jss-status-chip", "data-jss-status-kind": kind }, labelText);
          // Hide direct text cleanly via font-size:0 on cell? Better: put font-size:0 on td[data-jss-status-direct="1"] and 12px on .jss-status-chip!
          cell.appendChild(directSpan);
        } else {
          cell.appendChild(createEl("span", { class: "jss-status-chip", "data-jss-status-kind": kind }, labelText));
        }
      } else {
        cell.appendChild(createEl("span", { class: "jss-status-chip", "data-jss-status-kind": kind }, labelText));
      }
    } else {
      existingChip.textContent = labelText;
      existingChip.setAttribute("data-jss-status-kind", kind);
    }
  }

  function cardifyTables(pageType) {
    if (pageType === "login") return;
    var tables = document.querySelectorAll("table");
    for (var t = 0; t < tables.length; t++) {
      var table = tables[t];
      if (isInjected(table)) continue;
      if (table.getAttribute("data-jss-hidden-chrome") === "1" ||
          (table.closest && table.closest('[data-jss-hidden-chrome="1"]'))) continue;

      var headers = [];
      var headerRowEl = null;
      var headerCells = table.querySelectorAll("thead th");
      if (headerCells.length) {
        headerRowEl = table.querySelector("thead tr");
      } else {
        var firstRow = table.querySelector("tr");
        if (firstRow && firstRow.querySelectorAll("th").length > 0) {
          headerRowEl = firstRow;
          headerCells = firstRow.querySelectorAll("th");
        }
      }
      for (var h = 0; h < headerCells.length; h++) {
        headers.push(normText(headerCells[h]));
      }

      if (headerRowEl) {
        headerRowEl.setAttribute("data-jss-header-row", "1");
      }

      var allRows = table.querySelectorAll("tbody > tr");
      if (!allRows.length) continue;

      table.setAttribute("data-jss-cardified", "1");
      // Reset every legacy wrapper between table and form (bordered meal
      // panel, floated/narrow columns) so cards get full width.
      var wrapAnc = table.parentElement, wrapHops = 0;
      while (wrapAnc && wrapAnc.tagName !== "FORM" && wrapAnc !== document.body && wrapHops < 8) {
        if (!isInjected(wrapAnc) && wrapAnc.getAttribute("data-jss-hidden-chrome") !== "1") {
          // Never force-show a site-hidden (inactive meal) panel: drop our
          // mark, re-check site visibility, only then re-mark.
          wrapAnc.removeAttribute("data-jss-panel-wrap");
          if (isSiteVisible(wrapAnc)) wrapAnc.setAttribute("data-jss-panel-wrap", "1");
        }
        wrapAnc = wrapAnc.parentElement; wrapHops++;
      }
      if (pageType === "weekly-reservation") {
        // Hide legacy meal heading + icon inside the panel wrapper.
        var panel = table.parentElement;
        for (var ph = 0; ph < 4 && panel && panel.tagName !== "FORM"; ph++) {
          var heads2 = panel.querySelectorAll("h1, h2, h3, h4, legend, img, svg");
          for (var hh = 0; hh < heads2.length; hh++) {
            var hel = heads2[hh];
            if (isInjected(hel) || (hel.closest && hel.closest("table"))) continue;
            var htxt = normText(hel);
            var halt = (hel.getAttribute("alt") || "").trim();
            if (MEAL_NAMES.indexOf(htxt) !== -1 || MEAL_NAMES.indexOf(halt) !== -1 ||
                hel.tagName === "IMG" || hel.tagName === "SVG") {
              hel.setAttribute("data-jss-hidden-chrome", "1");
            }
          }
          panel = panel.parentElement;
        }
        table.setAttribute("data-jss-weekly-table", "1");
        var headerCb = headerRowEl ? headerRowEl.querySelector('input[type="checkbox"]') : null;
        if (isSiteVisible(table)) buildOrUpdateSelectAllRow(table, headerCb);
      }

      // Check if table has a separate date column
      var hasDateCol = false;
      for (var hd = 0; hd < headers.length; hd++) {
        if (classifyHeader(headers[hd]) === "date") { hasDateCol = true; break; }
      }

      for (var r = 0; r < allRows.length; r++) {
        var row = allRows[r];
        if (row === headerRowEl) continue;
        // Skip any row made purely of <th> cells (ASP.NET GridView header inside tbody)
        if (row.querySelectorAll("th").length > 0 && row.querySelectorAll("td").length === 0) {
          row.setAttribute("data-jss-header-row", "1");
          continue;
        }
        var cells = row.querySelectorAll("td");
        if (!cells.length) continue;

        var rowText = normText(row);
        if (cells.length === 1 &&
            (rowText.indexOf("داده ای برای نمایش وجود ندارد") !== -1 || rowText.indexOf("موردی یافت نشد") !== -1)) {
          row.setAttribute("data-jss-empty-state", "1");
          continue;
        }

        if (pageType === "weekly-reservation") {
          row.setAttribute("data-jss-day-card", "1");
          if (hasDateCol) row.setAttribute("data-jss-has-date-col", "1");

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

          // Detect if there are two food columns (plain text + select)
          var foodSelectCol = -1;
          for (var fc = 0; fc < cells.length; fc++) {
            if (classifyHeader(headers[fc] || "") === "food" && cells[fc].querySelector("select")) {
              foodSelectCol = fc;
              break;
            }
          }

          for (var c = 0; c < cells.length; c++) {
            var cell = cells[c];
            var hLabel = headers[c] || "";
            var colRole = classifyHeader(hLabel);
            if (!colRole && cell.querySelector('input[type="checkbox"]')) {
              colRole = "check";
            }
            if (colRole === "food" && foodSelectCol !== -1 && c !== foodSelectCol) {
              colRole = "food-dup";
            }
            if (hLabel) cell.setAttribute("data-jss-label", hLabel);
            if (colRole) cell.setAttribute("data-jss-col", colRole);

            if (colRole === "self") {
              ensureCellLabel(cell, "jss-field-label", "سلف");
              if (!cell.querySelector("select") && !cell.querySelector('.jss-readonly-box[data-jss-injected="1"]')) {
                var selfVal = normOriginalText(cell) || "-";
                cell.appendChild(createEl("div", { class: "jss-readonly-box" }, selfVal));
                cell.setAttribute("data-jss-status-direct", "1");
              }
            } else if (colRole === "food") {
              ensureCellLabel(cell, "jss-field-label", "غذا");
            } else if (colRole === "qty") {
              ensureCellLabel(cell, "jss-field-label", "تعداد");
            } else if (colRole === "cal") {
              ensureCellLabel(cell, "jss-stat-label", "کالری");
            } else if (colRole === "price") {
              ensureCellLabel(cell, "jss-stat-label", "مبلغ");
            } else if (colRole === "status") {
              enhanceStatusCell(cell, rowDisabled);
            }
          }

          if (!row.getAttribute("data-jss-bound")) {
            row.setAttribute("data-jss-bound", "1");
            (function (trEl) {
              trEl.addEventListener("click", function (ev) {
                if (!document.documentElement.classList.contains("jss-active")) return;
                var cb = trEl.querySelector('input[type="checkbox"]');
                if (!cb || cb.disabled) return;
                var target = ev.target;
                if (target && target.closest && target.closest("input, select, button, a, label, option, textarea")) {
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
        } else {
          // Generic data table: label beside value
          for (var gc = 0; gc < cells.length; gc++) {
            var gCell = cells[gc];
            var gLabel = headers[gc] || "";
            if (gLabel) {
              gCell.setAttribute("data-jss-label", gLabel);
              ensureCellLabel(gCell, "jss-cell-label", gLabel);
            }
          }
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Generic Forms, Empty States & Toasts
  // --------------------------------------------------------------------------
  function enhanceGenericElements(pageType) {
    var labels = document.querySelectorAll("label");
    for (var i = 0; i < labels.length; i++) {
      if (isInjected(labels[i]) || isOrigHidden(labels[i])) continue;
      if (labels[i].classList.contains("jss-visually-hidden-control")) continue;
      if (labels[i].querySelector('input[type="radio"], input[type="checkbox"]')) {
        labels[i].setAttribute("data-jss-choice-row", "1");
      }
    }

    var emptyCandidates = document.querySelectorAll(".empty-grid, [class*='empty' i]");
    for (var e = 0; e < emptyCandidates.length; e++) {
      if (!isInjected(emptyCandidates[e]) && !isOrigHidden(emptyCandidates[e])) {
        emptyCandidates[e].setAttribute("data-jss-empty-state", "1");
      }
    }

    if (pageType === "login") return;

    var toasts = document.querySelectorAll('.toast, [class*="toast" i], [role="alert"]');
    if (!toasts.length) {
      var divs = document.querySelectorAll("div, span");
      var best = null;
      for (var d = 0; d < divs.length; d++) {
        if (isInjected(divs[d]) || isOrigHidden(divs[d])) continue;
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
      if (isInjected(toast) || isOrigHidden(toast)) continue;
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
      snapshotOrigHidden();
      injectStyle();
      ensureViewport();

      var html = document.documentElement;
      html.classList.add("jss-active");
      if (!html.getAttribute("dir")) {
        html.setAttribute("dir", "rtl");
      }

      var pageType = detectPageType();
      html.setAttribute("data-jss-page", pageType);
      if (pageType === "login") {
        html.classList.add("jss-page-login");
      } else {
        html.classList.remove("jss-page-login");
      }

      var chromeInfo = null;
      var creditInfo = null;
      var userSummary = null;
      if (pageType !== "login") {
        var sidebarEl = findLegacySidebar();
        var headerEls = findLegacyHeaders(sidebarEl);
        chromeInfo = { sidebar: sidebarEl, headers: headerEls };
        creditInfo = findCreditInfo(sidebarEl);
        userSummary = findUserSummary(sidebarEl);
      }

      hideLegacyChrome(pageType, chromeInfo);
      hideLegacyCreditBlocks(pageType, creditInfo);
      buildOrUpdateTopBar(pageType);
      buildOrUpdateCreditCard(pageType, creditInfo);
      buildOrUpdateBottomNav(pageType);
      buildOrUpdateDrawer(pageType, userSummary);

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
      if (pageType === "weekly-reservation") {
        syncMealSegmentedState();
        enhanceStickySaveBar(pageType);
      }
      normalizeAuthenticatedLayout(pageType);
      enhanceGenericElements(pageType);
    } catch (_err) {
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
    var pill = createEl("button", {
      id: "jss-reopen-pill",
      type: "button",
      "aria-label": "روشن کردن پوسته موبایل"
    }, "پوسته موبایل");
    pill.style.cssText =
      "position:fixed;bottom:16px;left:16px;z-index:2147483000;min-height:44px;padding:8px 16px;" +
      "border-radius:999px;border:1px solid #0E9384;background:#FFFFFF;color:#0E9384;" +
      "box-shadow:0 2px 6px rgba(16,24,40,0.12);font-family:system-ui,Tahoma,sans-serif;font-size:13px;font-weight:700;cursor:pointer;";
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
      html.classList.remove("jss-active", "jss-page-login", "jss-has-sticky-save");
      html.removeAttribute("data-jss-page");

      var injected = document.querySelectorAll('[data-jss-injected="1"]');
      for (var i = 0; i < injected.length; i++) {
        injected[i].remove();
      }

      for (var m = movedNodes.length - 1; m >= 0; m--) {
        var rec = movedNodes[m];
        if (rec && rec.parent && rec.node) {
          try {
            rec.parent.insertBefore(rec.node, rec.next);
          } catch (_e2) {
            // Parent may be gone after postback
          }
        }
      }
      movedNodes = [];

      var phEls = document.querySelectorAll("[data-jss-saved-placeholder]");
      for (var p = 0; p < phEls.length; p++) {
        phEls[p].setAttribute("placeholder", phEls[p].getAttribute("data-jss-saved-placeholder") || "");
        phEls[p].removeAttribute("data-jss-saved-placeholder");
      }

      var marked = document.querySelectorAll(
        "[data-jss-hidden-chrome], [data-jss-hidden-icon], [data-jss-cardified], [data-jss-weekly-table], " +
        "[data-jss-header-row], [data-jss-label], [data-jss-col], [data-jss-has-date-col], " +
        "[data-jss-day-card], [data-jss-disabled], [data-jss-checked], [data-jss-status-direct], " +
        "[data-jss-empty-state], [data-jss-toast], [data-jss-toast-type], [data-jss-choice-row], " +
        "[data-jss-rules-notice], [data-jss-captcha-box], [data-jss-captcha-img], [data-jss-login-decor], " +
        "[data-jss-aria-added], [data-jss-orig-hidden], [data-jss-role], [data-jss-login-error], " +
        "[data-jss-main-wrap], [data-jss-panel-wrap], .jss-visually-hidden-control, .jss-status-cell-pill"
      );
      var attrsToRemove = [
        "data-jss-hidden-chrome", "data-jss-hidden-icon", "data-jss-cardified", "data-jss-weekly-table",
        "data-jss-header-row", "data-jss-label", "data-jss-col", "data-jss-has-date-col",
        "data-jss-day-card", "data-jss-disabled", "data-jss-checked", "data-jss-status-direct",
        "data-jss-empty-state", "data-jss-toast", "data-jss-toast-type", "data-jss-choice-row",
        "data-jss-rules-notice", "data-jss-captcha-box", "data-jss-captcha-img", "data-jss-login-decor",
        "data-jss-orig-hidden", "data-jss-role", "data-jss-login-error", "data-jss-main-wrap", "data-jss-panel-wrap"
      ];
      for (var j = 0; j < marked.length; j++) {
        marked[j].classList.remove("jss-visually-hidden-control", "jss-status-cell-pill");
        if (marked[j].getAttribute("data-jss-aria-added")) {
          marked[j].removeAttribute("aria-label");
          marked[j].removeAttribute("data-jss-aria-added");
        }
        for (var a = 0; a < attrsToRemove.length; a++) {
          marked[j].removeAttribute(attrsToRemove[a]);
        }
      }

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
