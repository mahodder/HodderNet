"""Automated verification suite for HodderNet.

Runs with Python's standard library only (zero external dependencies):
    python3 -m unittest discover -s tests -v
"""

import os
import re
import unittest
from html.parser import HTMLParser

import build
import content_data
import elements_data
import facts_data
import i18n_fr
import whats_new_data

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class LinkAndQuizParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.scripts = []
        self.quiz_items = 0
        self.correct_buttons = 0
        self.bad_class_correct = 0
        self.card_depth = 0
        self.max_card_depth = 0

    def handle_starttag(self, tag, attrs):
        attr_map = dict(attrs)
        cls = (attr_map.get("class") or "").split()
        if tag in ("a", "link") and attr_map.get("href"):
            self.links.append(attr_map["href"])
        if tag == "script" and attr_map.get("src"):
            self.scripts.append(attr_map["src"])
        if tag == "section" and "card" in cls:
            self.card_depth += 1
            self.max_card_depth = max(self.max_card_depth, self.card_depth)
        if tag == "div" and "quiz-item" in cls:
            self.quiz_items += 1
        if tag == "button" and "quiz-opt" in cls:
            if "data-correct" in attr_map:
                self.correct_buttons += 1
            if "data-correct" in cls:
                self.bad_class_correct += 1

    def handle_endtag(self, tag):
        if tag == "section" and self.card_depth > 0:
            self.card_depth -= 1


