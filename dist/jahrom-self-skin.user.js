// ==UserScript==
// @name         Jahrom University Self-Service Mobile Skin
// @name:fa      پوسته موبایل سامانه تغذیه دانشگاه جهرم
// @namespace    https://self.jahromu.ac.ir/
// @version      0.3.1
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
  window.__JSS_CSS__ = "/* ==========================================================================\n   Jahrom University Self-Service Mobile Skin (v0.3.1 — Liquid Glass)\n   Scoped strictly under html.jss-active for instant, reversible toggle-off.\n   Zero external fonts, zero CDN, zero network requests.\n   Original CSS inspired by ZedSecure Liquid Glass design language,\n   Open Props token organization, Modern CSS Reset (scoped), Pico forms,\n   and Bootstrap responsive card patterns.\n   ========================================================================== */\n\n/* Re-enable pill shown only when skin is toggled OFF */\n#jss-reopen-pill {\n  position: fixed;\n  inset-block-end: 16px;\n  inset-inline-end: 16px;\n  z-index: 2147483000;\n  min-height: 44px;\n  padding: 8px 16px;\n  border-radius: 999px;\n  border: 1px solid rgba(55, 224, 216, 0.45);\n  background: #0c1018;\n  color: #f4f7fb;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Tahoma, sans-serif;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 28px rgba(0, 0, 0, 0.5);\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n#jss-reopen-pill:focus-visible {\n  outline: 2px solid #2dd4bf;\n  outline-offset: 2px;\n}\n\n/* ==========================================================================\n   Design Tokens — ZedSecure Liquid Glass translated to Web CSS\n   ========================================================================== */\nhtml.jss-active {\n  --jss-bg: #05070b;\n  --jss-bg-solid: #0c1017;\n  --jss-bg-elevated: #11151f;\n  --jss-glass: rgba(255, 255, 255, 0.055);\n  --jss-glass-strong: rgba(255, 255, 255, 0.085);\n  --jss-glass-input: rgba(255, 255, 255, 0.045);\n  --jss-glass-disabled: rgba(255, 255, 255, 0.028);\n  --jss-chrome-solid: #11151e;\n  --jss-chrome-glass: rgba(16, 20, 29, 0.78);\n  --jss-border: rgba(255, 255, 255, 0.09);\n  --jss-border-strong: rgba(255, 255, 255, 0.15);\n  --jss-specular: inset 0 1px 0 rgba(255, 255, 255, 0.13);\n  --jss-shadow-card: 0 16px 36px rgba(0, 0, 0, 0.44);\n  --jss-shadow-float: 0 18px 40px rgba(0, 0, 0, 0.58);\n\n  --jss-text: #f4f7fb;\n  --jss-muted: rgba(235, 235, 245, 0.68);\n  --jss-muted-2: rgba(235, 235, 245, 0.46);\n\n  --jss-accent: #2dd4bf;\n  --jss-accent-2: #00d2e0;\n  --jss-accent-grad: linear-gradient(135deg, #2dd4bf 0%, #00c8b3 100%);\n  --jss-accent-soft: rgba(45, 212, 191, 0.15);\n  --jss-accent-ink: #032220;\n\n  --jss-violet: #7a5cff;\n  --jss-violet-soft: rgba(122, 92, 255, 0.14);\n\n  --jss-danger: #ff5c6c;\n  --jss-danger-soft: rgba(255, 66, 69, 0.15);\n  --jss-danger-border: rgba(255, 92, 108, 0.40);\n\n  --jss-radius-sm: 14px;\n  --jss-radius-control: 18px;\n  --jss-radius-card: 24px;\n  --jss-radius-pill: 999px;\n\n  --jss-space-1: 4px;\n  --jss-space-2: 8px;\n  --jss-space-3: 12px;\n  --jss-space-4: 16px;\n  --jss-space-5: 20px;\n  --jss-space-6: 24px;\n\n  --jss-tap: 48px;\n  --jss-font: system-ui, -apple-system, \"Segoe UI\", Tahoma, sans-serif;\n  --jss-topbar-h: 62px;\n  --jss-bottomnav-h: 78px;\n  --jss-sticky-save-h: 0px;\n  --jss-safe-bottom: env(safe-area-inset-bottom, 0px);\n  --jss-safe-top: env(safe-area-inset-top, 0px);\n\n  --jss-spring: cubic-bezier(0.34, 1.4, 0.64, 1);\n  --jss-ease: cubic-bezier(0.22, 1, 0.36, 1);\n\n  color-scheme: dark;\n  direction: rtl;\n  background-color: var(--jss-bg) !important;\n  overflow-x: clip;\n  -webkit-text-size-adjust: 100%;\n}\n\nhtml.jss-active.jss-has-sticky-save {\n  --jss-sticky-save-h: 78px;\n}\n\nhtml.jss-active.jss-page-login {\n  --jss-bottomnav-h: 0px;\n  --jss-sticky-save-h: 0px;\n}\n\n/* Credit chips add a second row to the fixed top bar; push content down. */\nhtml.jss-active.jss-has-credits body {\n  padding-block-start: calc(var(--jss-topbar-h) + var(--jss-safe-top) + var(--jss-space-3) + 38px) !important;\n}\n\n/* Scoped modern reset */\nhtml.jss-active *,\nhtml.jss-active *::before,\nhtml.jss-active *::after {\n  box-sizing: border-box;\n}\n\n/* Respect originally-hidden elements (Bug B1): never reveal hidden subtrees */\nhtml.jss-active [data-jss-orig-hidden=\"1\"],\nhtml.jss-active body form [data-jss-orig-hidden=\"1\"],\nhtml.jss-active body form input[data-jss-orig-hidden=\"1\"],\nhtml.jss-active body form table[data-jss-orig-hidden=\"1\"],\nhtml.jss-active body form tr[data-jss-orig-hidden=\"1\"],\nhtml.jss-active body form td[data-jss-orig-hidden=\"1\"] {\n  display: none !important;\n  visibility: hidden !important;\n}\n\n/* Fixed subtle aurora ambient backdrop (cheap: 2 radial gradients, no blur) */\nhtml.jss-active body {\n  position: relative;\n  margin: 0 !important;\n  padding-block-start: calc(var(--jss-topbar-h) + var(--jss-safe-top) + var(--jss-space-3)) !important;\n  padding-block-end: calc(var(--jss-bottomnav-h) + var(--jss-sticky-save-h) + var(--jss-safe-bottom) + 44px) !important;\n  padding-inline: var(--jss-space-3) !important;\n  min-height: 100vh;\n  max-width: 100vw;\n  overflow-x: clip !important;\n  background-color: var(--jss-bg) !important;\n  background-image: none !important;\n  color: var(--jss-text) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  line-height: 1.65 !important;\n  text-align: start;\n}\n\nhtml.jss-active body::before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background:\n    radial-gradient(ellipse 75% 48% at 88% 4%, rgba(0, 210, 224, 0.14), transparent 68%),\n    radial-gradient(ellipse 70% 46% at 12% 78%, rgba(122, 92, 255, 0.12), transparent 68%),\n    linear-gradient(180deg, #090d14 0%, #05070b 55%, #030407 100%);\n}\n\nhtml.jss-active.jss-reduce-effects body::before {\n  background: #05070b;\n}\n\nhtml.jss-active img,\nhtml.jss-active svg,\nhtml.jss-active canvas {\n  max-width: 100%;\n  height: auto;\n}\n\nhtml.jss-active a {\n  color: var(--jss-accent);\n  text-decoration: none;\n}\n\nhtml.jss-active a:focus-visible,\nhtml.jss-active button:focus-visible,\nhtml.jss-active input:focus-visible,\nhtml.jss-active select:focus-visible,\nhtml.jss-active textarea:focus-visible,\nhtml.jss-active [tabindex]:focus-visible {\n  outline: 2px solid var(--jss-accent) !important;\n  outline-offset: 2px !important;\n}\n\n/* Hide legacy desktop chrome cleanly from page flow without deleting DOM nodes (P1, P2) */\nhtml.jss-active [data-jss-hidden-chrome=\"1\"],\nhtml.jss-active body form [data-jss-hidden-chrome=\"1\"] {\n  display: none !important;\n  visibility: hidden !important;\n}\n\nhtml.jss-active .jss-visually-hidden-control {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  padding: 0 !important;\n  margin: -1px !important;\n  overflow: hidden !important;\n  clip: rect(0, 0, 0, 0) !important;\n  white-space: nowrap !important;\n  border: 0 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ==========================================================================\n   Keyframes (transform + opacity ONLY for 60fps on Galaxy A34)\n   ========================================================================== */\n@keyframes jssCardEnter {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n@keyframes jssToastUp {\n  from {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n/* ==========================================================================\n   Shell: Top App Bar (backdrop-filter allowed ONLY here, bottom nav, save bar)\n   ========================================================================== */\nhtml.jss-active #jss-topbar {\n  position: fixed;\n  inset-block-start: 0;\n  inset-inline: 0;\n  z-index: 9000;\n  padding-block-start: var(--jss-safe-top);\n  background: var(--jss-chrome-solid);\n  border-block-end: 1px solid var(--jss-border);\n  box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.04);\n}\n\n@supports ((backdrop-filter: blur(16px)) or (-webkit-backdrop-filter: blur(16px))) {\n  html.jss-active:not(.jss-reduce-effects) #jss-topbar {\n    background: var(--jss-chrome-glass);\n    -webkit-backdrop-filter: blur(16px) saturate(150%);\n    backdrop-filter: blur(16px) saturate(150%);\n  }\n}\n\nhtml.jss-active .jss-topbar-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--jss-space-2);\n  min-height: var(--jss-topbar-h);\n  padding-inline: var(--jss-space-3);\n  max-width: 600px;\n  margin-inline: auto;\n}\n\nhtml.jss-active .jss-topbar-start {\n  display: flex;\n  align-items: center;\n  gap: var(--jss-space-2);\n  min-width: 0;\n  flex: 1;\n}\n\nhtml.jss-active .jss-topbar-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: -0.01em;\n  color: var(--jss-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\nhtml.jss-active .jss-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 44px;\n  min-height: 44px;\n  padding: 0 10px;\n  border-radius: var(--jss-radius-pill);\n  border: 1px solid var(--jss-border-strong);\n  background: var(--jss-glass);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 16px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: transform 180ms var(--jss-spring), opacity 160ms var(--jss-ease);\n}\n\nhtml.jss-active .jss-icon-btn:active {\n  transform: scale(0.95);\n}\n\nhtml.jss-active .jss-skin-toggle-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 0 14px;\n  border-radius: var(--jss-radius-pill);\n  border: 1px solid var(--jss-border-strong);\n  background: var(--jss-glass);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active .jss-skin-toggle-btn:active {\n  transform: scale(0.97);\n}\n\n/* Bug B2 guarantee: never show hamburger/drawer/bottom-nav on login */\nhtml.jss-active.jss-page-login #jss-menu-btn,\nhtml.jss-active.jss-page-login #jss-bottomnav,\nhtml.jss-active.jss-page-login #jss-drawer,\nhtml.jss-active.jss-page-login #jss-drawer-backdrop {\n  display: none !important;\n}\n\nhtml.jss-active .jss-credit-strip {\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 6px;\n  padding: 0 var(--jss-space-3) var(--jss-space-2);\n  max-width: 600px;\n  margin-inline: auto;\n}\n\nhtml.jss-active .jss-credit-strip:empty {\n  display: none;\n}\n\nhtml.jss-active .jss-credit-chip {\n  display: inline-flex;\n  flex: 1 1 0;\n  min-width: 0;\n  justify-content: center;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 8px;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-accent-soft);\n  border: 1px solid rgba(45, 212, 191, 0.28);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-size: 12px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ==========================================================================\n   Shell: Floating Liquid Glass Bottom Navigation (ZedSecure Pill Dock)\n   ========================================================================== */\nhtml.jss-active #jss-bottomnav {\n  position: fixed;\n  inset-block-end: calc(10px + var(--jss-safe-bottom));\n  inset-inline: var(--jss-space-3);\n  z-index: 9000;\n  max-width: 480px;\n  margin-inline: auto;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-chrome-solid);\n  border: 1px solid var(--jss-border-strong);\n  box-shadow: var(--jss-specular), var(--jss-shadow-float);\n}\n\n@supports ((backdrop-filter: blur(18px)) or (-webkit-backdrop-filter: blur(18px))) {\n  html.jss-active:not(.jss-reduce-effects) #jss-bottomnav {\n    background: var(--jss-chrome-glass);\n    -webkit-backdrop-filter: blur(18px) saturate(160%);\n    backdrop-filter: blur(18px) saturate(160%);\n  }\n}\n\nhtml.jss-active .jss-bottomnav-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  padding: 5px;\n  gap: 4px;\n}\n\nhtml.jss-active .jss-nav-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  min-height: 54px;\n  padding: 6px 4px;\n  border-radius: var(--jss-radius-pill);\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--jss-muted);\n  font-family: var(--jss-font);\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: center;\n  line-height: 1.2;\n  transition: transform 200ms var(--jss-spring), color 180ms var(--jss-ease), background-color 180ms var(--jss-ease);\n}\n\nhtml.jss-active .jss-nav-item:active {\n  transform: scale(0.95);\n}\n\nhtml.jss-active .jss-nav-item[data-jss-current=\"1\"] {\n  background: rgba(45, 212, 191, 0.16);\n  border-color: rgba(45, 212, 191, 0.28);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);\n  color: var(--jss-accent);\n}\n\nhtml.jss-active .jss-nav-item[disabled] {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\nhtml.jss-active .jss-nav-icon {\n  font-size: 17px;\n  line-height: 1;\n}\n\n/* ==========================================================================\n   Shell: Drawer\n   ========================================================================== */\nhtml.jss-active #jss-drawer-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 9200;\n  background: rgba(0, 0, 0, 0.66);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 220ms var(--jss-ease);\n}\n\nhtml.jss-active #jss-drawer-backdrop[data-jss-open=\"1\"] {\n  opacity: 1;\n  pointer-events: auto;\n}\n\nhtml.jss-active #jss-drawer {\n  position: fixed;\n  inset-block: 0;\n  inset-inline-start: 0;\n  z-index: 9300;\n  width: min(86vw, 340px);\n  background: var(--jss-bg-elevated);\n  border-inline-end: 1px solid var(--jss-border-strong);\n  box-shadow: var(--jss-shadow-float);\n  display: flex;\n  flex-direction: column;\n  transform: translateX(105%);\n  transition: transform 280ms var(--jss-spring);\n  padding-block-start: var(--jss-safe-top);\n  padding-block-end: var(--jss-safe-bottom);\n}\n\nhtml.jss-active #jss-drawer[data-jss-open=\"1\"] {\n  transform: translateX(0);\n}\n\nhtml.jss-active .jss-drawer-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--jss-space-3) var(--jss-space-4);\n  border-block-end: 1px solid var(--jss-border);\n}\n\nhtml.jss-active .jss-drawer-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--jss-text);\n}\n\nhtml.jss-active .jss-drawer-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: var(--jss-space-3);\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-2);\n}\n\nhtml.jss-active .jss-drawer-group-title {\n  margin: var(--jss-space-2) var(--jss-space-2) var(--jss-space-1);\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--jss-muted);\n}\n\nhtml.jss-active .jss-drawer-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\nhtml.jss-active .jss-drawer-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  min-height: var(--jss-tap);\n  padding: 10px 14px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-glass);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 14px;\n  font-weight: 500;\n  text-align: start;\n  cursor: pointer;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active .jss-drawer-row:active {\n  transform: scale(0.98);\n}\n\nhtml.jss-active .jss-drawer-row[data-jss-current=\"1\"] {\n  border-color: rgba(45, 212, 191, 0.42);\n  background: var(--jss-accent-soft);\n  color: var(--jss-accent);\n  font-weight: 700;\n}\n\nhtml.jss-active .jss-drawer-row-danger {\n  border-color: var(--jss-danger-border);\n  background: var(--jss-danger-soft);\n  color: #ffd6d9;\n  font-weight: 600;\n}\n\nhtml.jss-active .jss-drawer-footer {\n  padding: var(--jss-space-3);\n  border-block-start: 1px solid var(--jss-border);\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-2);\n}\n\n/* Display-only User Summary Card inside Drawer (P7) */\nhtml.jss-active .jss-drawer-user {\n  padding: 12px 14px;\n  margin-block-end: var(--jss-space-2);\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid rgba(45, 212, 191, 0.28);\n  background: var(--jss-accent-soft);\n  box-shadow: var(--jss-specular);\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\nhtml.jss-active .jss-drawer-user-name {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--jss-text);\n  line-height: 1.4;\n}\n\nhtml.jss-active .jss-drawer-user-meta {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--jss-muted);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.45;\n}\n\n/* ==========================================================================\n   Authenticated Layout Normalization (P3, P4 — Full-Width, No White Column)\n   ========================================================================== */\nhtml.jss-active:not(.jss-page-login) [data-jss-main-wrap=\"1\"],\nhtml.jss-active:not(.jss-page-login) body > div:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active:not(.jss-page-login) body > main:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active:not(.jss-page-login) body > section:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form > div:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]):not([data-jss-toast=\"1\"]):not([data-jss-empty-state=\"1\"]):not(.jss-visually-hidden-control),\nhtml.jss-active:not(.jss-page-login) form div:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]):not([data-jss-toast=\"1\"]):not([data-jss-empty-state=\"1\"]):not(.jss-card):not(.jss-visually-hidden-control),\nhtml.jss-active:not(.jss-page-login) form section:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form main:not([data-jss-injected]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]) {\n  display: block !important;\n  float: none !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  margin-inline: 0 !important;\n  padding-inline: 0 !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  border-color: var(--jss-border) !important;\n  color: var(--jss-text) !important;\n}\n\n/* Strip white backgrounds & dark/white-on-white text inside authenticated content */\nhtml.jss-active:not(.jss-page-login) form p:not([data-jss-toast=\"1\"]):not([data-jss-empty-state=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form span:not([data-jss-injected]):not([data-jss-toast=\"1\"]):not([data-jss-empty-state=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form h1:not([data-jss-injected]),\nhtml.jss-active:not(.jss-page-login) form h2:not([data-jss-injected]),\nhtml.jss-active:not(.jss-page-login) form h3:not([data-jss-injected]),\nhtml.jss-active:not(.jss-page-login) form h4:not([data-jss-injected]) {\n  background-color: transparent !important;\n  background-image: none !important;\n  color: var(--jss-text) !important;\n  max-width: 100% !important;\n}\n\n/* Non-cardified legacy layout tables (master-page wrappers) stack cleanly */\nhtml.jss-active:not(.jss-page-login) form table:not([data-jss-cardified=\"1\"]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form table:not([data-jss-cardified=\"1\"]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]) > tbody,\nhtml.jss-active:not(.jss-page-login) form table:not([data-jss-cardified=\"1\"]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]) > tbody > tr:not([data-jss-hidden-chrome=\"1\"]),\nhtml.jss-active:not(.jss-page-login) form table:not([data-jss-cardified=\"1\"]):not([data-jss-hidden-chrome=\"1\"]):not([data-jss-orig-hidden=\"1\"]) > tbody > tr:not([data-jss-hidden-chrome=\"1\"]) > td:not([data-jss-hidden-chrome=\"1\"]) {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  padding-inline: 0 !important;\n  float: none !important;\n}\n\n/* ==========================================================================\n   Main Content Container & Generic Form / Liquid Glass Card Layout\n   ========================================================================== */\nhtml.jss-active form {\n  max-width: 600px;\n  margin-inline: auto;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: var(--jss-space-3);\n}\n\nhtml.jss-active br {\n  display: none;\n}\n\nhtml.jss-active .jss-card,\nhtml.jss-active fieldset {\n  background: var(--jss-glass);\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-specular), var(--jss-shadow-card);\n  padding: var(--jss-space-4) !important;\n  margin: 0 !important;\n  width: 100%;\n  max-width: 100%;\n}\n\nhtml.jss-active.jss-reduce-effects .jss-card,\nhtml.jss-active.jss-reduce-effects fieldset {\n  background: var(--jss-bg-solid);\n  box-shadow: none;\n}\n\nhtml.jss-active legend {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--jss-text);\n  padding: 0 var(--jss-space-2);\n  margin-block-end: var(--jss-space-2);\n}\n\nhtml.jss-active label {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--jss-muted);\n  width: 100%;\n}\n\nhtml.jss-active label:has(input[type=\"radio\"]),\nhtml.jss-active label:has(input[type=\"checkbox\"]),\nhtml.jss-active label[data-jss-choice-row=\"1\"] {\n  flex-direction: row;\n  align-items: center;\n  gap: 12px;\n  min-height: var(--jss-tap);\n  padding: 10px 14px;\n  border-radius: var(--jss-radius-sm);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-glass);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-weight: 500;\n  cursor: pointer;\n}\n\n/* Dark Glass Inputs (52px+, 16px font to prevent mobile zoom) */\nhtml.jss-active input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]):not([type=\"image\"]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active select:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active textarea:not([data-jss-orig-hidden=\"1\"]) {\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 48px !important;\n  height: auto !important;\n  max-height: 56px !important;\n  padding: 11px 16px !important;\n  border-radius: var(--jss-radius-control) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background-color: var(--jss-glass-input) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;\n  color: var(--jss-text) !important;\n  -webkit-text-fill-color: var(--jss-text) !important;\n  caret-color: var(--jss-accent) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.4 !important;\n  appearance: none;\n  -webkit-appearance: none;\n}\n\nhtml.jss-active input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]):not([type=\"image\"]):focus,\nhtml.jss-active select:focus,\nhtml.jss-active textarea:focus {\n  border-color: var(--jss-accent) !important;\n  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;\n  outline: none !important;\n}\n\nhtml.jss-active select {\n  background-color: #10151f !important;\n  background-image: linear-gradient(45deg, transparent 50%, var(--jss-muted) 50%),\n    linear-gradient(135deg, var(--jss-muted) 50%, transparent 50%);\n  background-position: 16px 50%, 11px 50%;\n  background-size: 5px 5px, 5px 5px;\n  background-repeat: no-repeat;\n  padding-inline-end: 36px !important;\n}\n\nhtml.jss-active select option {\n  background-color: #10151f;\n  color: #f4f7fb;\n}\n\nhtml.jss-active textarea {\n  min-height: 96px !important;\n  max-height: none !important;\n  height: auto !important;\n  resize: vertical;\n}\n\nhtml.jss-active input[type=\"checkbox\"],\nhtml.jss-active input[type=\"radio\"] {\n  width: 22px !important;\n  height: 22px !important;\n  min-width: 22px !important;\n  min-height: 22px !important;\n  accent-color: var(--jss-accent);\n  cursor: pointer;\n  margin: 0 !important;\n}\n\nhtml.jss-active input:disabled,\nhtml.jss-active select:disabled,\nhtml.jss-active textarea:disabled,\nhtml.jss-active button:disabled {\n  opacity: 0.48 !important;\n  cursor: not-allowed !important;\n}\n\n/* Generic Buttons on non-login pages */\nhtml.jss-active:not(.jss-page-login) button:not([data-jss-injected-btn=\"1\"]):not([data-jss-role]),\nhtml.jss-active:not(.jss-page-login) input[type=\"submit\"]:not([data-jss-role]),\nhtml.jss-active:not(.jss-page-login) input[type=\"button\"]:not([data-jss-role]) {\n  width: 100%;\n  min-height: 52px !important;\n  padding: 12px 18px !important;\n  border-radius: var(--jss-radius-control) !important;\n  border: 1px solid rgba(255, 255, 255, 0.16) !important;\n  background: var(--jss-accent-grad) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 8px 22px rgba(0, 200, 179, 0.24) !important;\n  color: var(--jss-accent-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 15px !important;\n  font-weight: 800 !important;\n  cursor: pointer;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active:not(.jss-page-login) button:not([data-jss-injected-btn=\"1\"]):active,\nhtml.jss-active:not(.jss-page-login) input[type=\"submit\"]:active {\n  transform: scale(0.97);\n}\n\n/* ==========================================================================\n   Login Page (v0.2.0 — Liquid Glass + Fixes B1 through B8)\n   ========================================================================== */\nhtml.jss-active.jss-page-login form {\n  margin-block-start: var(--jss-space-3);\n  max-width: 440px;\n  background: var(--jss-glass) !important;\n  border: 1px solid var(--jss-border) !important;\n  border-radius: var(--jss-radius-card) !important;\n  box-shadow: var(--jss-specular), var(--jss-shadow-card) !important;\n  padding: var(--jss-space-5) var(--jss-space-4) !important;\n  overflow: hidden;\n  animation: jssCardEnter 300ms var(--jss-spring) both;\n}\n\n/* Strip legacy yellow background / plate photo ONLY on non-hidden containers */\nhtml.jss-active.jss-page-login body > div:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login body > section:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login body > header:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login body > footer:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form div:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]):not([data-jss-login-error=\"1\"]):not([data-jss-role=\"announcements-list\"]),\nhtml.jss-active.jss-page-login form section:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form table:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form tbody:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form tr:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form td:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form th:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form span:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]):not([data-jss-login-error=\"1\"]),\nhtml.jss-active.jss-page-login form p:not([data-jss-orig-hidden=\"1\"]):not([data-jss-login-error=\"1\"]) {\n  background-image: none !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  max-width: 100% !important;\n}\n\n/* Stack legacy login layout tables ONLY when not originally hidden (Bug B1) */\nhtml.jss-active.jss-page-login form table:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form tbody:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form tr:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form td:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form th:not([data-jss-orig-hidden=\"1\"]) {\n  display: block !important;\n  width: 100% !important;\n  padding: 0 !important;\n  border: 0 !important;\n  float: none !important;\n}\n\nhtml.jss-active.jss-page-login form > *:not([data-jss-orig-hidden=\"1\"]),\nhtml.jss-active.jss-page-login form div:not([data-jss-injected]):not([data-jss-orig-hidden=\"1\"]) {\n  float: none !important;\n  max-width: 100% !important;\n}\n\n/* Decorative/banner images hidden cleanly */\nhtml.jss-active.jss-page-login [data-jss-login-decor=\"1\"] {\n  display: none !important;\n}\n\nhtml.jss-active.jss-page-login form h1,\nhtml.jss-active.jss-page-login form h2,\nhtml.jss-active.jss-page-login form h3 {\n  color: var(--jss-text) !important;\n  text-align: center;\n  margin-block: 0 var(--jss-space-2);\n}\n\nhtml.jss-active.jss-page-login .jss-login-label {\n  display: block;\n  margin-block: var(--jss-space-2) 6px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--jss-muted);\n  text-align: start;\n}\n\n/* Visible login inputs only (never reveal hidden inputs — Bug B1) */\nhtml.jss-active.jss-page-login body form input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"submit\"]):not([type=\"button\"]):not([type=\"image\"]):not([data-jss-orig-hidden=\"1\"]) {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  min-height: 52px !important;\n  margin-inline: 0 !important;\n  margin-block-end: var(--jss-space-2) !important;\n  padding: 12px 16px !important;\n  border-radius: var(--jss-radius-control) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background: rgba(255, 255, 255, 0.05) !important;\n  background-color: rgba(255, 255, 255, 0.05) !important;\n  background-image: none !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09) !important;\n  color: var(--jss-text) !important;\n  -webkit-text-fill-color: var(--jss-text) !important;\n  caret-color: var(--jss-accent) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  line-height: 1.4 !important;\n  text-align: start !important;\n  appearance: none;\n  -webkit-appearance: none;\n}\n\nhtml.jss-active.jss-page-login body form input::placeholder {\n  color: var(--jss-muted-2) !important;\n  -webkit-text-fill-color: var(--jss-muted-2) !important;\n  opacity: 1 !important;\n}\n\nhtml.jss-active.jss-page-login body form input:focus {\n  border-color: var(--jss-accent) !important;\n  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;\n  outline: none !important;\n}\n\nhtml.jss-active.jss-page-login body form input:-webkit-autofill {\n  -webkit-box-shadow: 0 0 0 1000px #10151f inset !important;\n  -webkit-text-fill-color: var(--jss-text) !important;\n  caret-color: var(--jss-accent) !important;\n}\n\n/* Bug B6: Captcha image centered <=220px on light backing, full-width input below */\nhtml.jss-active.jss-page-login [data-jss-captcha-box=\"1\"] {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  align-self: stretch !important;\n  margin-inline: auto !important;\n  margin-block: var(--jss-space-2) var(--jss-space-1) !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  text-align: center !important;\n}\n\nhtml.jss-active.jss-page-login img[data-jss-captcha-img=\"1\"] {\n  display: block !important;\n  width: auto !important;\n  max-width: min(220px, 78vw) !important;\n  min-width: 150px !important;\n  height: auto !important;\n  margin-inline: auto !important;\n  padding: 8px 12px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background: #ffffff !important;\n  background-color: #ffffff !important;\n  object-fit: contain;\n}\n\nhtml.jss-active.jss-page-login a:has(> img[data-jss-captcha-img=\"1\"]),\nhtml.jss-active.jss-page-login button:has(> img[data-jss-captcha-img=\"1\"]) {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 48px !important;\n  margin-inline: auto !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  cursor: pointer;\n}\n\n/* Bug B5: Validation / captcha error banner directly above login button */\nhtml.jss-active.jss-page-login [data-jss-login-error=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  margin-block: var(--jss-space-2) !important;\n  padding: 11px 14px !important;\n  border-radius: var(--jss-radius-sm) !important;\n  border: 1px solid var(--jss-danger-border) !important;\n  background: var(--jss-danger-soft) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;\n  color: #ffd6d9 !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  text-align: center !important;\n  line-height: 1.55 !important;\n}\n\n/* Bug B4: Button hierarchy on Login — ONLY one teal primary («ورود») */\nhtml.jss-active.jss-page-login [data-jss-role=\"primary-btn\"] {\n  display: block !important;\n  width: 100% !important;\n  min-height: 54px !important;\n  margin-block: var(--jss-space-2) !important;\n  padding: 13px 20px !important;\n  border-radius: var(--jss-radius-control) !important;\n  border: 1px solid rgba(255, 255, 255, 0.22) !important;\n  background: var(--jss-accent-grad) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 10px 26px rgba(0, 200, 179, 0.26) !important;\n  color: var(--jss-accent-ink) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 16px !important;\n  font-weight: 800 !important;\n  cursor: pointer;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"primary-btn\"]:active {\n  transform: scale(0.97);\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"secondary-btn\"] {\n  display: block !important;\n  width: 100% !important;\n  min-height: 48px !important;\n  margin-block: 6px !important;\n  padding: 10px 16px !important;\n  border-radius: var(--jss-radius-control) !important;\n  border: 1px solid var(--jss-border-strong) !important;\n  background: var(--jss-glass) !important;\n  box-shadow: var(--jss-specular) !important;\n  color: var(--jss-text) !important;\n  font-family: var(--jss-font) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  cursor: pointer;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"secondary-btn\"]:active {\n  transform: scale(0.97);\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"recovery-link\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  min-height: 44px !important;\n  margin-block: 4px !important;\n  padding: 6px 12px !important;\n  border: 0 !important;\n  border-radius: var(--jss-radius-sm) !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  color: var(--jss-accent) !important;\n  font-size: 13.5px !important;\n  font-weight: 600 !important;\n  text-align: center !important;\n}\n\n/* Bug B3: Quiet announcements list & compact muted footer (never giant buttons!) */\nhtml.jss-active.jss-page-login [data-jss-role=\"announcements-heading\"] {\n  display: block !important;\n  width: 100% !important;\n  min-height: auto !important;\n  margin-block: var(--jss-space-4) var(--jss-space-2) !important;\n  padding: var(--jss-space-3) 2px 4px !important;\n  border: 0 !important;\n  border-block-start: 1px solid var(--jss-border) !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  color: var(--jss-muted) !important;\n  font-size: 13px !important;\n  font-weight: 700 !important;\n  text-align: start !important;\n  cursor: default;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcements-list\"] {\n  list-style: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  width: 100% !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcements-list\"] li {\n  list-style: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"announcement-item\"] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  width: 100% !important;\n  min-height: 44px !important;\n  padding: 8px 12px !important;\n  border-radius: 12px !important;\n  border: 1px solid rgba(255, 255, 255, 0.06) !important;\n  background: rgba(255, 255, 255, 0.03) !important;\n  box-shadow: none !important;\n  color: var(--jss-muted) !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  text-align: start !important;\n  line-height: 1.45 !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"footer\"],\nhtml.jss-active.jss-page-login [data-jss-role=\"footer\"] * {\n  color: var(--jss-muted-2) !important;\n  font-size: 12px !important;\n  font-weight: 400 !important;\n  line-height: 1.6 !important;\n  text-align: center !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"footer\"] {\n  margin-block-start: var(--jss-space-4) !important;\n  padding-block-start: var(--jss-space-3) !important;\n  border-block-start: 1px solid var(--jss-border) !important;\n}\n\nhtml.jss-active.jss-page-login [data-jss-role=\"footer-link\"] {\n  display: inline !important;\n  width: auto !important;\n  min-height: auto !important;\n  padding: 0 4px !important;\n  border: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  color: var(--jss-muted) !important;\n  text-decoration: underline !important;\n  text-underline-offset: 3px;\n}\n\n/* ==========================================================================\n   Weekly Reservation: Sliding RTL Meal Control, Week Bar, Day Cards, Save Bar\n   ========================================================================== */\nhtml.jss-active #jss-meal-seg {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  padding: 5px;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-glass);\n  border: 1px solid var(--jss-border);\n  box-shadow: var(--jss-specular);\n  direction: rtl;\n  isolation: isolate;\n}\n\nhtml.jss-active .jss-meal-indicator {\n  position: absolute;\n  inset-block: 5px;\n  inset-inline-start: 5px;\n  width: calc((100% - 10px) / 3);\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-accent-grad);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 6px 16px rgba(0, 200, 179, 0.25);\n  z-index: 0;\n  pointer-events: none;\n  transform: translateX(0%);\n  transition: transform 280ms var(--jss-spring);\n}\n\nhtml.jss-active #jss-meal-seg[data-jss-active-idx=\"1\"] .jss-meal-indicator {\n  transform: translateX(-100%);\n}\n\nhtml.jss-active #jss-meal-seg[data-jss-active-idx=\"2\"] .jss-meal-indicator {\n  transform: translateX(-200%);\n}\n\nhtml.jss-active .jss-meal-btn {\n  position: relative;\n  z-index: 1;\n  min-height: var(--jss-tap);\n  border-radius: var(--jss-radius-pill);\n  border: 0;\n  background: transparent;\n  color: var(--jss-muted);\n  font-family: var(--jss-font);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: color 180ms var(--jss-ease), transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active .jss-meal-btn:active {\n  transform: scale(0.96);\n}\n\nhtml.jss-active .jss-meal-btn[aria-pressed=\"true\"] {\n  color: var(--jss-accent-ink);\n}\n\nhtml.jss-active #jss-week-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--jss-space-2);\n  padding: 6px;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-glass);\n  border: 1px solid var(--jss-border);\n  box-shadow: var(--jss-specular);\n}\n\nhtml.jss-active .jss-week-label {\n  flex: 1;\n  text-align: center;\n  font-size: 14px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: var(--jss-text);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\nhtml.jss-active .jss-week-btn {\n  min-width: var(--jss-tap);\n  min-height: var(--jss-tap);\n  padding: 0 14px;\n  border-radius: var(--jss-radius-pill);\n  border: 1px solid var(--jss-border);\n  background: var(--jss-glass-strong);\n  box-shadow: var(--jss-specular);\n  color: var(--jss-text);\n  font-family: var(--jss-font);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active .jss-week-btn:active {\n  transform: scale(0.96);\n}\n\n/* Sticky Glass Save Bar above floating bottom nav */\nhtml.jss-active #jss-sticky-save {\n  position: fixed;\n  inset-block-end: calc(var(--jss-bottomnav-h) + var(--jss-safe-bottom) + 14px);\n  inset-inline: var(--jss-space-3);\n  z-index: 8900;\n  max-width: 480px;\n  margin-inline: auto;\n  padding: 6px;\n  border-radius: var(--jss-radius-pill);\n  background: var(--jss-chrome-solid);\n  border: 1px solid var(--jss-border-strong);\n  box-shadow: var(--jss-specular), var(--jss-shadow-float);\n}\n\n@supports ((backdrop-filter: blur(16px)) or (-webkit-backdrop-filter: blur(16px))) {\n  html.jss-active:not(.jss-reduce-effects) #jss-sticky-save {\n    background: var(--jss-chrome-glass);\n    -webkit-backdrop-filter: blur(16px) saturate(150%);\n    backdrop-filter: blur(16px) saturate(150%);\n  }\n}\n\nhtml.jss-active .jss-sticky-save-inner {\n  width: 100%;\n}\n\nhtml.jss-active #jss-sticky-save-btn {\n  width: 100%;\n  min-height: 50px;\n  border-radius: var(--jss-radius-pill);\n  border: 0;\n  background: var(--jss-accent-grad);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.34);\n  color: var(--jss-accent-ink);\n  font-family: var(--jss-font);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: transform 180ms var(--jss-spring);\n}\n\nhtml.jss-active #jss-sticky-save-btn:active {\n  transform: scale(0.97);\n}\n\nhtml.jss-active #jss-sticky-save-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n/* ==========================================================================\n   Tables -> Liquid Glass Day/Row Cards (zero DOM cloning, no backdrop-filter)\n   ========================================================================== */\nhtml.jss-active table[data-jss-cardified=\"1\"] {\n  display: block !important;\n  width: 100% !important;\n  border: 0 !important;\n  background: transparent !important;\n  border-collapse: separate !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] thead {\n  display: none !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead {\n  display: block !important;\n  margin-block-end: var(--jss-space-2);\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead > tr {\n  display: flex !important;\n  align-items: center;\n  gap: var(--jss-space-2);\n  padding: 8px var(--jss-space-4);\n  border-radius: var(--jss-radius-sm);\n  border: 1px dashed var(--jss-border-strong);\n  background: var(--jss-glass);\n  color: var(--jss-muted);\n  font-size: 12px;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"][data-jss-header-controls=\"1\"] thead th {\n  border: 0 !important;\n  background: transparent !important;\n  color: var(--jss-muted) !important;\n  padding: 2px !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: var(--jss-space-3) !important;\n  width: 100% !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: var(--jss-space-2) !important;\n  padding: var(--jss-space-4) !important;\n  border-radius: var(--jss-radius-card) !important;\n  border: 1px solid var(--jss-border) !important;\n  background: var(--jss-glass) !important;\n  box-shadow: var(--jss-specular), var(--jss-shadow-card) !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  transition: transform 180ms var(--jss-spring), border-color 180ms var(--jss-ease);\n}\n\n/* Capped card stagger entrance (first 8 cards only, once per render) */\nhtml.jss-active:not(.jss-reduce-effects) table[data-jss-cardified=\"1\"] tbody > tr[data-jss-stagger=\"1\"] {\n  animation: jssCardEnter 280ms var(--jss-spring) both;\n}\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(2) { animation-delay: 30ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(3) { animation-delay: 60ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(4) { animation-delay: 90ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(5) { animation-delay: 120ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(6) { animation-delay: 150ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(7) { animation-delay: 180ms; }\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr:nth-child(8) { animation-delay: 210ms; }\n\nhtml.jss-active.jss-reduce-effects table[data-jss-cardified=\"1\"] tbody > tr {\n  background: var(--jss-bg-solid) !important;\n  box-shadow: none !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-disabled=\"1\"] {\n  background: var(--jss-glass-disabled) !important;\n  border-color: rgba(255, 255, 255, 0.05) !important;\n  opacity: 0.62;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-checked=\"1\"] {\n  border-color: rgba(45, 212, 191, 0.52) !important;\n  background: rgba(45, 212, 191, 0.07) !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr[data-jss-day-card=\"1\"]:not([data-jss-disabled=\"1\"]) {\n  cursor: pointer;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: var(--jss-space-3) !important;\n  padding: 5px 0 !important;\n  border: 0 !important;\n  border-block-end: 1px solid rgba(255, 255, 255, 0.055) !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  color: var(--jss-text) !important;\n  background: transparent !important;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td:last-child {\n  border-block-end: 0 !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-label]::before {\n  content: attr(data-jss-label);\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--jss-muted);\n  flex-shrink: 0;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td:has(select),\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-has-select=\"1\"] {\n  flex-direction: column !important;\n  align-items: stretch !important;\n  gap: 6px !important;\n}\n\nhtml.jss-active table[data-jss-cardified=\"1\"] tbody > tr > td[data-jss-col=\"day\"] {\n  font-size: 16px !important;\n  font-weight: 800 !important;\n  color: var(--jss-accent) !important;\n}\n\n/* Empty grid message always visible */\nhtml.jss-active .empty-grid,\nhtml.jss-active [data-jss-empty-state=\"1\"] {\n  display: block !important;\n  visibility: visible !important;\n  opacity: 1 !important;\n  padding: var(--jss-space-4) !important;\n  border-radius: var(--jss-radius-card) !important;\n  border: 1px dashed var(--jss-border-strong) !important;\n  background: var(--jss-glass) !important;\n  color: var(--jss-muted) !important;\n  text-align: center !important;\n  font-size: 14px !important;\n  margin: var(--jss-space-2) 0 !important;\n}\n\n/* ==========================================================================\n   Toasts (lifted cleanly above floating bottom nav & sticky save bar)\n   ========================================================================== */\nhtml.jss-active [data-jss-toast=\"1\"] {\n  position: fixed !important;\n  inset-block-end: calc(var(--jss-bottomnav-h) + var(--jss-sticky-save-h) + var(--jss-safe-bottom) + 24px) !important;\n  inset-inline: var(--jss-space-3) !important;\n  max-width: 480px !important;\n  margin-inline: auto !important;\n  z-index: 9500 !important;\n  padding: 12px 16px !important;\n  border-radius: var(--jss-radius-control) !important;\n  background: #101b24 !important;\n  border: 1px solid rgba(45, 212, 191, 0.42) !important;\n  box-shadow: var(--jss-specular), var(--jss-shadow-float) !important;\n  color: var(--jss-text) !important;\n  font-size: 14px !important;\n  font-weight: 600 !important;\n  min-height: 44px;\n  animation: jssToastUp 240ms var(--jss-spring) both;\n}\n\nhtml.jss-active [data-jss-toast=\"1\"][data-jss-toast-type=\"error\"] {\n  background: #271118 !important;\n  border-color: var(--jss-danger-border) !important;\n  color: #ffe4e6 !important;\n}\n\n/* ==========================================================================\n   Reduced Motion\n   ========================================================================== */\n@media (prefers-reduced-motion: reduce) {\n  html.jss-active *,\n  html.jss-active *::before,\n  html.jss-active *::after {\n    transition-duration: 0.01ms !important;\n    animation-duration: 0.01ms !important;\n    animation-delay: 0ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\nhtml.jss-active.jss-reduce-effects *,\nhtml.jss-active.jss-reduce-effects *::before,\nhtml.jss-active.jss-reduce-effects *::after {\n  transition-duration: 0.01ms !important;\n  animation-duration: 0.01ms !important;\n  animation-delay: 0ms !important;\n}\n";
})();

