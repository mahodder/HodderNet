# CONTRIBUTING.md — Adding to HodderNet

Thanks for helping make HodderNet even more fun for curious kids! Everything in HodderNet is powered by `content_data.py` and `build.py`.

---

## 1. Adding a New Mini-Site

1. Open `content_data.py` and append a new `dict` to `SITES`:

```python
SITES.append(dict(
    slug="coral-reefs",
    emoji="🐠",
    title="Coral Reefs",
    category="animals",
    tags="coral reef ocean fish clownfish sea turtle",
    intro_title="Underwater cities of colour",
    facts=[
        "🪸 Coral looks like colourful rock, but it is actually made by millions of tiny living animals called polyps!",
        "🐠 Even though coral reefs cover less than 1% of the ocean floor, they are home to about 25% of all ocean fish.",
        "🐟 Clownfish live safely inside stinging sea anemones thanks to a special protective slime on their skin.",
        "🌊 Australia's Great Barrier Reef is so huge it can be seen from space!",
        "🐢 Sea turtles visit reefs to nibble algae and keep the coral healthy.",
    ],
    reveals=[
        ("Are corals plants or animals?", "Animals! Each tiny polyp catches microscopic snacks floating by in the water."),
        ("Why do reefs need our help?", "Warm oceans and pollution stress corals. Keeping oceans clean and fighting climate change helps reefs thrive!"),
        ("What is the loudest animal on a coral reef?", "The snapping shrimp! It snaps its claw so fast it creates a tiny bubble that pops louder than a jet engine (for a split second)!"),
    ],
    quiz=[
        ("Are corals plants, rocks, or animals?", ["Animals", "Rocks", "Plants"], 0),
        ("Which giant reef can be seen from space?", ["The Great Barrier Reef", "The Sahara Reef", "The Arctic Reef"], 0),
        ("What protects clownfish from sea anemone stings?", ["Special slime on their skin", "A hard shell", "Swimming super fast"], 0),
    ],
))
```

2. Validate, rebuild, and test:

```bash
python3 build.py --check
python3 build.py
python3 -m unittest discover -s tests -v
```

That's it! Your new site automatically appears on `index.html`, joins the category filter counts, gets Prev/Next/Random navigation, and receives its own `sites/coral-reefs/index.html`.

---

## 2. Adding a New Category

1. Add a new entry to `CATEGORIES` at the top of `content_data.py`:
   ```python
   dict(id="coding", emoji="💻", label="Coding & Robots"),
   ```
2. Assign `category="coding"` to one or more entries in `SITES`.
3. Run `python3 build.py` and `python3 -m unittest discover -s tests -v`.

---

## 3. Adding a Custom Interactive Game Site

Instead of `quiz=[...]`, provide `custom_game=dict(html=..., js=...)`:

```python
custom_game=dict(
    html='''<section class="card">
    <h2>🎮 My Mini-Game</h2>
    <p>Short, clear instructions for kids.</p>
    <div id="mygame"></div>
    <div class="quiz-score" id="myscore"></div>
  </section>''',
    js='''(function(){
  // Keep everything inside an IIFE!
  // Award a star on win:
  // if (window.HodderNet) window.HodderNet.markStar("my-slug");
})();'''
)
```

---

## 4. Content Quality Checklist

- [ ] **Accurate**: Facts verified (no urban myths or outdated science).
- [ ] **Kid-friendly**: Clear, cheerful, encouraging language for ages 5–12.
- [ ] **Original**: No duplicated facts/reveals from other sites.
- [ ] **Searchable**: `tags` are lowercase and include synonyms kids might type.
- [ ] **Offline-safe**: Zero external URLs, images, or scripts.
- [ ] **Tested**: `python3 build.py` and `python3 -m unittest discover -s tests -v` pass cleanly.
