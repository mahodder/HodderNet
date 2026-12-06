# HodderNet "What's New" feed — Single Source of Truth (newest first!)
# Whenever you add a new site, tool, game, or major feature, prepend an entry here and run `python3 build.py`.
#
# Entry schema:
#   dict(
#       id="unique-slug",          # unique string ID (used to show/clear the NEW badge)
#       date="YYYY-MM-DD",         # release date
#       emoji="✨",                # representative emoji
#       title="Short headline",    # concise kid-friendly title
#       summary="1-sentence description of what's new!",
#       link="sites/slug/index.html" or "#tool-id",  # optional quick-jump link
#       link_label="Try it! →",    # optional button label
#   )

WHATS_NEW = [
    dict(
        id="magic-save-merge-multiprofile",
        date="2026-12-06",
        emoji="🔑",
        title="Magic Transfer Links, Smart Merge & Multi-Kid Local Profiles!",
        summary="Move progress between laptop & iPad in 1 tap with zero accounts or databases, Smart Merge stars without losing anything, and switch between up to 4 local family profiles!",
        link="",
        link_label="",
    ),
    dict(
        id="laser-optics-fr-trivia-mastery",
        date="2026-12-06",
        emoji="🔦",
        title="Laser & Mirror Optics Lab, French Trivia Boss & Category Mastery Bars!",
        summary="Bounce lasers through mirrors & crystal splitters across 8 levels, play all 226 Trivia Boss questions & 10 Scavenger Hunt clues in Canadian French, track Category Mastery in Profile, and enjoy cleaner mini-site headers!",
        link="sites/laser-optics/index.html",
        link_label="Play Laser Optics Lab →",
    ),
    dict(
        id="bridge-builder-v2",
        date="2026-12-06",
        emoji="🌉",
        title="Bridge Builder Physics Lab v2.0 (Real Stress, Cables & 5 Levels!)",
        summary="Upgraded the truck physics so flat roads snap! Build with Road, Wood, Steel & Tension Cables across 5 levels including Center Pier, Suspension Towers & Mega Convoy Boss!",
        link="sites/bridge-builder/index.html",
        link_label="Build a Bridge →",
    ),
    dict(
        id="bilingual-canadian-french",
        date="2026-12-06",
        emoji="🇨🇦",
        title="Full Canadian French (Français canadien) Mode!",
        summary="Tap 🌐 EN / FR anytime to explore all 78 mini-sites, all 118 periodic table elements, quizzes, quests, and Read-Aloud in Canadian French (fr-CA)!",
        link="",
        link_label="",
    ),
    dict(
        id="lego-technic-gear-lab-v2",
        date="2026-12-06",
        emoji="⚙️",
        title="LEGO Technic Gear Lab v2.0 (Compound Gearboxes & Live Test Bench!)",
        summary="Build Single, 3-Gear Idler, and 2-Stage Compound gearboxes (up to 25:1 torque!), test them on a live Hill Climber, Drag Strip & Crane Winch, see real LEGO stud spacing, and beat 8 missions!",
        link="sites/lego-engineering/index.html",
        link_label="Open LEGO Gear Lab →",
    ),
    dict(
        id="chiptune-bridge-trophies-v2",
        date="2026-12-06",
        emoji="🎹",
        title="8-Bit Chiptune Sequencer, Bridge Builder Lab, 12 Trophies & Jump-to-Lab!",
        summary="Compose retro game beats, build & stress-test real truss bridges, unlock 4 bonus avatars across 12 trophies, resume your last site in 1 click, and jump straight to any Interactive Lab!",
        link="sites/chiptune-synth/index.html",
        link_label="Play Chiptune Sequencer →",
    ),
    dict(
        id="calm-portal-ux-cleanup",
        date="2026-12-06",
        emoji="✨",
        title="Cleaner, Calmer Top Bar & Faster Jump to Mini-Sites!",
        summary="Tidied up the top of HodderNet with a 3-button bar (Display, Profile, Calm Corner), 1-line Rank & Quests strip, single-row category filters, and a sleek quick-launch tool dock!",
        link="",
        link_label="",
    ),
    dict(
        id="calm-corner-gol-toolbar",
        date="2026-12-06",
        emoji="🦠",
        title="Conway's Game of Life, One-Click Calm Corner & Tidy Tool Bar!",
        summary="Watch 4 math rules launch infinite Gliders in Conway's Game of Life, open Calm Corner in 1 click, filter by Interactive Labs, and enjoy a cleaner collapsible tool bar!",
        link="sites/game-of-life/index.html",
        link_label="Play Game of Life →",
    ),
    dict(
        id="people-feelings-audhd-expansion",
        date="2026-12-06",
        emoji="🧠",
        title="Big People & Feelings Upgrade (4 New Interactive Labs!)",
        summary="Added Amazing Brains & Neurodiversity (Brain Owner's Manual), Sensory & Box-Breathing Calm Lab, Friendship Decoder, Brain Mission Control (Side-Quest Breaker), and Feelings Thermometer!",
        link="sites/amazing-brains/index.html",
        link_label="Explore Amazing Brains →",
    ),
    dict(
        id="whats-new-feed",
        date="2026-12-06",
        emoji="🆕",
        title="New 'What's New' Board!",
        summary="Check right here anytime to spot brand-new mini-sites, puzzles, and upgrades the moment they drop!",
        link="",
        link_label="",
    ),
    dict(
        id="all-71-sites-content-bump",
        date="2026-12-05",
        emoji="📚",
        title="Mega Content Bump Across All 71 Sites!",
        summary="Every single mini-site now has 10–12 facts, 5–7 reveals, and 2–4 Genius Deep Dives — plus 231 Trivia Boss questions!",
        link="#tool-trivia",
        link_label="Play Trivia Boss →",
    ),
    dict(
        id="robot-maze-v2",
        date="2026-12-05",
        emoji="🤖",
        title="Robot Maze Coder v2.0 (12 Levels + F1 + Maze Maker!)",
        summary="Program reusable F1 functions, 2×–4× loops, IF sensors, Keys, Portals & Ice slides — or build and share your own mazes!",
        link="sites/robot-maze/index.html",
        link_label="Launch Robot Maze →",
    ),
    dict(
        id="v2-profile-arcade-sims",
        date="2026-12-05",
        emoji="🚀",
        title="HodderNet v2.0: Physics Sims, Brain Arcade & Explorer Profile!",
        summary="Added States of Matter Chamber, Rocket Orbit Simulator, Minesweeper, 2048, Tower of Hanoi, World Map, and Printable Certificates!",
        link="sites/rocket-launch-sim/index.html",
        link_label="Launch Rocket Sim →",
    ),
    dict(
        id="periodic-118-scavenger",
        date="2026-12-05",
        emoji="⚛️",
        title="All 118 Elements + Atom Builder + Scavenger Hunt!",
        summary="Explore the true 18-column Periodic Table, build Bohr atoms, crack 10 cross-site Scavenger Hunt clues, and balance chemical equations!",
        link="#tool-periodic",
        link_label="Open Periodic Table →",
    ),
    dict(
        id="codebreaker-23-facts-1216",
        date="2026-12-05",
        emoji="🔐",
        title="23-Mission Codebreaker Academy & 1,216 Wild Facts!",
        summary="Crack Binary ASCII, Vigenère, Morse & Caesar ciphers, and search over 1,200 wild science, history, LEGO & Minecraft facts!",
        link="sites/world-war-codebreakers/index.html",
        link_label="Crack Codes →",
    ),
]