/* ==========================================================================
   Jahrom University Self-Service Mobile Skin (v0.3.1 — Liquid Glass)
   Pure client-side, zero-network, WebForms-safe, idempotent & reversible.
   Never reads password, captcha, or Plain-named fields.
   Never logs, stores, or transmits personal data, balances, or IDs.
   ========================================================================== */
(function (root) {
  "use strict";

  var VERSION = "0.3.1";
  var STORAGE_ENABLED = "jss_v01_enabled";
  var STORAGE_REDUCE = "jss_v01_reduce_effects";

  var isApplying = false;
  var observer = null;
  var debounceTimer = null;
  var savedViewportContent = null;
  var keydownBound = false;
  var movedNodes = []; // [{ node, parent, next }] for exact reverse restore on toggle-off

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

  function isOrigHidden(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.getAttribute && node.getAttribute("data-jss-orig-hidden") === "1") return true;
    return !!(node.closest && node.closest('[data-jss-orig-hidden="1"]'));
  }

  // Snapshot originally-hidden elements BEFORE html.jss-active is added (Bug B1)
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
          // Ignore computedStyle errors in minimal DOMs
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
  // Live Menu Discovery (never fabricate URLs; always trigger original nodes)
  // --------------------------------------------------------------------------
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
        if (isInjected(a) || isOrigHidden(a)) continue;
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
        if (isInjected(cand) || isOrigHidden(cand)) continue;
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
      if (isInjected(el) || isOrigHidden(el)) continue;
      var href = (el.getAttribute("href") || "").toLowerCase();
      var onclick = (el.getAttribute("onclick") || "").toLowerCase();
      var label = getButtonLabel(el);
      if (href.indexOf("logout") !== -1 || onclick.indexOf("logout") !== -1 || label === "خروج") {
        return el;
      }
    }
    return null;
  }

  var KNOWN_MENU_PATH_RE = /\/(mycullinan|reservation|foodbasket|epay|survey)\/[^?#]*\.aspx/i;
  var SIDEBAR_SECTION_LABELS = ["کالینان من", "خرید غذا", "سبد غذایی", "پرداخت اینترنتی", "نظرسنجی"];

  // Guardrail: returns true if el holds main page content (never hide it!)
  function containsMainContent(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = (el.tagName || "").toUpperCase();
    if (el === document.body || el === document.documentElement || tag === "FORM") return true;
    if (el.querySelector('[id*="cphMain" i], [name*="cphMain" i], .empty-grid, #jss-meal-seg, #jss-week-bar')) {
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

  // P2: Robustly locate legacy authenticated sidebar (works on arbitrary <div>/<td> markup)
  function findLegacySidebar() {
    var allAnchors = document.querySelectorAll("a[href]");
    var menuAnchors = [];
    var i, a, href, lbl;
    for (i = 0; i < allAnchors.length; i++) {
      a = allAnchors[i];
      if (isInjected(a) || isOrigHidden(a)) continue;
      href = a.getAttribute("href") || "";
      lbl = normText(a);
      if (!lbl || lbl === "خروج") continue;
      if (KNOWN_MENU_PATH_RE.test(href)) {
        menuAnchors.push(a);
      }
    }

    var candidate = null;
    if (menuAnchors.length >= 3) {
      // Find lowest common ancestor of all known menu links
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

    // Fallback: container holding >= 2 known accordion headings without main content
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

    // Climb upward to capture avatar/profile/credit block inside the same sidebar column,
    // stopping before main content or the top header banner.
    while (candidate.parentElement &&
           !containsMainContent(candidate.parentElement) &&
           !hasHeaderBannerText(candidate.parentElement)) {
      candidate = candidate.parentElement;
    }
    return candidate;
  }

  // P1: Robustly locate legacy authenticated header banner(s) & desktop footer
  function findLegacyHeaders(sidebarEl) {
    var signals = [];
    var i, el, txt, lower;

    // 1) body > header
    var bodyHeaders = document.querySelectorAll("body > header:not([data-jss-injected])");
    for (i = 0; i < bodyHeaders.length; i++) {
      if (!containsMainContent(bodyHeaders[i])) signals.push(bodyHeaders[i]);
    }

    // 2) Logout postback link/button (outside sidebar)
    var logoutEl = findLogoutControl();
    if (logoutEl && (!sidebarEl || !sidebarEl.contains(logoutEl))) {
      signals.push(logoutEl);
    }

    // 3) Cullinan logo / diamond / header images (outside sidebar & main content)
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

    // 4) Text signals: "سامانه تغذیه کالینان", "CULLINAN AUTOMATION", "تاریخ امروز", legacy footer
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

    // Climb each signal to its highest safe chrome container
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

  // P6: Read credit chips display-only from sidebar/header DOM BEFORE hiding chrome.
  // Never log, store, or transmit credit values.
  function findCreditTexts(sidebarEl) {
    var results = [];
    var sources = [];
    if (sidebarEl && !isInjected(sidebarEl)) sources.push(sidebarEl);

    var queried = document.querySelectorAll(
      'header:not([data-jss-injected]), aside:not([data-jss-injected]), [class*="sidebar" i]:not([data-jss-injected]), [id*="sidebar" i]:not([data-jss-injected]), [class*="credit" i]:not([data-jss-injected]), [id*="credit" i]:not([data-jss-injected])'
    );
    for (var q = 0; q < queried.length; q++) {
      if (sources.indexOf(queried[q]) === -1) sources.push(queried[q]);
    }

    // Fallback: small non-table elements in case sidebar/credit wrapper has unknown classes
    var smallEls = document.querySelectorAll("div, span, p, li");
    for (var s = 0; s < smallEls.length; s++) {
      var se = smallEls[s];
      if (isInjected(se) || isOrigHidden(se)) continue;
      if (se.closest && se.closest('table[data-jss-cardified="1"]')) continue;
      var st = normText(se);
      if (st.length >= 6 && st.length <= 240 && st.indexOf("اعتبار") !== -1) {
        if (sources.indexOf(se) === -1) sources.push(se);
      }
    }

    var patterns = [
      /اعتبار\s+سلف\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/,
      /اعتبار\s+رستوران\s*[:：]?\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/
    ];
    var labels = ["اعتبار سلف", "اعتبار رستوران"];
    for (var p = 0; p < patterns.length; p++) {
      for (var i = 0; i < sources.length; i++) {
        if (isInjected(sources[i]) || isOrigHidden(sources[i])) continue;
        var m = normText(sources[i]).match(patterns[p]);
        if (m) {
          var unit = m[2] ? " " + m[2].replace("ريال", "ریال") : "";
          var chip = labels[p] + ": " + m[1].replace(/\s+/g, " ").trim() + unit;
          if (results.indexOf(chip) === -1) results.push(chip);
          break;
        }
      }
    }
    if (results.length === 0) {
      var genericPat = /اعتبار\s*[:：]\s*([0-9۰-۹][0-9۰-۹,٬\.\s]*?)\s*(ریال|ريال|تومان)?(?=\s|$)/;
      for (var g = 0; g < sources.length; g++) {
        if (isInjected(sources[g]) || isOrigHidden(sources[g])) continue;
        var gm = normText(sources[g]).match(genericPat);
        if (gm) {
          var gUnit = gm[2] ? " " + gm[2].replace("ريال", "ریال") : "";
          results.push("اعتبار: " + gm[1].replace(/\s+/g, " ").trim() + gUnit);
          break;
        }
      }
    }
    return results.slice(0, 2);
  }

  // P7: Display-only user summary from existing sidebar DOM BEFORE hiding it.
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

  // --------------------------------------------------------------------------
  // Shell: Top App Bar, Bottom Nav, Drawer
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

  // P3 & P4: Force main authenticated content full-width, strip legacy white columns/floats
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
      }
      cur = cur.parentElement;
    }

    // Clear stubborn inline white backgrounds / fixed widths / floats on visible layout wrappers
    var wrappers = form.querySelectorAll("div, main, section, article, p, span");
    for (var i = 0; i < wrappers.length; i++) {
      var w = wrappers[i];
      if (isInjected(w) || isOrigHidden(w)) continue;
      if (w.getAttribute("data-jss-hidden-chrome") === "1" ||
          (w.closest && w.closest('[data-jss-hidden-chrome="1"]'))) continue;
      if (w.getAttribute("data-jss-toast") === "1" ||
          w.getAttribute("data-jss-empty-state") === "1" ||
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
        setInlineImportant(w, "color", "#f4f7fb");
      }
    }
  }

  function buildOrUpdateTopBar(pageType, preCredits) {
    var existing = document.getElementById("jss-topbar");
    var titleText = detectPageTitle(pageType);
    var credits = pageType === "login" ? [] : (preCredits || findCreditTexts());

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

      var creditStrip = createEl("div", { id: "jss-credit-strip", class: "jss-credit-strip" });
      existing.appendChild(creditStrip);

      document.body.insertBefore(existing, document.body.firstChild);
    }

    // Bug B2: strictly no hamburger button on login; ensure present on authenticated pages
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

    if (credits.length > 0) {
      document.documentElement.classList.add("jss-has-credits");
    } else {
      document.documentElement.classList.remove("jss-has-credits");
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

    var reduceEl = document.getElementById("jss-reduce-effects-btn");
    if (reduceEl) {
      var isReduced = document.documentElement.classList.contains("jss-reduce-effects");
      reduceEl.textContent = isReduced ? "کاهش افکت‌ها: روشن" : "کاهش افکت‌ها: خاموش";
    }

    var logoutEl = document.getElementById("jss-drawer-logout-btn");
    if (logoutEl) {
      logoutEl.style.display = findLogoutControl() ? "flex" : "none";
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
  // Login Page Enhancement (v0.2.0 — Fixes B1, B3, B4, B5, B6, B7, B8)
  // Never reads password, captcha, or Plain-named input .value!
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
      (el.getAttribute("data-jss-saved-placeholder") || "") + " " +
      (el.getAttribute("autocomplete") || "")).toLowerCase();
  }

  function findLoginInputs(form) {
    var inputs = form.querySelectorAll("input");
    var out = { username: null, password: null, captcha: null, text: [] };
    var i, el, type, hint;
    for (i = 0; i < inputs.length; i++) {
      el = inputs[i];
      // Bug B1: NEVER pick or reveal originally-hidden inputs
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

    // A) Announcements heading, list, and items (Bug B3)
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

    // Also catch standalone announcement links (date-prefixed or containing اطلاعیه)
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

    // B) Footer ("شرکت پدیده عصر فناوری" / "Powered by") (Bug B3)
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
    // Keep only innermost containers so parent wrappers aren't over-marked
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
        // If parent only holds "Powered by" + link, mark the parent as footer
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

    // C) Button & Link Hierarchy (Bug B4): ONLY ONE primary button ("ورود")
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

      // Password recovery link
      if (txt.indexOf("بازیابی") !== -1 || txt.indexOf("فراموشی") !== -1 || txt.indexOf("فراموش") !== -1) {
        el.setAttribute("data-jss-role", "recovery-link");
        continue;
      }

      // Secondary / SSO / server-side login buttons
      if (txt.indexOf("سمت سرور") !== -1 ||
          txt.indexOf("پنجره") !== -1 ||
          txt.indexOf("خدمات هوشمند") !== -1 ||
          txt.indexOf("یکپارچه") !== -1 ||
          txt.indexOf("احراز هویت") !== -1 ||
          txt.toLowerCase().indexOf("sso") !== -1) {
        el.setAttribute("data-jss-role", "secondary-btn");
        continue;
      }

      // Exact primary login button ("ورود" / "ورود به سامانه")
      if (!result.primaryBtn && (txt === "ورود" || txt === "ورود به سامانه" || txt === "ورود کاربر")) {
        el.setAttribute("data-jss-role", "primary-btn");
        result.primaryBtn = el;
        continue;
      }

      // Track first submit as fallback primary only if no exact "ورود" exists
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

    // D) Validation / captcha error text (Bug B5)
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

    // 1) Hide decorative/banner images (all except the captcha)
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

    // 2) Strip legacy backgrounds ONLY from visible non-role, non-error containers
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

    // 3) Bug B6: Captcha image centered directly above its full-width input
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
    } else {
      var divs = form.querySelectorAll("div");
      for (i = 0; i < divs.length; i++) {
        if (isInjected(divs[i]) || isOrigHidden(divs[i])) continue;
        var txt = normText(divs[i]);
        if (txt.indexOf("کد امنیتی") !== -1 && !divs[i].querySelector("input") &&
            divs[i].getAttribute("data-jss-login-error") !== "1") {
          divs[i].setAttribute("data-jss-captcha-box", "1");
          break;
        }
      }
    }

    // 4) Visible Liquid Glass inputs ONLY (never touch originally-hidden inputs — Bug B1)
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
      setInlineImportant(input, "min-height", "52px");
      setInlineImportant(input, "margin-inline", "0");
      setInlineImportant(input, "padding", "12px 16px");
      setInlineImportant(input, "border", "1px solid rgba(255,255,255,0.15)");
      setInlineImportant(input, "border-radius", "18px");
      setInlineImportant(input, "background-color", "rgba(255,255,255,0.05)");
      setInlineImportant(input, "background-image", "none");
      setInlineImportant(input, "color", "#f4f7fb");
      setInlineImportant(input, "-webkit-text-fill-color", "#f4f7fb");
      setInlineImportant(input, "caret-color", "#2dd4bf");
      setInlineImportant(input, "font-size", "16px");
      setInlineImportant(input, "text-align", "start");
      setInlineImportant(input, "box-shadow", "inset 0 1px 0 rgba(255,255,255,0.09)");
      setInlineImportant(input, "box-sizing", "border-box");
    }

    // 5) Visible labels + Bug B7: eliminate duplicate label/placeholder text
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

      // Bug B7: clear placeholder when it repeats the visible label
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

    // 6) Bug B5: Move validation/captcha error directly above primary login button
    if (roles.errorNode && roles.primaryBtn && roles.primaryBtn.parentElement &&
        roles.errorNode !== roles.primaryBtn && !roles.errorNode.contains(roles.primaryBtn)) {
      moveNodeSafely(roles.errorNode, roles.primaryBtn.parentElement, roles.primaryBtn);
    }
  }

  // --------------------------------------------------------------------------
  // Weekly Reservation: Sliding RTL Meal Control, Week Switcher, Day Cards, Save
  // --------------------------------------------------------------------------
  function findMealControl() {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel) || isOrigHidden(sel)) continue;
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
    var count = 0;
    var labels = document.querySelectorAll("label, a, button, [role='tab']");
    for (var k = 0; k < labels.length; k++) {
      var node = labels[k];
      if (isInjected(node) || isOrigHidden(node)) continue;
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
        "aria-label": "انتخاب وعده غذایی",
        "data-jss-active-idx": "0"
      });

      // Sliding Liquid Glass indicator
      existing.appendChild(createEl("span", {
        class: "jss-meal-indicator",
        "aria-hidden": "true"
      }));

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
    var activeIdx = 0;
    for (var i = 0; i < btns.length; i++) {
      var m = btns[i].getAttribute("data-jss-meal") || "";
      var isActive = activeMeal.indexOf(m) !== -1;
      btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
      if (isActive) activeIdx = i;
    }
    seg.setAttribute("data-jss-active-idx", String(activeIdx));
  }

  function findWeekControl() {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (isInjected(sel) || isOrigHidden(sel)) continue;
      var nameAttr = (sel.getAttribute("name") || "").toLowerCase();
      var optText = "";
      for (var j = 0; j < sel.options.length; j++) {
        optText += " " + normText(sel.options[j]);
      }
      if (nameAttr.indexOf("week") !== -1 || optText.indexOf("هفته") !== -1) {
        return { kind: "select", el: sel };
      }
    }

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
      if (isInjected(btn) || isOrigHidden(btn)) continue;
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
    if (pageType === "login") return;
    var tables = document.querySelectorAll("table");
    for (var t = 0; t < tables.length; t++) {
      var table = tables[t];
      if (isInjected(table) || isOrigHidden(table)) continue;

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
        if (isOrigHidden(row)) continue;
        var cells = row.querySelectorAll("td");
        if (!cells.length) continue;

        // Capped stagger entrance (first 8 cards only, once per render)
        if (r < 8 && !row.getAttribute("data-jss-stagger-done")) {
          row.setAttribute("data-jss-stagger", "1");
          row.setAttribute("data-jss-stagger-done", "1");
        }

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
  function enhanceGenericElements(pageType) {
    var labels = document.querySelectorAll("label");
    for (var i = 0; i < labels.length; i++) {
      if (isInjected(labels[i]) || isOrigHidden(labels[i])) continue;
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

    // On login page, inline validation errors are handled by Bug B5 (not floating toasts)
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
      // Bug B1: Record originally-hidden elements BEFORE adding html.jss-active
      snapshotOrigHidden();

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

      var chromeInfo = null;
      var credits = [];
      var userSummary = null;
      if (pageType !== "login") {
        var sidebarEl = findLegacySidebar();
        var headerEls = findLegacyHeaders(sidebarEl);
        chromeInfo = { sidebar: sidebarEl, headers: headerEls };
        // P6 & P7: Read display-only credit chips & user summary BEFORE hiding chrome
        credits = findCreditTexts(sidebarEl);
        userSummary = findUserSummary(sidebarEl);
      }

      hideLegacyChrome(pageType, chromeInfo);
      buildOrUpdateTopBar(pageType, credits);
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
      "border-radius:999px;border:1px solid rgba(55,224,216,0.45);background:#0c1018;color:#f4f7fb;" +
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
      html.classList.remove(
        "jss-active", "jss-reduce-effects", "jss-page-login",
        "jss-has-sticky-save", "jss-has-credits"
      );
      html.removeAttribute("data-jss-page");

      // Remove all injected DOM nodes (including injected style & viewport)
      var injected = document.querySelectorAll('[data-jss-injected="1"]');
      for (var i = 0; i < injected.length; i++) {
        injected[i].remove();
      }

      // Move any relocated original nodes (captcha, error banner) back in reverse order
      for (var m = movedNodes.length - 1; m >= 0; m--) {
        var rec = movedNodes[m];
        if (rec && rec.parent && rec.node) {
          try {
            rec.parent.insertBefore(rec.node, rec.next);
          } catch (_e2) {
            // Original parent may be gone after postback
          }
        }
      }
      movedNodes = [];

      // Restore original placeholders cleared to prevent label duplication (Bug B7)
      var phEls = document.querySelectorAll("[data-jss-saved-placeholder]");
      for (var p = 0; p < phEls.length; p++) {
        phEls[p].setAttribute("placeholder", phEls[p].getAttribute("data-jss-saved-placeholder") || "");
        phEls[p].removeAttribute("data-jss-saved-placeholder");
      }

      // Restore hidden controls & strip all data-jss-* markers from host DOM
      var marked = document.querySelectorAll(
        "[data-jss-hidden-chrome], [data-jss-cardified], [data-jss-label], [data-jss-col], " +
        "[data-jss-has-select], [data-jss-day-card], [data-jss-disabled], [data-jss-checked], " +
        "[data-jss-empty-state], [data-jss-toast], [data-jss-toast-type], [data-jss-choice-row], [data-jss-header-controls], " +
        "[data-jss-captcha-box], [data-jss-captcha-img], [data-jss-login-decor], [data-jss-aria-added], " +
        "[data-jss-orig-hidden], [data-jss-role], [data-jss-login-error], [data-jss-stagger], [data-jss-stagger-done], [data-jss-main-wrap], " +
        ".jss-visually-hidden-control"
      );
      var attrsToRemove = [
        "data-jss-hidden-chrome", "data-jss-cardified", "data-jss-label", "data-jss-col",
        "data-jss-has-select", "data-jss-day-card", "data-jss-disabled", "data-jss-checked",
        "data-jss-empty-state", "data-jss-toast", "data-jss-toast-type", "data-jss-choice-row", "data-jss-header-controls",
        "data-jss-captcha-box", "data-jss-captcha-img", "data-jss-login-decor",
        "data-jss-orig-hidden", "data-jss-role", "data-jss-login-error", "data-jss-stagger", "data-jss-stagger-done", "data-jss-main-wrap"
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

      // Restore original inline styles saved by login cleanup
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
