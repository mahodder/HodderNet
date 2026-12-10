#!/usr/bin/env python3
"""HodderNet static site generator.

Single source of truth: content_data.py -> builds:
  - index.html (portal home page)
  - assets/sites-index.js (lightweight offline index for Random Site button)
  - sites/<slug>/index.html (all mini-sites)

Usage:
  python3 build.py          # validate data and build all files
  python3 build.py --check  # validate content_data.py without writing files
"""

import argparse
import hashlib
import html
import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

SITE_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
{gtm_head}<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — HodderNet</title>
<link rel="stylesheet" href="../../assets/kidnet.css">
</head>
<body data-slug="{slug}" data-emoji="{emoji}" data-title="{title}">
<header class="site-header">
  <div class="site-header-top">
    <a class="back-home" href="../../index.html">🏠 Home</a>
    <span class="cat-chip" data-cat-id="{cat_id}">{cat_emoji} {cat_label}</span>
    <button class="fav-toggle" type="button" data-fav-toggle aria-pressed="false">🤍 Favorite</button>
    <button class="fav-toggle" type="button" data-lang-toggle aria-pressed="false" title="Switch English / Français (Canada)">🌐 EN/FR</button>
    <button class="fav-toggle" type="button" data-sfx-toggle aria-pressed="true" title="Mute or unmute all sounds">🔊 SFX</button>
    <button class="fav-toggle" type="button" data-site-display aria-expanded="false" title="Theme, Sound &amp; Reading Comfort">⚙️ Display</button>
    <a class="fav-toggle calm-anchor-btn" href="../sensory-superpowers/index.html#sec-lab" data-site-calm title="Instant Box Breathing &amp; Calm Lab" style="text-decoration:none">🌬️ Calm</a>
  </div>
  <div class="site-display-drawer" id="site-display-drawer" hidden>
    <div class="theme-switcher" role="group" aria-label="Color theme">
      <button class="theme-btn" type="button" data-theme-set="pastel" title="Pastel Rainbow">🌈 Pastel</button>
      <button class="theme-btn" type="button" data-theme-set="space" title="Space Dark Mode">🌌 Space</button>
      <button class="theme-btn" type="button" data-theme-set="calm" title="Calm Focus Mode">🌿 Calm</button>
      <button class="theme-btn" type="button" data-theme-set="arcade" title="Secret Neon Arcade Theme (15 ⭐)">🕹️ Arcade</button>
    </div>
    <button class="theme-btn" type="button" data-read-comfort aria-pressed="false" title="Larger text &amp; wide spacing">Aa+ Comfort</button>
  </div>
  <h1>{emoji} {title}</h1>
</header>
<main class="container">
  <nav class="site-jump-bar" aria-label="Jump to section">
{jump_links}
  </nav>
  <section class="card" id="sec-facts">
    <div class="card-head">
      <h2>{intro_emoji} {intro_title}</h2>
      <button class="mini-btn" type="button" data-read-aloud>🗣️ Read Aloud</button>
    </div>
    <div class="factgrid">
{facts}
    </div>
  </section>
  <section class="card" id="sec-reveals">
    <div class="card-head">
      <h2>🤔 Click to reveal a fun fact!</h2>
      <button class="mini-btn" type="button" data-toggle-reveals>👀 Reveal All</button>
    </div>
{reveals}
  </section>
{deep_dive}{activity}{related_card}
  <nav class="site-nav" aria-label="Explore more sites">
    <a class="nav-pill" href="../{prev_slug}/index.html" data-nav-slug="{prev_slug}" data-nav-dir="prev" data-nav-emoji="{prev_emoji}">⬅️ {prev_emoji} {prev_title}</a>
    <button class="nav-pill nav-random" type="button" data-random-site>🎲 Surprise Me!</button>
    <a class="nav-pill" href="../{next_slug}/index.html" data-nav-slug="{next_slug}" data-nav-dir="next" data-nav-emoji="{next_emoji}">{next_emoji} {next_title} ➡️</a>
  </nav>
