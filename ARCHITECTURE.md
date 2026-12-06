# ARCHITECTURE.md — HodderNet Technical Architecture

This document explains how HodderNet is built, how its client-side scripts coordinate without a backend, and what constraints keep it 100% offline-capable.

---

## 1. High-Level Pipeline

```mermaid
flowchart LR
    A["content_data.py\n(CATEGORIES + SITES)"] --> B["build.py\n(Validate + Render)"]
    B --> C["index.html\n(Portal Home)"]
    B --> D["assets/sites-index.js\n(Offline Site Index)"]
    B --> E["sites/&lt;slug&gt;/index.html\n(43 Mini-Sites)"]
    F["assets/kidnet.css"] -.-> C
    F -.-> E
    G["assets/portal.js"] -.-> C
    H["assets/kidnet.js"] -.-> E
    D -.-> C
    D -.-> E
```

- **Build-time**: Python 3 (`build.py`) validates `content_data.py` and writes static HTML files plus `assets/sites-index.js`.
- **Runtime**: Pure vanilla ES5/ES6-compatible browser JavaScript (`portal.js`, `kidnet.js`) with zero external dependencies and no build bundler.

---

## 2. Offline & `file://` Design Constraints

HodderNet is designed to work when opened directly from a folder (`file:///.../index.html`) or served from any static web server:

- **No `fetch()` for local data**: Local data needed by scripts (the list of sites for "Surprise Me!") is emitted as a classic `<script src="...assets/sites-index.js">` that assigns `window.HODDERNET_SITES`.
- **No ES Modules (`type="module"`)**: Classic IIFE scripts avoid `file://` CORS restrictions.
- **No external assets**: System fonts (`"Trebuchet MS", "Comic Sans MS", Verdana, sans-serif`) and native Unicode emoji provide playful visuals with zero network requests.
- **Resilient `localStorage`**: Every storage read/write is guarded with `try / catch` so strict browser sandboxes degrade gracefully without breaking page interactivity.

---

## 3. Client-Side Globals & `localStorage` Schemas

### Global Objects
- `window.HODDERNET_SITES` (from `assets/sites-index.js`):
  ```js
  [
    { slug: "farm-animals", title: "Farm Animals", emoji: "🚜", cat: "animals" },
    ...
  ]
  ```
- `window.HodderNet` (from `assets/kidnet.js`):
  - `loadProgress()` → `{ visited: string[], stars: string[] }`
  - `markVisited(slug)` → adds `slug` to `visited`
  - `markStar(slug)` → adds `slug` to both `visited` and `stars`
  - `celebrate()` → launches pure-CSS confetti burst (skipped when `prefers-reduced-motion: reduce`)

### `localStorage` Keys
1. **`hoddernet-progress`**
   ```json
   {
     "visited": ["farm-animals", "dinosaurs"],
     "stars": ["dinosaurs"]
   }
   ```
   - Written by `assets/kidnet.js` (on page visit and perfect quiz score) and custom games (`math-games`, `memory-match`).
   - Read by `assets/portal.js` to render the progress bar and tile badges (`✓` for visited, `⭐` for star).

2. **`hoddernet-messages`**
   ```json
   [
     { "who": "Sam", "text": "Please add space rockets!", "when": "12/5/2026" }
   ]
   ```
   - Read and written by the Message Box tool in `assets/portal.js`.

3. **`hoddernet-theme`**
   - Plain string: `"pastel"`, `"space"`, or `"calm"`.
   - Synced across `index.html` (`portal.js`) and all mini-sites (`kidnet.js`) via `body[data-theme]`.

4. **`hoddernet-favorites`**
   ```json
   ["minecraft-science", "chemistry-lab", "lego-engineering"]
   ```
   - Toggled from any site header (`kidnet.js`) and used by the `❤️ Favorites` filter & tile hearts in `portal.js`.

---

## 4. CSS Design System (`assets/kidnet.css`)

All colors are defined as CSS custom properties under `:root`:

| Token | Value | Usage |
|---|---|---|
| `--pink` / `--pink-dark` | `#ff8fab` / `#d6336c` | Site headers, active filters, headings |
| `--blue` / `--blue-dark` | `#74c0fc` / `#1971c2` | Search bar, reveals, modals, nav pills |
| `--yellow` / `--yellow-soft` | `#ffd43b` / `#fff9db` | Fact cards, Surprise Me button, messages |
| `--green` / `--green-dark` | `#8ce99a` / `#2b8a3e` | Tool buttons, correct answers, progress |
| `--purple` / `--purple-soft` | `#b197fc` / `#f3f0ff` | Quiz option pills, draw canvas border |
| `--red` / `--red-soft` | `#e03131` / `#ffc9c9` | Wrong quiz answers, modal close button |

Responsive breakpoints adapt hero typography, navigation pills, and memory cards for mobile screens (`<= 560px`), and `@media (prefers-reduced-motion: reduce)` disables animations/transitions.

---

## 5. Automated Testing (`tests/test_site.py`)

The `unittest` suite checks six invariants:
1. `content_data.py` passes `build.validate_data()`.
2. No two sites share identical fact lists.
3. `index.html` displays the accurate site count, links every site, and has zero broken local `href`/`src` paths.
4. Every `sites/<slug>/index.html` exists, has zero nested `.card` sections, has zero broken relative paths, and renders valid `data-correct` quiz attributes.
5. No orphan directories exist inside `sites/`.
6. Zero `http://` or `https://` URLs exist in core HTML/CSS/JS files.
