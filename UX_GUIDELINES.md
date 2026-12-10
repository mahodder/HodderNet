# HodderNet UX Guidelines (AuDHD + Gifted Kid-First Design)

These guidelines define the UX and visual design standards for all HodderNet pages, portal views, tools, and interactive labs. **Follow these rules whenever adding or updating any page.**

---

## 1. Who We Are Designing For

**Primary Target Audience: Gifted children ages 8–13 with AuDHD (Autism + ADHD).**
Every feature, lab, copy choice, and layout decision moving forward must be designed with this exact audience in mind:
- **High intellectual curiosity, zero high-school jargon wall**: Wants real science, real math, real systems, and deep rabbit holes — never watered-down or babyish, **AND** always introduced through clear, plain, visual-first intuition (e.g., countable colored atom dots & `BEFORE / AFTER` before textbook jargon like `Reactants / Products`).
- **Action-first, fast-skimming instinct**: Tends to scroll straight to interactive labs and tap controls rapidly. Labs must make the goal visually obvious in 1 second, reward thoughtful experimentation (with gentle anti-mashing pauses & clue highlights), and pair reading/listening (`Fact Deck`, `Read To Me`, `Clue Hunter`) with tangible feedback.
- **Sensory sensitivity**: Too many competing borders, emojis, bright pills, or stacked banners cause visual overwhelm; always keep a 1-tap `🔊 / 🔇` global mute and `🌬️ Calm Corner` accessible.
- **Executive-function support**: Too many choices upfront cause initiation paralysis; predictable structure, bite-sized 1-card-at-a-time facts, Undo safety, and 1-click entry into flow make starting effortless.
- **Impulsive-click safety**: Destructive or parent/admin actions must never sit in the main browsing flow; presets that overwrite work (like Turtle Coder examples) must be visually separated from building blocks and push to an Undo stack.

---

## 2. Above-the-Fold & Visual Hierarchy Rules

1. **Content first, chrome second**: On the portal, the first row of mini-sites should be visible without scrolling on a standard laptop or iPad. On mini-sites, the intro/interactive lab should appear immediately below the header.
2. **One clear primary action per zone**: Guide the eye with contrast and size. If every button is a giant colorful pill, nothing stands out.
3. **Max 1 row for filter bars & quick docks on desktop**: Keep labels short and scannable (1–2 words + emoji, e.g. `🔬 Science`, not `🔬 Science, Space & Chemistry (18)`).
4. **No redundant headings or filler subtitles**: If a search placeholder or button label already explains a section, skip the extra heading or tagline paragraph.

---

## 3. Sensory & Cognitive Load Rules

1. **Always keep a 1-click Calm anchor**: `🌬️ Calm Corner` stays 1 click away in the portal top bar — predictable, calm, and never buried.
2. **Group display settings together**: Theme (`Pastel`, `Space Dark`, `Calm Focus`), `SFX`, and `Aa+ Comfort` belong inside a single **⚙️ Display** modal/drawer rather than cluttering the top bar.
3. **Respect all 3 themes & Reading Comfort mode**:
   - Always use CSS custom properties (`var(--surface)`, `var(--ink)`, `var(--blue)`, etc.) — never hardcode `#fff` or `#000` text/backgrounds that break Space Dark or Calm Focus.
   - Ensure text remains readable and layouts don't break when `body[data-comfort="1"]` increases font size and letter spacing.
4. **Zero surprise audio or harsh motion**:
   - Sound effects must always honor the global `hoddernet-sfx` toggle and stay gentle.
   - Never use flashing animations; always honor `@media (prefers-reduced-motion: reduce)`.

---

## 4. Executive Function & Progressive Disclosure Rules

1. **Default to calm, expand on demand**:
   - Secondary tools, full trophy shelves, and daily quests should start as **compact 1-line summaries or collapsible toggles** (`➕ More Tools`, `🎯 Today's Quests ▾`), expanding only when wanted.
   - Never show empty clutter (e.g., hide `❤️ Favorites (0)` until at least 1 favorite exists).
2. **Protect against impulsive clicks**:
   - Never place `Reset`, `Clear All Progress`, `Export`, or `Import` in the main hero or browsing area. Keep them inside the **Profile / Settings** modal, and always confirm before resetting.
3. **Clear, gentle feedback**:
   - Use encouraging, non-punishing feedback in quizzes and labs (e.g. `"Almost! Try again!"` instead of harsh red errors or buzzer sounds).
   - Give visible progress indicators (stars, step counters, checkmarks) without nagging.

---

## 5. Gifted-Friendly Depth & Interactive Lab Rules (Ages 8–13 AuDHD)

1. **Layer depth naturally**: Structure mini-sites as **Bite-Sized Fact Deck (1 card at a time + Read Aloud) → Click-to-Reveal Q&As → 🚀 Genius Deep Dive → Interactive Lab** so kids aren't hit by a wall of text, while gifted readers can dive as deep as they want.
2. **Hands-on first, crystal-clear goal**: Every interactive lab should be immediately understandable to an 8–13 year old without reading a manual — pair real science/math with plain labels, visual manipulatives, gentle hints that highlight *where* to look, and `Undo` / `Reset` safety.
3. **Never auto-complete challenges on load**: Initial slider/demo states must require genuine user interaction to solve Challenge #1.
4. **Award ⭐ stars for meaningful milestones**: Custom labs should call `window.HodderNet.markStar("slug")` when the user completes a challenge or explores deeply (triggering the global Star Earned celebration banner + next-lab suggestion).

---

## 6. Layout, Responsive & Accessibility Checklist

Before shipping any new page or UI change, verify:
- [ ] Every horizontal flex bar has `flex-wrap: wrap` so it never overflows on iPad or narrow screens.
- [ ] All non-submit `<button>` elements have `type="button"`.
- [ ] Icon-only buttons have `aria-label`; toggles use `aria-pressed` or `aria-expanded`; dynamic status text uses `aria-live="polite"`.
- [ ] Interactive targets are comfortable to tap/click (at least ~36–44px tall on touch devices).
- [ ] Never nest `<section class="card">` inside another `.card`.
- [ ] All new or updated content is provided in **both English and Canadian French (`fr-CA`)** in `i18n_fr/`.
- [ ] Works 100% offline over both `file://` and `http://` with zero external URLs and `try/catch` around `localStorage`.