</main>
<script src="../../assets/sites-index.js"></script>
<script src="../../assets/i18n-fr.js"></script>
<script>window.HODDERNET_SITE_FR = {site_fr_json};</script>
<script src="../../assets/kidnet.js"></script>
<script src="../../assets/i18n.js"></script>{custom_script}
</body>
</html>
"""

PORTAL_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
{gtm_head}<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HodderNet — Your Friendly Offline Corner of the Internet</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/kidnet.css">
</head>
<body>
<header class="portal-hero">
  <div class="portal-corner-bar" role="region" aria-label="Language, Profile, Display and Calm Corner">
    <button class="theme-btn" type="button" data-lang-toggle aria-pressed="false" title="Switch between English and Canadian French">🌐 EN / FR</button>
    <button class="theme-btn" type="button" data-sfx-toggle aria-pressed="true" title="Mute or unmute all sounds">🔊 SFX</button>
    <button class="theme-btn" type="button" id="tool-profile" title="Explorer Profile, Trophies &amp; Certificate">👤 Profile</button>
    <button class="theme-btn" type="button" id="tool-display" title="Theme, Sound, Reading Comfort &amp; Save Backup">⚙️ Display</button>
    <button class="theme-btn calm-anchor-btn" type="button" id="tool-calm" title="Instant Box Breathing &amp; Calm Reset">🌬️ Calm Corner</button>
  </div>
  <h1>🌈 HodderNet</h1>
  <div id="profile-greeting" class="profile-greeting"></div>
  <div class="hero-top-bar">
    <span class="progress-banner" id="progress-banner" aria-live="polite"></span>
    <span class="daily-quest-card" id="daily-quest-card"></span>
    <button class="theme-btn" type="button" id="tool-campaigns" title="4-Step Guided Story Adventures across Labs">🗺️ Campaigns (0/8)</button>
    <a class="theme-btn resume-pill" id="resume-last-btn" href="#" hidden></a>
  </div>
  <div class="quest-drawer" id="quest-drawer" hidden></div>
</header>

<div class="filterbar" id="filterbar" role="group" aria-label="Filter by category">
  <button class="filterbtn active" type="button" data-cat="all" aria-pressed="true">✨ All ({site_count})</button>
  <button class="filterbtn" type="button" data-cat="unstarred" id="unstarred-filter-btn" aria-pressed="false">⭐ To Explore ({site_count})</button>
  <button class="filterbtn" type="button" data-cat="favorites" id="fav-filter-btn" aria-pressed="false" hidden>❤️ Favorites (0)</button>
{filter_buttons}
</div>

<div class="toolgrid" id="toolgrid" role="region" aria-label="Fun Tools and Sandboxes">
  <button class="toolbtn" type="button" id="tool-periodic">⚛️ Periodic Table</button>
  <button class="toolbtn" type="button" id="tool-blocks">🧱 Brick Builder</button>
  <button class="toolbtn" type="button" id="tool-fact">🎲 Fact Machine</button>
  <button class="toolbtn" type="button" id="tool-trivia">🏆 Trivia Boss</button>
  <button class="toolbtn tool-extra" type="button" id="tool-hunt" hidden>🗺️ Scavenger Hunt</button>
  <button class="toolbtn tool-extra" type="button" id="tool-timer" hidden>⏱️ Focus Timer</button>
  <button class="toolbtn tool-extra" type="button" id="tool-notebook" hidden>📓 Notebook</button>
  <button class="toolbtn tool-extra" type="button" id="tool-morse" hidden>📡 Morse Code</button>
  <button class="toolbtn tool-extra" type="button" id="tool-calc" hidden>🧮 Calculator</button>
  <button class="toolbtn tool-extra" type="button" id="tool-draw" hidden>🎨 Draw Pad</button>
  <button class="toolbtn tool-extra" type="button" id="tool-msg" hidden>💌 Message Box</button>
  <button class="toolbtn tool-more-toggle" type="button" id="tool-more-toggle" aria-expanded="false">➕ More Tools (7)</button>
</div>

<div class="searchbar">
  <div class="search-wrap">
    <input id="searchbox" type="search" placeholder="🔎 Search {site_count} fun places... (try 'minecraft', 'atoms', 'lego')" aria-label="Search sites">
    <button id="search-clear" class="search-clear" type="button" aria-label="Clear search" hidden>✖</button>
  </div>
  <button class="surprise-btn" id="surprise-btn" type="button">🎲 Surprise Me!</button>
</div>

<div class="mood-bar" id="mood-bar" role="group" aria-label="Pick a lab by mood">
  <span class="recent-strip-label" id="mood-label">🎯 In the mood for:</span>
  <button class="mini-btn" type="button" data-mood="create" id="mood-create">🎨 Create &amp; Art</button>
  <button class="mini-btn" type="button" data-mood="physics" id="mood-physics">🧪 Physics &amp; Space</button>
  <button class="mini-btn" type="button" data-mood="puzzle" id="mood-puzzle">🧩 Brain Puzzles</button>
</div>

<div id="empty-state" class="empty-state" hidden>
  <p>🔍 Hmm, nothing matched your search or filter! Try another word or pick a category above.</p>
  <button type="button" class="mini-btn" id="reset-search">✨ Show Everything</button>
</div>

<div class="recent-strip" id="recent-strip" hidden aria-label="Recently played"></div>

{sections}

{whats_new}

<!-- Display, Comfort & Save Backup Modal -->
<div class="modal" id="modal-display" role="dialog" aria-modal="true" aria-labelledby="display-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="display-title">⚙️ Display, Sound &amp; Save Data</h2>
    <p class="modal-sub">Customise how HodderNet looks, sounds, and feels — saved automatically on this device.</p>
    <div class="display-group">
      <div class="display-label">🌐 Language / Langue</div>
      <div class="theme-switcher" role="group" aria-label="Language">
        <button class="theme-btn" type="button" data-lang-set="en">🇬🇧 English</button>
        <button class="theme-btn" type="button" data-lang-set="fr">🇨🇦 Français (Canada)</button>
      </div>
    </div>
    <div class="display-group">
      <div class="display-label">🎨 Color Theme</div>
      <div class="theme-switcher" role="group" aria-label="Color theme">
        <button class="theme-btn" type="button" data-theme-set="pastel">🌈 Pastel</button>
        <button class="theme-btn" type="button" data-theme-set="space">🌌 Space Dark</button>
        <button class="theme-btn" type="button" data-theme-set="calm">🌿 Calm Focus</button>
        <button class="theme-btn" type="button" data-theme-set="arcade" title="Secret Neon Arcade Theme (15 ⭐)">🕹️ Arcade</button>
      </div>
    </div>
    <div class="display-group">
      <div class="display-label">🔊 Sound &amp; Reading</div>
      <div class="game-controls" style="margin-bottom:0">
        <button class="theme-btn" type="button" data-sfx-toggle aria-pressed="true">🔊 SFX: ON</button>
        <button class="theme-btn" type="button" data-read-comfort aria-pressed="false" title="Larger text &amp; wide spacing">Aa+ Reading Comfort</button>
      </div>
    </div>
    <div class="display-group">
      <div class="display-label">💾 Save Data &amp; Device Transfer</div>
      <div class="game-controls" style="margin-bottom:8px">
        <button class="mini-btn" type="button" id="progress-copy-link" title="Copy a 1-click transfer link to open on another device">🔗 Copy Transfer Link</button>
        <button class="mini-btn" type="button" id="progress-copy-code" title="Copy a compact save code to paste on another device">🔑 Copy Save Code</button>
        <button class="mini-btn" type="button" id="progress-paste-code" title="Paste a save code from another device">📥 Paste Save Code</button>
      </div>
      <div class="game-controls" style="margin-bottom:6px">
        <button class="mini-btn" type="button" id="progress-export" title="Download backup JSON">💾 Export File</button>
        <button class="mini-btn" type="button" id="progress-import" title="Restore or merge backup JSON">📂 Import File</button>
        <button class="mini-btn" type="button" id="progress-reset" style="border-color:var(--red);color:var(--red)">🗑️ Reset Progress</button>
      </div>
      <div id="save-status-msg" style="font-size:0.84rem;font-weight:bold;color:var(--green-dark);min-height:1.1em" aria-live="polite"></div>
      <div id="save-last-backup" style="font-size:0.78rem;color:var(--muted);margin-top:4px"></div>
    </div>
    <p id="privacy-note" style="font-size:0.8rem;color:var(--muted);text-align:center;margin-top:8px">🔒 100% Private — No accounts, no tracking, nothing is sent to the internet. Everything stays safely on your device.</p>
  </div>
</div>

<!-- Smart Merge / Restore Save Confirmation Modal -->
<div class="modal" id="modal-import-confirm" role="dialog" aria-modal="true" aria-labelledby="import-confirm-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="import-confirm-title">📦 Restore Saved Progress</h2>
    <div id="import-confirm-summary" class="fact" style="text-align:center;margin-bottom:12px"></div>
    <p class="modal-sub" id="import-confirm-sub">Choose <strong>Merge</strong> to combine progress from both devices without losing anything, or <strong>Replace</strong> to overwrite this device.</p>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="import-btn-merge">🔀 Merge (Keep Both)</button>
      <button class="mini-btn" type="button" id="import-btn-replace">📥 Replace All</button>
    </div>
  </div>
</div>

<!-- One-Click Calm Corner Modal -->
<div class="modal" id="modal-calm" role="dialog" aria-modal="true" aria-labelledby="calm-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="calm-title">🌬️ Calm Corner — Instant Reset</h2>
    <p class="modal-sub">Take a breath at your own pace. Nothing is urgent right now.</p>
    <div style="text-align:center;margin:6px 0">
      <canvas id="calm-canvas" width="240" height="190" style="max-width:100%;border:3px solid var(--green);border-radius:18px;background:var(--surface-alt)"></canvas>
    </div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="calm-breathe-btn">▶️ Start 4·4·4·4 Breathing</button>
    </div>
    <div class="game-controls" id="calm-quick-picks" style="margin-top:6px">
      <button class="game-pill" type="button" data-cq="🎧 Put on quiet headphones or step into a quieter spot for 3 minutes.">🎧 Too Loud</button>
      <button class="game-pill" type="button" data-cq="💪 Do 10 wall push-ups or squeeze a cushion to release big energy!">💪 Wiggly / Frustrated</button>
      <button class="game-pill" type="button" data-cq="🧊 Sip cold water or splash cool water on your face for an instant reset.">🧊 Overheated</button>
      <button class="game-pill" type="button" data-cq="🌌 Switch to Space Dark or Calm Focus theme and rest for 5 minutes.">🔋 Low Battery</button>
    </div>
    <div class="fact" id="calm-tip" style="text-align:center">Tap how you're feeling above for a quick reset idea!</div>
    <div class="game-controls" style="margin-top:10px">
      <a class="mini-btn wn-link" href="sites/sensory-superpowers/index.html">🎧 Full Sensory Lab →</a>
      <a class="mini-btn wn-link" href="sites/feelings/index.html">💗 Feelings Toolkit →</a>
    </div>
  </div>
</div>

<!-- Periodic Table + Atom Builder Modal -->
<div class="modal" id="modal-periodic" role="dialog" aria-modal="true" aria-labelledby="periodic-title">
  <div class="modal-panel modal-panel-xl">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="periodic-title">⚛️ Periodic Table (118 Elements) &amp; Atom Builder</h2>
    <div class="game-controls" id="periodic-tabs">
      <button class="game-pill active" type="button" data-ptab="table">⚛️ All 118 Elements</button>
      <button class="game-pill" type="button" data-ptab="atom">🔬 Atom Builder</button>
    </div>
    <div id="ptab-table">
      <div class="periodic-controls">
        <input id="periodic-search" type="search" placeholder="🔎 Search 118 elements (e.g. gold, Fe, #79)..." aria-label="Filter elements">
        <button class="mini-btn" type="button" id="periodic-layout-btn">🗺️ 18-Col View</button>
        <button class="mini-btn" type="button" id="periodic-quiz-btn">🎯 Mystery Quiz</button>
      </div>
      <div id="periodic-detail" class="periodic-detail">Click any of the 118 elements below to inspect its atomic number, mass, state, and chemistry fact!</div>
      <div id="periodic-grid" class="periodic-grid"></div>
    </div>
    <div id="ptab-atom" hidden>
      <p class="modal-sub">Add protons, neutrons, and electrons to build real atoms from Hydrogen (#1) to Argon (#18)!</p>
      <div style="text-align:center;margin:8px 0"><canvas id="atom-canvas" width="320" height="240" style="max-width:100%;border:3px solid var(--purple);border-radius:16px;background:var(--surface-alt)"></canvas></div>
      <div id="atom-readout" class="periodic-detail" style="text-align:center"></div>
      <div class="game-controls">
        <button class="game-pill" type="button" data-atom="p+">🔴 +Proton</button>
        <button class="game-pill" type="button" data-atom="p-">🔴 −Proton</button>
        <button class="game-pill" type="button" data-atom="n+">⚪ +Neutron</button>
        <button class="game-pill" type="button" data-atom="n-">⚪ −Neutron</button>
        <button class="game-pill" type="button" data-atom="e+">🔵 +Electron</button>
        <button class="game-pill" type="button" data-atom="e-">🔵 −Electron</button>
      </div>
      <div class="game-controls">
        <button class="mini-btn" type="button" data-preset="6,6,6">✏️ Carbon-12</button>
        <button class="mini-btn" type="button" data-preset="8,8,8">💧 Oxygen-16</button>
        <button class="mini-btn" type="button" data-preset="10,10,10">✨ Neon-20</button>
        <button class="mini-btn" type="button" data-preset="11,12,11">🧂 Sodium-23</button>
      </div>
    </div>
  </div>
</div>

<!-- Brick & Pixel Builder Modal -->
<div class="modal" id="modal-blocks" role="dialog" aria-modal="true" aria-labelledby="blocks-title">
  <div class="modal-panel modal-panel-xl">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="blocks-title">🧱 Brick &amp; Block Builder</h2>
    <p class="modal-sub">Click or drag to place Minecraft &amp; LEGO-style blocks! Right-click (or use Eraser) to remove.</p>
    <div class="block-palette" id="block-palette"></div>
    <div class="block-actions">
      <button class="mini-btn" type="button" id="blocks-undo">↩️ Undo</button>
      <button class="mini-btn" type="button" id="blocks-sky">☀️ Sky: Day</button>
      <button class="mini-btn" type="button" id="blocks-stamp-tree">🌲 +Tree</button>
      <button class="mini-btn" type="button" id="blocks-stamp-house">🏠 +House</button>
      <button class="mini-btn" type="button" id="blocks-grid-toggle">📐 Grid</button>
      <button class="mini-btn" type="button" id="blocks-clear">🗑️ Clear</button>
      <button class="mini-btn" type="button" id="blocks-save">💾 PNG</button>
      <select id="blocks-slot" class="mini-select" aria-label="Build slot">
        <option value="1">Slot 1</option>
        <option value="2">Slot 2</option>
        <option value="3">Slot 3</option>
      </select>
      <button class="mini-btn" type="button" id="blocks-slot-save">📥 Save</button>
      <button class="mini-btn" type="button" id="blocks-slot-load">📤 Load</button>
    </div>
    <p class="modal-sub" id="blocks-slot-msg" aria-live="polite" style="margin-bottom:8px"></p>
    <div class="block-board-wrap">
      <canvas id="blockcanvas" width="640" height="440"></canvas>
    </div>
  </div>
</div>

<!-- Random Fact Machine Modal -->
<div class="modal" id="modal-fact" role="dialog" aria-modal="true" aria-labelledby="fact-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="fact-title">🎲 Wild Fact Machine</h2>
    <input class="timer-quest" id="fact-search" type="search" placeholder="🔎 Search 1,100+ facts (e.g. 'gold', 'creeper', 'viking', 'black hole')..." aria-label="Search facts" style="margin-bottom:10px">
    <div class="game-controls" id="fact-cat-bar"></div>
    <div class="fact-machine-box" id="fact-machine-box" aria-live="polite"></div>
    <div class="game-controls" style="margin-top:14px">
      <button class="surprise-btn" type="button" id="fact-next-btn">⚡ Hit Me With Another Fact!</button>
      <button class="mini-btn" type="button" id="fact-fav-btn">🤍 Save Fact</button>
      <span class="fact-counter" id="fact-counter"></span>
    </div>
  </div>
</div>

<!-- Trivia Boss Battle Modal -->
<div class="modal" id="modal-trivia" role="dialog" aria-modal="true" aria-labelledby="trivia-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="trivia-title">🏆 HodderNet Trivia Boss Battle</h2>
    <p class="modal-sub">Random questions from across ALL HodderNet sites! You have 3 hearts — how long a streak can you build?</p>
    <div class="game-controls" id="trivia-hud" style="font-weight:bold;font-size:1.05rem"></div>
    <div class="fact" id="trivia-q" style="font-size:1.15rem;font-weight:bold;text-align:center;margin-bottom:12px"></div>
    <div class="quiz-opts" id="trivia-opts" style="justify-content:center"></div>
    <div class="quiz-score" id="trivia-status" aria-live="polite" style="text-align:center;margin-top:12px"></div>
    <div class="game-controls" style="margin-top:10px">
      <button class="mini-btn" type="button" id="trivia-restart" hidden>🔄 Play Again</button>
    </div>
  </div>
</div>

<!-- Scavenger Hunt Modal -->
<div class="modal" id="modal-hunt" role="dialog" aria-modal="true" aria-labelledby="hunt-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="hunt-title">🗺️ The Great HodderNet Scavenger Hunt</h2>
    <p class="modal-sub">10 secret clues hidden across HodderNet's mini-sites! Explore to find each answer and unlock the 👑 Master Detective trophy!</p>
    <div id="hunt-progress" class="quiz-score" style="text-align:center;margin-bottom:10px" aria-live="polite"></div>
    <div id="hunt-list" class="factgrid" style="max-height:420px;overflow:auto;padding-right:4px"></div>
  </div>
</div>

<!-- Discovery Notebook Modal -->
<div class="modal" id="modal-notebook" role="dialog" aria-modal="true" aria-labelledby="notebook-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="notebook-title">📓 My Science &amp; Discovery Notebook</h2>
    <p class="modal-sub">Jot down LEGO build blueprints, science theories, secret codes, or cool facts — saved offline right on this device!</p>
    <form class="msgform" id="nb-form">
      <input id="nb-title" type="text" maxlength="50" placeholder="Note title (e.g. My Redstone Door Idea, Cool Element)..." required>
      <textarea id="nb-body" maxlength="800" rows="3" placeholder="Write your discovery or idea here..." required></textarea>
      <button type="submit">💾 Save Note</button>
    </form>
    <div class="msglist" id="nb-list"></div>
  </div>
</div>

<!-- Morse Code Translator & Beeper Modal -->
<div class="modal" id="modal-morse" role="dialog" aria-modal="true" aria-labelledby="morse-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="morse-title">📡 Morse Code Telegraph</h2>
    <p class="modal-sub">Type a secret message to translate it into dots (·) and dashes (−), then transmit it with sound &amp; light!</p>
    <input class="timer-quest" id="morse-input" type="text" maxlength="60" value="HELLO HODDERNET" aria-label="Text to convert to Morse code">
    <div class="morse-lamp-row">
      <span class="morse-lamp" id="morse-lamp">⚫ Signal Off</span>
      <button class="surprise-btn" type="button" id="morse-play">🔊 Transmit Beeps</button>
      <button class="mini-btn" type="button" id="morse-stop">⏹️ Stop</button>
    </div>
    <div class="fact" id="morse-output" style="font-family:monospace;font-size:1.3rem;letter-spacing:2px;text-align:center;word-break:break-word;margin-top:12px"></div>
  </div>
</div>

<!-- Focus Timer Modal -->
<div class="modal" id="modal-timer" role="dialog" aria-modal="true" aria-labelledby="timer-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="timer-title">⏱️ Quest Focus Timer</h2>
    <input class="timer-quest" id="timer-quest" type="text" maxlength="50" placeholder="Current quest (e.g. Build LEGO spaceship, Read 10 min)..." aria-label="Current quest name">
    <div class="game-controls" id="timer-presets">
      <button class="game-pill" type="button" data-mins="5">5 min</button>
      <button class="game-pill active" type="button" data-mins="10">10 min</button>
      <button class="game-pill" type="button" data-mins="15">15 min</button>
      <button class="game-pill" type="button" data-mins="25">25 min</button>
    </div>
    <div class="timer-readout" id="timer-readout">10:00</div>
    <div class="progress-track" style="height:14px;margin:12px 0"><div class="progress-fill" id="timer-bar" style="width:100%"></div></div>
    <div class="game-controls">
      <button class="surprise-btn" type="button" id="timer-start">▶️ Start Quest</button>
      <button class="mini-btn" type="button" id="timer-reset">🔄 Reset</button>
      <button class="mini-btn" type="button" id="timer-sound" aria-pressed="true">🔔 Chime: ON</button>
    </div>
    <p class="timer-status" id="timer-status" aria-live="polite"></p>
  </div>
</div>

<!-- Calculator Modal -->
<div class="modal" id="modal-calc" role="dialog" aria-modal="true" aria-labelledby="calc-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="calc-title">🧮 Calculator</h2>
    <input class="calc-display" id="calc-display" value="0" readonly aria-label="Calculator display">
    <div class="calc-grid" id="calc-grid"></div>
  </div>
</div>

<!-- Message Box Modal -->
<div class="modal" id="modal-msg" role="dialog" aria-modal="true" aria-labelledby="msg-title">
  <div class="modal-panel">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="msg-title">💌 HodderNet Message Box</h2>
    <p class="modal-sub" id="msg-privacy-sub">🔒 Private to this device only — notes &amp; messages are never posted to the internet!</p>
    <form class="msgform" id="msgform">
      <input id="msg-name" type="text" maxlength="30" placeholder="Your first name (optional)">
      <textarea id="msg-text" maxlength="300" rows="3" placeholder="Say something nice or tell us what to add next!" required></textarea>
      <button type="submit">📨 Leave a Message</button>
    </form>
    <div class="msglist" id="msglist"></div>
  </div>
</div>

<!-- Explorer Profile & Printable Certificate Modal -->
<div class="modal" id="modal-profile" role="dialog" aria-modal="true" aria-labelledby="profile-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="profile-title">👤 Explorer Profile, Trophies &amp; Certificate</h2>
    <p class="modal-sub">Track your Explorer Rank &amp; Trophies, customise your avatar, and print your Achievement Certificate!</p>
    <div id="profile-switcher-bar" class="display-group" style="padding:8px 10px;margin-bottom:10px"></div>
    <div id="profile-passport-slot" style="margin-bottom:10px"></div>
    <div id="profile-trophies-slot" class="profile-trophies-box"></div>
    <form class="msgform" id="profile-form">
      <div class="game-controls" id="avatar-picker"></div>
      <div class="creator-row">
        <input id="prof-name" type="text" maxlength="30" placeholder="Your explorer name (e.g. Alex)" aria-label="Explorer name" style="flex:1">
        <input id="prof-title" type="text" maxlength="40" placeholder="Custom title (e.g. Chief Redstone Chemist)" aria-label="Custom explorer title" style="flex:1">
      </div>
      <div class="game-controls">
        <button class="surprise-btn" type="submit">💾 Save Profile</button>
        <button class="mini-btn" type="button" id="prof-cert-btn">🖨️ Print Explorer Certificate</button>
      </div>
    </form>
    <div id="prof-cert-preview" class="cert-card"></div>
  </div>
</div>

<!-- Mission Campaigns Modal -->
<div class="modal" id="modal-campaigns" role="dialog" aria-modal="true" aria-labelledby="campaigns-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="campaigns-title">🗺️ Mission Campaigns (4-Step Story Quests!)</h2>
    <p class="modal-sub" id="campaigns-sub">Follow a guided 4-lab adventure to earn ⭐ stars and stamp official Campaign Medals onto your Explorer Passport!</p>
    <div id="campaigns-summary" class="periodic-detail" style="text-align:center;font-weight:bold;margin-bottom:12px"></div>
    <div id="campaigns-list" class="campaigns-list"></div>
  </div>
</div>

<!-- Draw Pad Modal -->
<div class="modal" id="modal-draw" role="dialog" aria-modal="true" aria-labelledby="draw-title">
  <div class="modal-panel modal-panel-wide">
    <button class="modal-close" type="button" aria-label="Close">✖</button>
    <h2 id="draw-title">🎨 Draw Pad</h2>
    <div class="drawtools" id="drawtools"></div>
    <canvas id="drawcanvas" width="600" height="400"></canvas>
  </div>
</div>

<footer class="portal-footer">Made with ❤️ for curious kids · HodderNet works 100% offline — no internet needed!</footer>

<script src="assets/sites-index.js"></script>
<script src="assets/facts-data.js"></script>
<script src="assets/elements-data.js"></script>
<script src="assets/quiz-bank.js"></script>
<script src="assets/i18n-fr.js"></script>
<script src="assets/portal.js"></script>
<script src="assets/campaigns-passport.js"></script>
<script src="assets/i18n.js"></script>
</body>
</html>
"""


