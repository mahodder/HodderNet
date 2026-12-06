# 🌈 HodderNet

**Your friendly, 100% offline corner of the internet for curious kids.**

HodderNet is a zero-dependency static web portal featuring **56 kid-friendly mini-sites** across 7 categories — complete with fun facts, click-to-reveal Q&As, **🚀 Genius Deep Dive** cards, randomized quizzes with confetti celebrations, 9 interactive mini-games & puzzle labs, sensory-friendly themes, explorer progress badges, favorites, and 8 built-in tools & sandboxes.

No internet connection, no tracking, no ads, no external CDNs, and no build toolchains beyond Python 3's standard library.

---

## ✨ Features

- **56 Educational Mini-Sites** across 7 categories:
  - 🧱 Building, Coding & Tech (4 sites: Minecraft & Real Science, 3×3 Crafting & Materials Lab, LEGO & Engineering, Logic Gates & Computers)
  - 🔬 Science, Space & Chemistry (10 sites, including Molecule Maker Lab, Extreme Elements, Black Holes & Quantum)
  - 🏛️ History & World (11 sites, including History Timeline Detective, Ancient Greece, Secret Codes & History 15-Mission Codebreaker Academy, History's Wild Inventions)
  - 🔢 Math & Logic Games (6 sites, including 12-Level Pattern Sequence Cracker, Math Challenge Machine & Emoji Memory Match)
  - 🦁 Animals & Nature (8 sites)
  - 🎨 Fun, Facts & Culture (9 sites, including Wild & Weird Facts & Playable Web Audio Synth Piano)
  - 💛 People & Feelings (8 sites)
- **Sensory & Focus-Friendly Portal (`index.html`)**:
  - **Theme Switcher**: 🌈 Pastel, 🌌 Space Dark (low-glare), and 🌿 Calm Focus modes persisted across every page
  - **❤️ Favorites** bookmarking on site pages + dedicated Favorites filter on the portal
  - Instant search across titles and tags, category filters with live counts, and **🎲 Surprise Me!**
  - **Explorer Progress Bar & Tile Badges** (`✓` explored, `⭐` quiz/game starred) saved locally in `localStorage`
- **8 Built-in Fun Tools & Sandboxes**:
  - ⚛️ **Mini Periodic Table Explorer** — 42 clickable elements with facts, search, and Mystery Element Quiz
  - 🧱 **Brick & Block Builder** — 16×11 Minecraft & LEGO-style block canvas with grid toggle & Save Blueprint PNG
  - 🎲 **Wild Fact Machine** — **1,216** curated mind-bending science, chemistry, history, space, LEGO, Minecraft, and tech/codes facts with live search, category filters, and a non-repeating deck
  - 📡 **Morse Code Telegraph** — instant text-to-Morse translator with live Web Audio beeps and blinking signal lamp
  - ⏱️ **Quest Focus Timer** — 5/10/15/25m presets, custom quest label, visual progress bar, and optional Web Audio chime
  - 🧮 **Calculator** with parentheses, keyboard support, and safe expression evaluation
  - 🎨 **Draw Pad** with 8 colors, eraser, brush sizes (`S`/`M`/`L`), undo history, clear, and **Save PNG**
  - 💌 **Message Box** for leaving local notes (with optional name and delete support)
- **Interactive Site Pages**:
  - Fun facts grid + collapsible Q&A reveals with **👀 Reveal All / Hide All**
  - Auto-shuffled quizzes with **🔄 Try Again** and confetti bursts on perfect scores
  - Previous / Random / Next navigation bar on every page

---

## 🚀 Quick Start

### Option 1: Open directly (100% offline)
Double-click `index.html` to open HodderNet in any modern browser.

### Option 2: Run a local server (recommended for `localStorage` consistency)
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## 🛠️ Building & Testing

HodderNet uses `content_data.py` as its **single source of truth**. After editing content or templates, regenerate all HTML files and run the test suite:

```bash
# Validate content_data.py without writing files
python3 build.py --check

# Regenerate index.html, assets/sites-index.js, and all sites/<slug>/index.html
python3 build.py

# Run the automated verification suite (zero external dependencies)
python3 -m unittest discover -s tests -v
```

---

## 📁 Project Structure

```text
HodderNet/
├── content_data.py          # Single source of truth: CATEGORIES & SITES
├── facts_data.py            # Single source of truth: 1,216 Wild Fact Machine facts
├── build.py                 # Static site generator + schema validator
├── index.html               # Generated portal home page
├── assets/
│   ├── kidnet.css           # Shared design system & responsive styles
│   ├── kidnet.js            # Shared quiz engine, reveals, progress & confetti
│   ├── portal.js            # Portal search, filters, badges, and 8 interactive tools
│   ├── sites-index.js       # Generated offline site index for Random Site
│   └── facts-data.js        # Generated offline fact database for Wild Fact Machine
├── sites/
│   └── <slug>/index.html    # Generated mini-site pages (43 sites)
├── tests/
│   └── test_site.py         # Automated HTML, link, quiz & offline-only checks
├── AGENTS.md                # Guide for AI coding assistants
├── ARCHITECTURE.md          # Technical architecture & data schemas
├── CONTRIBUTING.md          # How to add new sites, games, and tools
└── ROADMAP.md               # Ideas for future enhancements
```

---

## 📚 Documentation

- **[AGENTS.md](AGENTS.md)** — Essential rules, schemas, and verification steps for AI agents.
- **[ARCHITECTURE.md](ARCHITECTURE.md)** — Build pipeline, design tokens, `localStorage` schemas, and offline constraints.
- **[CONTRIBUTING.md](CONTRIBUTING.md)** — Step-by-step templates for adding new sites, custom games, or tools.
- **[ROADMAP.md](ROADMAP.md)** — Backlog of future ideas and enhancements.

---

## 📄 License

See [LICENSE](LICENSE) for details.