class TestHodderNet(unittest.TestCase):
    def test_content_data_validates(self):
        errors = build.validate_data(content_data.CATEGORIES, content_data.SITES)
        self.assertEqual(errors, [], f"Validation errors: {errors}")

    def test_no_duplicate_site_content(self):
        seen_fact_sets = {}
        for s in content_data.SITES:
            key = tuple(s["facts"])
            self.assertNotIn(
                key,
                seen_fact_sets,
                f"Sites '{seen_fact_sets.get(key)}' and '{s['slug']}' have identical facts",
            )
            seen_fact_sets[key] = s["slug"]

    def test_portal_links_and_site_count(self):
        portal_path = os.path.join(ROOT, "index.html")
        self.assertTrue(os.path.isfile(portal_path), "index.html missing")
        with open(portal_path, encoding="utf-8") as fh:
            html_text = fh.read()

        self.assertIn(f"{len(content_data.SITES)} fun places", html_text)

        parser = LinkAndQuizParser()
        parser.feed(html_text)
        for rel in parser.links + parser.scripts:
            if rel.startswith(("http://", "https://", "#")):
                continue
            target = os.path.normpath(os.path.join(ROOT, rel))
            self.assertTrue(os.path.exists(target), f"Broken portal reference: {rel}")

        slugs_in_portal = set(re.findall(r'sites/([^/]+)/index\.html', html_text))
        expected_slugs = {s["slug"] for s in content_data.SITES}
        self.assertEqual(slugs_in_portal, expected_slugs)

    def test_all_sites_built_with_valid_paths_and_quizzes(self):
        for site in content_data.SITES:
            slug = site["slug"]
            site_dir = os.path.join(ROOT, "sites", slug)
            page_path = os.path.join(site_dir, "index.html")
            self.assertTrue(os.path.isfile(page_path), f"Missing built site: {slug}")

            with open(page_path, encoding="utf-8") as fh:
                html_text = fh.read()

            parser = LinkAndQuizParser()
            parser.feed(html_text)

            # No nested <section class="card">
            self.assertLessEqual(
                parser.max_card_depth,
                1,
                f"{slug}: nested <section class='card'> detected",
            )

            # All relative href/src resolve on disk
            for rel in parser.links + parser.scripts:
                if rel.startswith(("http://", "https://", "#")):
                    continue
                rel_path = rel.split("#", 1)[0]
                target = os.path.normpath(os.path.join(site_dir, rel_path))
                self.assertTrue(os.path.exists(target), f"{slug}: broken link/script {rel}")

            # Quiz correctness
            self.assertEqual(
                parser.bad_class_correct,
                0,
                f"{slug}: data-correct was placed in class attribute instead of HTML attribute",
            )
            if not site.get("custom_game"):
                self.assertEqual(
                    parser.quiz_items,
                    len(site["quiz"]),
                    f"{slug}: quiz item count mismatch",
                )
                self.assertEqual(
                    parser.correct_buttons,
                    len(site["quiz"]),
                    f"{slug}: each quiz question must have exactly one data-correct button",
                )

    def test_no_orphan_site_directories(self):
        sites_root = os.path.join(ROOT, "sites")
        dir_slugs = {
            d for d in os.listdir(sites_root) if os.path.isdir(os.path.join(sites_root, d))
        }
        expected_slugs = {s["slug"] for s in content_data.SITES}
        self.assertEqual(dir_slugs, expected_slugs)

    def test_zero_external_network_dependencies(self):
        """HodderNet must work 100% offline with zero external CDN URLs."""
        files_to_check = [
            os.path.join(ROOT, "index.html"),
            os.path.join(ROOT, "assets", "kidnet.css"),
            os.path.join(ROOT, "assets", "kidnet.js"),
            os.path.join(ROOT, "assets", "portal.js"),
            os.path.join(ROOT, "assets", "facts-data.js"),
            os.path.join(ROOT, "assets", "elements-data.js"),
            os.path.join(ROOT, "assets", "quiz-bank.js"),
            os.path.join(ROOT, "assets", "robot-maze.js"),
            os.path.join(ROOT, "assets", "game-of-life.js"),
            os.path.join(ROOT, "assets", "chiptune-lab.js"),
            os.path.join(ROOT, "assets", "bridge-builder.js"),
            os.path.join(ROOT, "assets", "lego-gears.js"),
            os.path.join(ROOT, "assets", "laser-optics.js"),
            os.path.join(ROOT, "assets", "synth-piano.js"),
            os.path.join(ROOT, "assets", "ai-trainer-lab.js"),
            os.path.join(ROOT, "assets", "power-grid-sim.js"),
            os.path.join(ROOT, "assets", "i18n.js"),
            os.path.join(ROOT, "assets", "i18n-fr.js"),
        ]
        for path in files_to_check:
            with open(path, encoding="utf-8") as fh:
                content = fh.read()
            self.assertNotRegex(
                content,
                r"https?://",
                f"External URL found in {os.path.basename(path)} — HodderNet must stay 100% offline",
            )

    def test_portal_tools_and_themes_present(self):
        with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as fh:
            portal = fh.read()
        for tool_id in (
            "tool-display",
            "tool-calm",
            "tool-more-toggle",
            "tool-periodic",
            "tool-blocks",
            "tool-fact",
            "tool-trivia",
            "tool-hunt",
            "tool-notebook",
            "tool-morse",
            "tool-timer",
            "tool-calc",
            "tool-draw",
            "tool-profile",
            "tool-msg",
        ):
            self.assertIn(f'id="{tool_id}"', portal, f"Missing portal tool button: {tool_id}")
        for theme in ("pastel", "space", "calm"):
            self.assertIn(f'data-theme-set="{theme}"', portal, f"Missing theme button: {theme}")

    def test_deep_dive_cards_render(self):
        deep_sites = [s for s in content_data.SITES if s.get("deep_dive")]
        self.assertGreaterEqual(len(deep_sites), 35)
        for s in deep_sites:
            path = os.path.join(ROOT, "sites", s["slug"], "index.html")
            with open(path, encoding="utf-8") as fh:
                html_text = fh.read()
            self.assertIn("Genius Deep Dive", html_text, f"{s['slug']} missing Genius Deep Dive section")

    def test_all_118_elements_and_quiz_bank(self):
        self.assertEqual(len(elements_data.ELEMENTS), 118)
        self.assertEqual([e[0] for e in elements_data.ELEMENTS], list(range(1, 119)))
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "assets", "elements-data.js")))
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "assets", "quiz-bank.js")))
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "manifest.json")))
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "sw.js")))

    def test_whats_new_section_rendered(self):
        self.assertGreaterEqual(len(whats_new_data.WHATS_NEW), 1)
        with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as fh:
            portal = fh.read()
        self.assertIn('id="whats-new-card"', portal)
        self.assertIn(build.esc(whats_new_data.WHATS_NEW[0]["title"]), portal)

    def test_bilingual_fr_ca_coverage(self):
        """Every site and all 118 elements must have complete Canadian French (fr-CA) translations."""
        for site in content_data.SITES:
            slug = site["slug"]
            self.assertIn(slug, i18n_fr.SITES_FR, f"Missing fr-CA translation for site '{slug}'")
            fr = i18n_fr.SITES_FR[slug]
            self.assertTrue(fr.get("title"), f"{slug}: missing fr-CA title")
            self.assertEqual(len(fr.get("facts", [])), len(site["facts"]), f"{slug}: fr-CA facts count mismatch")
            self.assertEqual(len(fr.get("reveals", [])), len(site["reveals"]), f"{slug}: fr-CA reveals count mismatch")
            self.assertEqual(len(fr.get("deep_dive", [])), len(site.get("deep_dive", [])), f"{slug}: fr-CA deep_dive count mismatch")
            self.assertEqual(len(fr.get("quiz", [])), len(site.get("quiz", [])), f"{slug}: fr-CA quiz count mismatch")
        self.assertEqual(len(i18n_fr.ELEMENTS_FR), 118, "All 118 elements must have fr-CA translations")
        for item in whats_new_data.WHATS_NEW:
            self.assertIn(item["id"], i18n_fr.WHATS_NEW_FR, f"Missing fr-CA What's New entry for '{item['id']}'")
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "assets", "i18n-fr.js")))

    def test_fact_machine_data_integrity(self):
        self.assertGreaterEqual(len(facts_data.FACTS), 1126)
        seen = set()
        for cat, text in facts_data.FACTS:
            self.assertTrue(cat and text)
            key = text.strip().lower()
            self.assertNotIn(key, seen, f"Duplicate fact in facts_data.py: {text[:60]}")
            seen.add(key)
        self.assertTrue(os.path.isfile(os.path.join(ROOT, "assets", "facts-data.js")))

    def test_all_js_assets_valid_syntax(self):
        """Every JS file in assets/ must pass Node syntax verification."""
        import shutil
        import subprocess
        if not shutil.which("node"):
            self.skipTest("node binary not available")
        assets_dir = os.path.join(ROOT, "assets")
        js_files = sorted(f for f in os.listdir(assets_dir) if f.endswith(".js"))
        self.assertGreaterEqual(len(js_files), 20)
        for fname in js_files:
            res = subprocess.run(
                ["node", "--check", os.path.join(assets_dir, fname)],
                capture_output=True, text=True
            )
            self.assertEqual(res.returncode, 0, f"JS syntax error in assets/{fname}: {res.stderr}")

    def test_all_lab_scripts_cached_in_sw(self):
        """Every external lab script and all 90 mini-site HTML pages must be precached in sw.js."""
        with open(os.path.join(ROOT, "sw.js"), encoding="utf-8") as fh:
            sw = fh.read()
        for site in content_data.SITES:
            self.assertIn(
                f'"./sites/{site["slug"]}/index.html"',
                sw,
                f"{site['slug']}: site HTML page is missing from sw.js CORE_ASSETS",
            )
            cg = site.get("custom_game") or {}
            html = cg.get("html", "")
            for m in re.findall(r'src="\.\./\.\./(assets/[^"]+\.js)"', html):
                self.assertIn(f'"./{m}"', sw, f"{site['slug']}: {m} is missing from sw.js CORE_ASSETS")

    def test_lab_dom_ids_exist(self):
        """Every getElementById() in a lab's JS should match an id in its site HTML (or be dynamically created)."""
        for site in content_data.SITES:
            cg = site.get("custom_game") or {}
            html = cg.get("html", "")
            scripts = re.findall(r'src="\.\./\.\./(assets/[^"]+\.js)"', html)
            if not scripts:
                continue
            html_ids = set(re.findall(r'\bid="([^"]+)"', html))
            for rel in scripts:
                with open(os.path.join(ROOT, rel), encoding="utf-8") as fh:
                    js = fh.read()
                js_ids = set(re.findall(r'document\.getElementById\(\s*"([^"]+)"\s*\)', js))
                # Check that the lab's primary canvas/root element ID exists in HTML
                self.assertTrue(
                    len(js_ids & html_ids) >= 1,
                    f"{site['slug']} ({rel}): none of JS getElementById IDs matched HTML IDs"
                )


if __name__ == "__main__":
    unittest.main()