def build_gtm_head():
    """Return optional async GTM snippet only when GTM_ID env var is set at deploy time."""
    gtm_id = os.environ.get("GTM_ID", "").strip()
    if not gtm_id:
        return ""
    safe_id = esc(gtm_id)
    return (
        f'<script async src="https://www.googletagmanager.com/gtm.js?id={safe_id}"></script>\n'
        '<script>\n'
        '  window.dataLayer = window.dataLayer || [];\n'
        '  function gtag(){dataLayer.push(arguments);}\n'
        '  gtag(\'js\', new Date());\n'
        '</script>\n'
    )


def esc(s):
    return html.escape(str(s), quote=True)


def validate_data(categories, sites):
    """Validate content_data.py structure and return a list of error strings."""
    errors = []
    cat_ids = [c["id"] for c in categories]
    if len(cat_ids) != len(set(cat_ids)):
        errors.append("Duplicate category IDs in CATEGORIES")

    seen_slugs = set()
    for idx, site in enumerate(sites):
        slug = site.get("slug", "")
        if not slug:
            errors.append(f"Site #{idx} is missing a slug")
            continue
        if slug in seen_slugs:
            errors.append(f"Duplicate slug: {slug}")
        seen_slugs.add(slug)

        for field in ("emoji", "title", "category", "tags", "facts", "reveals"):
            if not site.get(field):
                errors.append(f"{slug}: missing or empty '{field}'")

        if site.get("category") not in cat_ids:
            errors.append(f"{slug}: unknown category '{site.get('category')}'")

        has_quiz = bool(site.get("quiz"))
        has_game = bool(site.get("custom_game"))
        if not has_quiz and not has_game:
            errors.append(f"{slug}: must define either 'quiz' or 'custom_game'")

        if has_quiz:
            for qi, item in enumerate(site["quiz"]):
                if len(item) != 3:
                    errors.append(f"{slug}: quiz #{qi} must be (question, options, correct_index)")
                    continue
                q, opts, correct = item
                if not q or len(opts) < 2:
                    errors.append(f"{slug}: quiz #{qi} needs a question and >=2 options")
                if not (0 <= correct < len(opts)):
                    errors.append(f"{slug}: quiz #{qi} correct_index {correct} out of range")

        if has_game:
            game = site["custom_game"]
            if not game.get("html"):
                errors.append(f"{slug}: custom_game missing 'html'")

        if site.get("deep_dive"):
            for di, item in enumerate(site["deep_dive"]):
                if len(item) != 2 or not item[0] or not item[1]:
                    errors.append(f"{slug}: deep_dive #{di} must be (heading, text)")

    return errors


