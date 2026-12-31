// Rebuild dist/jahrom-self-skin.user.js + dist/bookmarklet-loader.txt from src/.
// Usage: node tools/build.js   (run from repo root)
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(root, "src/skin.css"), "utf8");
const js = fs.readFileSync(path.join(root, "src/skin.js"), "utf8");
const version = (js.match(/var VERSION = "([^"]+)"/) || [])[1];
if (!version) throw new Error("VERSION not found in src/skin.js");
const header = `// ==UserScript==
// @name         Jahrom University Self-Service Mobile Skin
// @name:fa      پوسته موبایل سامانه تغذیه دانشگاه جهرم
// @namespace    https://self.jahromu.ac.ir/
// @version      ${version}
// @description  Voluntary, per-student dark minimal RTL mobile skin for self.jahromu.ac.ir (client-side only, zero network).
// @description:fa پوسته موبایل تیره، ساده و راست‌به‌چپ برای سامانه تغذیه دانشگاه جهرم (کاملاً سمت کاربر و بدون درخواست شبکه).
// @homepageURL  https://github.com/AMIRChs/jahrom-self-skin
// @updateURL    https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @downloadURL  https://raw.githubusercontent.com/AMIRChs/jahrom-self-skin/main/dist/jahrom-self-skin.user.js
// @match        https://self.jahromu.ac.ir/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

`;
const bundle = header +
  "(function () {\n  \"use strict\";\n  window.__JSS_CSS__ = " + JSON.stringify(css) + ";\n})();\n\n" + js;
fs.writeFileSync(path.join(root, "dist/jahrom-self-skin.user.js"), bundle);
// Tiny bookmarklet loader: the full inline bookmarklet was ~114 KB, far above
// Android bookmark limits. This loader pulls the same userscript file from
// jsDelivr (GitHub CDN mirror) and runs it in the university page itself,
// with the student's own IP/account. It may be blocked by the site's CSP.
const loader =
  "javascript:(function(){" +
  "if(location.hostname!=='self.jahromu.ac.ir'){alert('اول برو توی سایت سلف دانشگاه، بعد این بوکمارک رو بزن.');return}" +
  "if(window.__JSS_LOADER__)return;window.__JSS_LOADER__=1;" +
  "var s=document.createElement('script');" +
  "s.src='https://cdn.jsdelivr.net/gh/AMIRChs/jahrom-self-skin@main/dist/jahrom-self-skin.user.js?v='+Date.now();" +
  "s.onerror=function(){window.__JSS_LOADER__=0;alert('پوسته لود نشد؛ اینترنتت رو چک کن یا روش نصب اصلی رو استفاده کن.') };" +
  "document.head.appendChild(s)})()";
fs.writeFileSync(path.join(root, "dist/bookmarklet-loader.txt"), loader + "\n");
console.log("built v" + version,
  "userscript", Buffer.byteLength(bundle),
  "bookmarklet-loader", Buffer.byteLength(loader));
