# Third-Party Notices

All source code in `src/skin.js` and `src/skin.css` (and the self-contained bundles in `dist/`) is **original code** written specifically for `jahrom-self-skin` (v0.2.1). No third-party frameworks, libraries, remote fonts, or external assets are bundled or loaded at runtime.

The visual design language and architectural patterns were informed by the following open-source reference projects reviewed from the handoff packages (no source code, assets, or binaries were copied from any project):

1. **ZedSecure** (`https://github.com/hadi-m/ZedSecure` / handoff reference)
   - **License:** GNU Affero General Public License v3.0 (AGPL-3.0)
   - **Use:** Visual design-language inspiration only (Liquid Glass obsidian palette, subtle teal/violet ambient backdrop, specular-edge translucent cards, floating pill bottom navigation, spring easing, and restrained motion budget). **Zero Kotlin, Compose, shader, or other source code or assets were copied** — all styles and scripts in `jahrom-self-skin` are original web CSS and JavaScript.

2. **Userscript-Plus** (`https://github.com/magicoflolis/Userscript-Plus`)
   - **License:** MIT License
   - **Use:** Conceptual reference for userscript metadata structure and mobile-aware injected UI controls. No source code copied.

3. **Open Props** (`https://github.com/argyleink/open-props`)
   - **License:** MIT License
   - **Use:** Inspiration for CSS custom property token organization (spacing, radii, surfaces, easing) implemented as original `--jss-*` variables. No source code copied.

4. **Pico CSS** (`https://github.com/picocss/pico`)
   - **License:** MIT License
   - **Use:** Inspiration for class-light semantic form styling on generic WebForms pages. No source code copied.

5. **modern-css-reset** (`https://github.com/hankchizljaw/modern-css-reset`)
   - **License:** MIT License
   - **Use:** Inspiration for minimal scoped reset defaults (`box-sizing: border-box`, responsive media defaults) strictly scoped under `html.jss-active`. No global reset or verbatim file copied.

6. **Bootstrap** (`https://github.com/twbs/bootstrap`)
   - **License:** MIT License
   - **Use:** Conceptual reference for card layout, bottom navigation, and responsive table-to-card presentation. No Bootstrap CSS/JS or class system copied.

7. **IUT_Food** (`https://github.com/Abolfazlrwm/IUT_Food`)
   - **License:** MIT License
   - **Use:** UX inspiration for Persian RTL university food-reservation flows and credit presentation. No Qt/C++ code or assets copied.

8. **Vazirmatn** (`https://github.com/rastikerdar/vazirmatn`)
   - **License:** SIL Open Font License 1.1 (OFL)
   - **Use:** Typography reference only. **Not bundled and not loaded over the network** (system font stack `system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif` is used by default).
