# ROADMAP.md — Future Ideas for HodderNet

A curated backlog of improvements for future human contributors and AI sessions. All ideas should preserve HodderNet's core promise: **100% offline, zero external dependencies, kid-safe, and joyful**.

---

## 🎮 New Interactive Mini-Games
- **World Flags Matching Game** (`world-flags`): Upgrade or complement the quiz with an endless emoji-flag matcher.
- **Color Mixer Lab** (`colors-light` / `art`): Interactive RGB/paint mixing sandbox where kids blend colors and see the resulting hex/name.
- **Rhythm / Piano Pad** (`music`): Simple 1-octave keyboard using the built-in browser Web Audio API (no audio files needed!).
- **Pattern Sequence Game** (`shapes-patterns`): "What comes next?" emoji/shape pattern builder.
- **Typing / Spelling Playground** (`wordplay`): Friendly offline word-unscramble or palindrome checker.

## 🌍 New Mini-Site Topics
- **Space Exploration & Rockets** (ISS, Mars rovers, Voyager)
- **Coding & Robots** (algorithms, loops, binary, friendly robots)
- **Rainforests & Jungles** (layers of the rainforest, cool creatures)
- **Rocks, Gems & Crystals** (igneous/sedimentary/metamorphic, geodes)
- **Cooking & Kitchen Science** (why bread rises, emulsions, taste)
- **Sports & Movement** (how muscles work, Olympic history, fairness)

## 🎨 Portal & Accessibility Enhancements
- **Theme Switcher**: Let kids pick Pastel Rainbow (default), Space Dark Mode, or High-Contrast Reading Mode (saved in `localStorage`).
- **Read-Aloud Button**: Optional browser `speechSynthesis` narration button on fun facts for early readers.
- **Favorites / Bookmarks**: Let kids heart (`❤️`) their favorite mini-sites to pin them at the top of the portal.
- **Printable Coloring / Activity Mode**: `@media print` stylesheet so kids can print Draw Pad art or quiz worksheets cleanly.
- **Sound Effects Toggle**: Gentle, muted-by-default Web Audio API chimes for quiz answers and confetti.

## 🛠️ Developer & Tooling Improvements
- **Quiz Difficulty / Multi-Round Mode**: Support larger question pools in `content_data.py` that deal 3–5 random questions per round.
- **Automated Link/JS Smoke Test**: Optional headless browser smoke test script for verifying interactive tools (Calculator, Draw Pad, Memory Match, Math Challenge).