def build_quiz_card(site):
    quiz_items = []
    for q, opts, correct in site.get("quiz", []):
        btns = []
        for i, o in enumerate(opts):
            attr = " data-correct" if i == correct else ""
            btns.append(f'          <button class="quiz-opt" type="button" data-opt-idx="{i}"{attr}>{esc(o)}</button>')
        quiz_items.append(
            '        <div class="quiz-item">\n'
            f'          <p class="quiz-q">{esc(q)}</p>\n'
            '          <div class="quiz-opts">\n'
            f'{"\n".join(btns)}\n'
            '          </div>\n'
            '        </div>'
        )
    quiz_title = esc(site.get("quiz_title", "🎮 Quiz time!"))
    return (
        '  <section class="card" id="sec-lab">\n'
        f'    <h2>{quiz_title}</h2>\n'
        '    <div data-quiz>\n'
        f'{"\n".join(quiz_items)}\n'
        '    </div>\n'
        '    <div class="quiz-footer">\n'
        '      <div class="quiz-score" data-score aria-live="polite"></div>\n'
        '      <button class="mini-btn quiz-retry" type="button" data-retry hidden>🔄 Try Again</button>\n'
        '    </div>\n'
        '  </section>'
    )


def build_deep_dive_card(site):
    items = site.get("deep_dive")
    if not items:
        return ""
    blocks = "\n".join(
        f'    <details class="reveal deep-reveal"><summary>🧠 {esc(title)}</summary><p>{esc(body)}</p></details>'
        for title, body in items
    )
    return (
        '  <section class="card card-deep" id="sec-deep">\n'
        '    <h2>🚀 Genius Deep Dive</h2>\n'
        f'{blocks}\n'
        '  </section>\n'
    )


