# Nafis Noor Nabil — Portfolio V2 (Phase 2)

This is a working copy of the original static portfolio. The original homepage content and section layouts remain mostly unchanged. Do not deploy this alpha as the final redesign.

## Preview on your Mac

1. Extract this ZIP to a separate folder.
2. Open the extracted `portfolio-v2-phase2` folder in VS Code.
3. Run `python3 -m http.server 8000` from that folder (or use Live Server).
4. Open `http://localhost:8000/` and `http://localhost:8000/style-guide.html`.

The existing compiled Tailwind stylesheet is included, with asset-path fixes, so npm is not required just to preview. To edit Tailwind utilities or regenerate the stylesheet, run `npm ci` then `npm run build` (or `npm run watch`). This uses the original locked Tailwind 3 dependencies. `css/output.css` is generated; edit `css/input.css` or `css/custom.css` instead.

## Folder responsibilities

- `index.html`: original homepage, migrated to new paths.
- `gallery.html`: existing artwork collection with local CSS; old URL redirects.
- `css/input.css`: Tailwind source, `css/output.css`: generated utilities, `css/custom.css`: shared V2 tokens and components.
- `js/main.js`: existing menu and tabs, simplified and guarded; intersection observer reveal.
- `assets/`: grouped image assets, icons, existing resume.
- `data/`: seed project/artwork JSON and empty arrays for future content. Not connected to the homepage yet. Missing repository URLs are null rather than guessed.
- `style-guide.html`: standalone shared-style preview, not linked from the homepage. Remove it before public deployment if desired.

## Decisions / limitations

Single light theme for the new design (legacy dark artwork gallery and teal skills section remain). Original active font families Nunito Sans and Poppins; the unused local SF UI font is not redistributed. Existing artwork images are unchanged; descriptive alt text for unnamed artwork is still needed. No new framework, no backend, no theme toggle. The old contact form still needs replacement; no messages are sent. Original external font/Lottie requests still require internet. The smooth journey slider, featured skills, data rendering, project GitHub buttons and commented-out case study feature are scheduled for later phases. No new data claims or repository links were invented.

## Git

Keep your original repository and history. The ZIP excludes `.git`, macOS metadata and `node_modules`. Work in a new branch when integrating the new files; do not overwrite the original repository blindly.

Next: redesign the hero section.

## Phase 1 checks

All local HTML asset references and JSON image paths were checked; JavaScript and Tailwind config syntax checks passed. Browser rendering could not be verified because Chromium blocked local navigation in the review environment. A fresh Tailwind build could not be run offline because the dependency cache was incomplete; the included migrated compiled CSS supports preview without npm. Run `npm ci` and `npm run build` on your Mac when connected to the internet.

## Phase 2 — Responsive navigation

- `index.html`: sticky white navigation outside the hero with NN. branding, six section links and a local resume download. Experience targets the existing `#tabs` section. The gallery retains its original back link; its redesign comes later.
- `css/custom.css`: responsive navigation (mobile breakpoint 900px), active underline, animated hamburger and dropdown, scroll offset, and a legacy hero height adjustment so the header does not force content overlap. No Tailwind rebuild is needed.
- `js/main.js`: menu closes on a link, Escape, outside click or breakpoint change; scroll/resize updates the active link based on actual section positions. Collapsed links are inert. Without JavaScript, the mobile links remain visible.

The old section order, hero content, experience tabs, skills, projects and contact form are intentionally retained. The included resume is the existing PDF; verify it is current before deploying. No external dependencies were added.

Validation: HTML anchor/asset checks, local PDF signature check, JSON parsing, CSS stylesheet parsing and JavaScript syntax passed. Browser navigation was blocked by the environment, so actual rendering, touch/keyboard behavior, scroll highlighting and download behavior require a local browser test.

### Local acceptance checklist

1. Open the homepage and scroll through sections; the header should stay at the top and the relevant link should highlight.
2. Click each of the six links; the header should not cover the section heading.
3. Narrow the browser below 900px; open the hamburger menu, choose a link, and check that it closes. Repeat with Escape and a click outside.
4. Resize back to desktop with the menu open; navigation links should remain visible.
5. Click Resume and verify the downloaded PDF opens and is current.
