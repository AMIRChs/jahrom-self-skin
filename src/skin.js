/* ==========================================================================
   Jahrom University Self-Service Mobile Skin (v0.1.1)
   Pure client-side, zero-network, WebForms-safe, idempotent & reversible.
   Never reads password, captcha, or Plain-named fields.
   Never logs, stores, or transmits personal data, balances, or IDs.
   ========================================================================== */
(function (root) {
  "use strict";

  var VERSION = "0.1.1";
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
  // --------------------------------------------------------------------------
  function enhanceLoginPage() {
    var form = document.querySelector("form");
    if (!form) return;
    // Locate captcha image or placeholder container without reading captcha input value
    var captchaImg = form.querySelector('img[src*="captcha" i], img[id*="captcha" i], img[alt*="کد" i], img[alt*="امنیتی" i]');
    if (captchaImg && captchaImg.parentElement && !isInjected(captchaImg.parentElement)) {
      captchaImg.parentElement.setAttribute("data-jss-captcha-box", "1");
    } else {
      var divs = form.querySelectorAll("div");
      for (var i = 0; i < divs.length; i++) {
        if (isInjected(divs[i])) continue;
        var txt = normText(divs[i]);
        if (txt.indexOf("کد امنیتی") !== -1 && !divs[i].querySelector("input")) {
          divs[i].setAttribute("data-jss-captcha-box", "1");
          break;
        }
      }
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
        "[data-jss-captcha-box], .jss-visually-hidden-control"
      );
      var attrsToRemove = [
        "data-jss-hidden-chrome", "data-jss-cardified", "data-jss-label", "data-jss-col",
        "data-jss-has-select", "data-jss-day-card", "data-jss-disabled", "data-jss-checked",
        "data-jss-empty-state", "data-jss-toast", "data-jss-toast-type", "data-jss-choice-row", "data-jss-header-controls",
        "data-jss-captcha-box"
      ];
      for (var j = 0; j < marked.length; j++) {
        marked[j].classList.remove("jss-visually-hidden-control");
        for (var a = 0; a < attrsToRemove.length; a++) {
          marked[j].removeAttribute(attrsToRemove[a]);
        }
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