def build_related_card(site, all_sites):
    my_tags = set(str(site.get("tags", "")).lower().split())
    my_cat = site.get("category")
    scored = []
    for other in all_sites:
        if other["slug"] == site["slug"]:
            continue
        o_tags = set(str(other.get("tags", "")).lower().split())
        score = len(my_tags & o_tags) * 3 + (2 if other.get("category") == my_cat else 0)
        scored.append((score, other["title"], other))
    scored.sort(key=lambda x: (-x[0], x[1]))
    picks = [x[2] for x in scored[:3]]
    if not picks:
        return ""
    links = "\n".join(
        f'      <a class="nav-pill related-link" href="../{esc(p["slug"])}/index.html" '
        f'data-rel-slug="{esc(p["slug"])}" data-rel-emoji="{p["emoji"]}">{p["emoji"]} {esc(p["title"])}</a>'
        for p in picks
    )
    return (
        '\n  <section class="card card-related" id="sec-related">\n'
        '    <h2>✨ If you liked this, try next…</h2>\n'
        '    <div class="game-controls">\n'
        f'{links}\n'
        '    </div>\n'
        '  </section>'
    )


def build_site(site, prev_site, next_site, cat_map, sites_fr=None, all_sites=None):
    facts = "\n".join(f'      <div class="fact">{esc(f)}</div>' for f in site["facts"])
    reveals = "\n".join(
        f'    <details class="reveal"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>'
        for q, a in site["reveals"]
    )
    deep_dive = build_deep_dive_card(site)
    if site.get("custom_game"):
        game = site["custom_game"]
        raw_html = game["html"].strip()
        if raw_html.startswith("<section ") and 'id="' not in raw_html.split(">", 1)[0]:
            raw_html = raw_html.replace("<section ", '<section id="sec-lab" ', 1)
        activity = "  " + raw_html
        js = game.get("js", "").strip()
        custom_script = f"\n<script>\n{js}\n</script>" if js else ""
    else:
        activity = build_quiz_card(site)
        custom_script = ""

    jump_items = []
    if site.get("custom_game"):
        jump_items.append('    <a class="jump-pill jump-pill-primary" href="#sec-lab">🎮 Jump to Interactive Lab ↓</a>')
    jump_items.append('    <a class="jump-pill" href="#sec-facts">⚡ Facts</a>')
    jump_items.append('    <a class="jump-pill" href="#sec-reveals">🤔 Reveals</a>')
    if deep_dive:
        jump_items.append('    <a class="jump-pill" href="#sec-deep">🚀 Deep Dive</a>')
    if not site.get("custom_game"):
        jump_items.append('    <a class="jump-pill jump-pill-primary" href="#sec-lab">🎯 Jump to Quiz ↓</a>')
    jump_links = "\n".join(jump_items)

    cat = cat_map[site["category"]]
    site_fr = (sites_fr or {}).get(site["slug"], {})
    site_fr_json = json.dumps(site_fr, ensure_ascii=False).replace("</", "<\\/")
    out = SITE_TEMPLATE.format(
        gtm_head=build_gtm_head(),
        slug=esc(site["slug"]),
        title=esc(site["title"]),
        emoji=site["emoji"],
        cat_id=esc(site["category"]),
        cat_emoji=cat["emoji"],
        cat_label=esc(cat["label"]),
        intro_emoji=site.get("intro_emoji", "✨"),
        intro_title=esc(site.get("intro_title", "Fun facts")),
        jump_links=jump_links,
        facts=facts,
        reveals=reveals,
        deep_dive=deep_dive,
        activity=activity,
        related_card=build_related_card(site, all_sites or []),
        site_fr_json=site_fr_json,
        custom_script=custom_script,
        prev_slug=esc(prev_site["slug"]),
        prev_emoji=prev_site["emoji"],
        prev_title=esc(prev_site["title"]),
        next_slug=esc(next_site["slug"]),
        next_emoji=next_site["emoji"],
        next_title=esc(next_site["title"]),
    )
    path = os.path.join(ROOT, "sites", site["slug"], "index.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(out)


def build_whats_new_card(entries):
    if not entries:
        return ""
    latest_id = esc(entries[0]["id"])
    rows = []
    for idx, item in enumerate(entries):
        extra_cls = " wn-extra" if idx >= 3 else ""
        hidden_attr = " hidden" if idx >= 3 else ""
        link = item.get("link", "")
        label = esc(item.get("link_label") or "Check it out →")
        action = ""
        if link.startswith("#tool-"):
            tool_id = esc(link[1:])
            action = f'<button type="button" class="mini-btn wn-link" data-open-tool="{tool_id}">{label}</button>'
        elif link:
            action = f'<a class="mini-btn wn-link" href="{esc(link)}">{label}</a>'
        rows.append(
            f'      <div class="wn-item{extra_cls}" data-wn-id="{esc(item["id"])}"{hidden_attr}>'
            f'<div class="wn-body">'
            f'<strong>{item["emoji"]} <span class="wn-title-text">{esc(item["title"])}</span></strong> '
            f'<span class="wn-date">{esc(item["date"])}</span>'
            f'<div class="wn-summary">{esc(item["summary"])}</div>'
            f'</div>{action}</div>'
        )
    toggle = (
        f'<button type="button" class="mini-btn" id="wn-toggle">📜 All Updates ({len(entries)})</button>'
        if len(entries) > 3 else ""
    )
    return (
        f'  <section class="whats-new-card" id="whats-new-card" data-latest-id="{latest_id}" aria-label="What\'s New in HodderNet">\n'
        '    <div class="wn-head">\n'
        '      <h3>🆕 What\'s New in HodderNet <span class="wn-new-pill" id="wn-new-pill" hidden>NEW!</span></h3>\n'
        f'      {toggle}\n'
        '    </div>\n'
        '    <div class="wn-list">\n'
        f'{"\n".join(rows)}\n'
        '    </div>\n'
        '  </section>'
    )


def build_portal(categories, sites, whats_new):
    by_cat = {c["id"]: [] for c in categories}
    for s in sites:
        by_cat[s["category"]].append(s)

    short_labels = {
        "builders": "Build & Code",
        "science": "Science",
        "history": "History",
        "math": "Math",
        "animals": "Nature",
        "fun": "Fun",
        "people": "Feelings",
    }
    filter_buttons = "\n".join(
        f'  <button class="filterbtn" type="button" data-cat="{esc(c["id"])}" aria-pressed="false">'
        f'{c["emoji"]} {esc(short_labels.get(c["id"], c["label"]))}</button>'
        for c in categories
    )

    sections = []
    for c in categories:
        cat_sites = by_cat[c["id"]]
        if not cat_sites:
            continue
        tiles = "\n".join(
            f'  <a class="tile" href="sites/{esc(s["slug"])}/index.html" '
            f'data-slug="{esc(s["slug"])}" data-cat="{esc(s["category"])}" '
            f'data-lab="{"1" if s.get("custom_game") else "0"}" '
            f'data-tags="{esc(s["tags"].lower())}">'
            f'<span class="tile-fav" aria-hidden="true"></span>'
            f'<span class="tile-badge" aria-hidden="true"></span>'
            f'<span class="emoji">{s["emoji"]}</span>'
            f'<span class="name">{esc(s["title"])}</span></a>'
            for s in cat_sites
        )
        sections.append(
            f'<h2 class="section-label" data-catlabel="{esc(c["id"])}">{c["emoji"]} {esc(c["label"])}</h2>\n'
            f'<div class="tilegrid">\n{tiles}\n</div>'
        )

    out = PORTAL_TEMPLATE.format(
        gtm_head=build_gtm_head(),
        site_count=len(sites),
        whats_new=build_whats_new_card(whats_new),
        filter_buttons=filter_buttons,
        sections="\n\n".join(sections),
    )
    with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as fh:
        fh.write(out)


def build_sites_index(sites):
    payload = [
        {"slug": s["slug"], "title": s["title"], "emoji": s["emoji"], "cat": s["category"]}
        for s in sites
    ]
    js = (
        "/* Auto-generated by build.py — do not edit by hand */\n"
        "window.HODDERNET_SITES = " + json.dumps(payload, ensure_ascii=False) + ";\n"
    )
    with open(os.path.join(ROOT, "assets", "sites-index.js"), "w", encoding="utf-8") as fh:
        fh.write(js)


def build_facts_data(facts):
    payload = [[cat, text] for cat, text in facts]
    js = (
        "/* Auto-generated by build.py from facts_data.py — do not edit by hand */\n"
        "window.HODDERNET_FACTS = " + json.dumps(payload, ensure_ascii=False) + ";\n"
    )
    with open(os.path.join(ROOT, "assets", "facts-data.js"), "w", encoding="utf-8") as fh:
        fh.write(js)


def build_elements_data(elements):
    payload = [list(el) for el in elements]
    js = (
        "/* Auto-generated by build.py from elements_data.py — do not edit by hand */\n"
        "window.HODDERNET_ELEMENTS = " + json.dumps(payload, ensure_ascii=False) + ";\n"
    )
    with open(os.path.join(ROOT, "assets", "elements-data.js"), "w", encoding="utf-8") as fh:
        fh.write(js)


def build_quiz_bank(sites, sites_fr=None):
    bank = []
    bank_fr = []
    sites_fr = sites_fr or {}
    for s in sites:
        fr_s = sites_fr.get(s["slug"], {})
        fr_title = fr_s.get("title") or s["title"]
        fr_quizzes = fr_s.get("quiz", [])
        for qi, (q, opts, correct) in enumerate(s.get("quiz", [])):
            bank.append({
                "site": f"{s['emoji']} {s['title']}",
                "q": q,
                "opts": list(opts),
                "ans": int(correct),
            })
            if qi < len(fr_quizzes):
                fq, fopts, fcor = fr_quizzes[qi]
                bank_fr.append({
                    "site": f"{s['emoji']} {fr_title}",
                    "q": fq,
                    "opts": list(fopts),
                    "ans": int(fcor),
                })
    js = (
        "/* Auto-generated by build.py — all site quiz questions for Trivia Boss Battle (EN & fr-CA) */\n"
        "window.HODDERNET_QUIZZES = " + json.dumps(bank, ensure_ascii=False) + ";\n"
        "window.HODDERNET_QUIZZES_FR = " + json.dumps(bank_fr, ensure_ascii=False) + ";\n"
    )
    with open(os.path.join(ROOT, "assets", "quiz-bank.js"), "w", encoding="utf-8") as fh:
        fh.write(js)
    return len(bank)


def build_service_worker(sites):
    """Auto-generate sw.js precaching all core assets, all assets/*.js, and all 90 mini-site HTML pages."""
    assets_dir = os.path.join(ROOT, "assets")
    js_files = sorted(f for f in os.listdir(assets_dir) if f.endswith(".js"))
    core = [
        "./",
        "./index.html",
        "./manifest.json",
        "./assets/icon.svg",
        "./assets/kidnet.css",
    ]
    core.extend(f"./assets/{f}" for f in js_files)
    core.extend(f"./sites/{s['slug']}/index.html" for s in sites)

    h = hashlib.sha256()
    for rel in core:
        if rel == "./":
            continue
        p = os.path.join(ROOT, rel[2:])
        if os.path.isfile(p):
            h.update(rel.encode("utf-8"))
            h.update(open(p, "rb").read())
    cache_name = "hoddernet-offline-" + h.hexdigest()[:10]

    assets_json = json.dumps(core, indent=2, ensure_ascii=False)
    sw_src = f'''/* HodderNet Offline Service Worker — Auto-generated by build.py (100% full-site offline precache) */
var CACHE_NAME = "{cache_name}";
var CORE_ASSETS = {assets_json};

self.addEventListener("install", function (event) {{
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {{
      return cache.addAll(CORE_ASSETS);
    }})
  );
  self.skipWaiting();
}});

self.addEventListener("activate", function (event) {{
  event.waitUntil(
    caches.keys().then(function (keys) {{
      return Promise.all(
        keys.filter(function (k) {{ return k !== CACHE_NAME; }}).map(function (k) {{ return caches.delete(k); }})
      );
    }})
  );
  self.clients.claim();
}});

/* Network-First: always serve fresh updates when online, seamlessly falling back to the full offline cache. */
self.addEventListener("fetch", function (event) {{
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request, {{ cache: "no-cache" }}).then(function (resp) {{
      if (resp && resp.status === 200 && resp.type === "basic") {{
        var clone = resp.clone();
        caches.open(CACHE_NAME).then(function (cache) {{ cache.put(event.request, clone); }});
      }}
      return resp;
    }}).catch(function () {{
      return caches.match(event.request).then(function (cached) {{
        return cached || caches.match("./index.html");
      }});
    }})
  );
}});
'''
    with open(os.path.join(ROOT, "sw.js"), "w", encoding="utf-8") as fh:
        fh.write(sw_src)
    return cache_name, len(core)


def build_i18n_fr(sites, i18n_mod):
    site_titles = {
        slug: data.get("title", "")
        for slug, data in i18n_mod.SITES_FR.items()
        if data.get("title")
    }
    payload = {
        "ui": i18n_mod.UI_FR,
        "catsShort": i18n_mod.CATS_SHORT_FR,
        "catsFull": i18n_mod.CATS_FULL_FR,
        "siteTitles": site_titles,
        "whatsNew": i18n_mod.WHATS_NEW_FR,
        "elements": i18n_mod.ELEMENTS_FR,
        "labUI": i18n_mod.LAB_UI_FR,
    }
    js = (
        "/* Auto-generated by build.py from i18n_fr/ — do not edit by hand */\n"
        "window.HODDERNET_FR = " + json.dumps(payload, ensure_ascii=False) + ";\n"
    )
    with open(os.path.join(ROOT, "assets", "i18n-fr.js"), "w", encoding="utf-8") as fh:
        fh.write(js)


def main():
    parser = argparse.ArgumentParser(description="Build HodderNet static sites.")
    parser.add_argument("--check", action="store_true", help="Validate content_data.py without writing files")
    args = parser.parse_args()

    import content_data
    import elements_data
    import facts_data
    import i18n_fr
    import whats_new_data

    errors = validate_data(content_data.CATEGORIES, content_data.SITES)
    seen_wn = set()
    for wi, item in enumerate(whats_new_data.WHATS_NEW):
        for field in ("id", "date", "emoji", "title", "summary"):
            if not item.get(field):
                errors.append(f"whats_new_data.WHATS_NEW[{wi}]: missing '{field}'")
        wid = item.get("id", "")
        if wid in seen_wn:
            errors.append(f"whats_new_data.WHATS_NEW[{wi}]: duplicate id '{wid}'")
        seen_wn.add(wid)
    seen_facts = set()
    for fi, item in enumerate(facts_data.FACTS):
        if len(item) != 2 or not item[0] or not item[1]:
            errors.append(f"facts_data.FACTS[{fi}]: must be (category, text)")
            continue
        key = item[1].strip().lower()
        if key in seen_facts:
            errors.append(f"facts_data.FACTS[{fi}]: duplicate fact: {item[1][:60]}")
        seen_facts.add(key)
    if errors:
        print("Validation failed:", file=sys.stderr)
        for err in errors:
            print("  -", err, file=sys.stderr)
        return 1

    if args.check:
        print(
            f"OK: {len(content_data.SITES)} sites across {len(content_data.CATEGORIES)} categories "
            f"and {len(facts_data.FACTS)} facts validated."
        )
        return 0

    cat_map = {c["id"]: c for c in content_data.CATEGORIES}
    ordered = []
    for c in content_data.CATEGORIES:
        ordered.extend(s for s in content_data.SITES if s["category"] == c["id"])

    build_portal(content_data.CATEGORIES, ordered, whats_new_data.WHATS_NEW)
    build_sites_index(ordered)
    build_facts_data(facts_data.FACTS)
    build_elements_data(elements_data.ELEMENTS)
    build_i18n_fr(ordered, i18n_fr)
    quiz_count = build_quiz_bank(ordered, i18n_fr.SITES_FR)
    for i, site in enumerate(ordered):
        prev_site = ordered[(i - 1) % len(ordered)]
        next_site = ordered[(i + 1) % len(ordered)]
        build_site(site, prev_site, next_site, cat_map, i18n_fr.SITES_FR, ordered)

    sw_ver, sw_cnt = build_service_worker(ordered)

    print(
        f"Built index.html, assets/sites-index.js, assets/facts-data.js "
        f"({len(facts_data.FACTS)} facts), assets/quiz-bank.js ({quiz_count} questions), "
        f"assets/i18n-fr.js ({len(i18n_fr.SITES_FR)} fr-CA sites), "
        f"sw.js ({sw_ver}, {sw_cnt} cached files), and {len(ordered)} sites."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
