# 🌈 HodderNet

**Your friendly, 100% offline corner of the internet for curious kids.**

HodderNet is a zero-dependency, **bilingual (English & Canadian French `fr-CA`)** static web portal & installable offline PWA featuring **81 kid-friendly mini-sites** across 7 categories — complete with fun facts, click-to-reveal Q&As, **🚀 Genius Deep Dive** cards, randomized quizzes with confetti celebrations, **37 interactive mini-games, simulators & labs** (including How AI Works & History of AI, Energy Sources & City Power Grid Simulator, Laser & Mirror Optics Lab, Bridge Builder Physics Lab v2.0, LEGO Technic Gear Lab v2.0, Conway's Game of Life, and 8-Bit Chiptune Sequencer), neurodiversity-affirming People & Feelings tools, a **🌬️ One-Click Calm Corner**, sensory-friendly themes, **Aa+ Reading Comfort mode**, **Custom Explorer Profile, Multi-Kid Local Profiles, 12 Trophies, Category Mastery Bars, Unlockable Avatars & Printable Certificate**, **Magic Transfer Links & Smart Merge**, **1-Click Recently Visited Resume**, **Jump-to-Lab Mini-Site Navigation**, a **Daily 3-Mission Quest Drawer**, optional **Read-Aloud (`en-US` & `fr-CA`)** & **SFX**, printable worksheet CSS, and a **collapsible tool bar**.

No internet connection, no tracking, no ads, no external CDNs, and no build toolchains beyond Python 3's standard library.

---

## ✨ Features

- **64 Educational Mini-Sites** across 7 categories:
  - 🧱 Building, Coding & Tech (5 sites: Minecraft & Real Science, 3×3 Crafting Lab, LEGO Technic Gear Visualizer, Logic Gates & Binary Lab, Robot Maze Coder)
  - 🔬 Science, Space & Chemistry (15 sites, including Molecule Maker Lab, Acid/Base pH Simulator, Rockets & Solar System Gravity Lab, RGB Light Mixer, Rocks & Minerals, Microbes, Electricity & Magnets, Extreme Elements, Black Holes & Quantum)
  - 🏛️ History & World (12 sites, including 23-Mission Codebreaker Academy with Binary ASCII & Vigenère, History Timeline Detective, Ancient Wonders, Ancient Greece, History's Wild Inventions)
  - 🔢 Math & Logic Games (7 sites, including Nim Gem Strategy Duel, 12-Level Pattern Sequence Cracker, Math Challenge Machine & Emoji Memory Match)
  - 🦁 Animals & Nature (8 sites)
  - 🎨 Fun, Facts & Culture (9 sites, including Wild & Weird Facts & Playable Web Audio Synth Piano)
  - 💛 People & Feelings (8 sites)
- **Sensory & Focus-Friendly Portal (`index.html`)**:
  - **🌬️ One-Click Calm Corner**: Always-accessible button in the top bar with a live 4·4·4·4 Box Breathing canvas, 4 quick sensory reset picks, and direct links to Sensory Lab & Big Feelings
  - **Theme Switcher**: 🌈 Pastel, 🌌 Space Dark (low-glare), and 🌿 Calm Focus modes persisted across every page
  - **🎮 Interactive Labs Filter & Collapsible Tool Bar**: Jump straight to interactive labs/simulators with one click, and keep the top tool bar tidy (Top 6 tools + `➕ More Tools`)
  - **🆕 What's New Board**: Live release highlights right on the portal with unread `NEW!` badge and quick-jump buttons to new sites & tools
  - **Explorer Ranks, Trophies & Daily 3-Mission Quests**: Earn ranks (`Curious Explorer` → `HodderNet Legend`), unlock 7 category trophies, and check off 3 date-seeded daily quests
  - **🗣️ Read-Aloud & 🔊 Global SFX Toggle**: Optional browser `speechSynthesis` narration on fact cards and gentle Web Audio chimes
  - **❤️ Favorites**, instant search, category filters, and **🎲 Surprise Me!**
- **13 Built-in Fun Tools & Sandboxes**:
  - ⚛️ **Full 118-Element Periodic Table (Compact + True 18-Column View) & Bohr Atom Builder**
  - 🧱 **Brick & Block Builder** — 16×11 Minecraft & LEGO-style canvas with **Undo**, **Day/Night/Nether skies**, **Tree & House stamps**, **3 localStorage Save/Load slots**, & Save PNG
  - 🎲 **Wild Fact Machine** — **1,216** curated facts with live search, category filters, **❤️ Save Favorite Facts**, and non-repeating deck
  - 🏆 **Trivia Boss Battle** — endless 3-heart streak challenge pulling from all site quiz questions with best-streak tracking
  - 🗺️ **The Great HodderNet Scavenger Hunt** — 10 cross-site mystery clues unlocking the 👑 Master Detective trophy
  - 📓 **My Discovery Notebook** — offline scratchpad for logging science theories, LEGO ideas, and codes (included in JSON Save Export)
  - 📡 **Morse Code Telegraph** — instant text-to-Morse translator with live Web Audio beeps and blinking signal lamp
  - ⏱️ **Quest Focus Timer** — 5/10/15/25m presets, custom quest label, visual progress bar, and optional Web Audio chime
  - 📝 **Site Creator** — design your own HodderNet mini-site with live preview & ready-to-paste Python code
  - 👤 **Explorer Profile & Printable Certificate** — customise avatar, nickname, and title, and print a frameable HodderNet Achievement Certificate
  - 🧮 **Calculator**, 🎨 **Draw Pad** (with Undo & Save PNG), and 💌 **Message Box**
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
