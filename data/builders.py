# HodderNet mini-sites for category: builders (8 sites)
# Single source of truth for this category — imported by content_data.py

SITES = [{'slug': 'minecraft-science',
  'emoji': '⛏️',
  'title': 'Minecraft & Real Science',
  'category': 'builders',
  'tags': 'minecraft blocks obsidian redstone diamond creeper netherite physics biomes geology',
  'intro_emoji': '⛏️',
  'intro_title': 'The real-world science hidden inside Minecraft!',
  'facts': ["🖤 Real obsidian IS volcanic glass formed when lava cools super fast — it's sharper than "
            'surgical steel, though unlike Minecraft it shatters easily instead of being blast-proof!',
            "🐷 The Creeper was born from a coding accident in 2009: creator Markus 'Notch' Persson "
            "accidentally swapped a pig's height and length numbers, creating a tall green monster!",
            '💎 Real diamonds form 150+ kilometres underground under crushing heat and pressure — pure carbon '
            'atoms locked into one of the hardest crystal structures in nature.',
            '⚡ Redstone circuits work just like real computer logic gates (NOT, AND, OR, XOR) — players have '
            'even built working 8-bit CPUs and calculators inside Minecraft!',
            '🧊 In Minecraft, a single bucket of water spreads out endlessly — in real life, water is one of '
            'the weirdest chemicals on Earth because solid ice is LESS dense than liquid water, so it '
            'floats!',
            '🌋 Netherite is fictional, but its real-world cousin is Tungsten Carbide — an ultra-dense metal '
            'alloy with the highest melting point of any pure metal (3,422°C)!'],
  'reveals': [('Could a real person carry a full Minecraft inventory of gold blocks?',
               'No way! One cubic metre of solid gold weighs 19,300 kg (about 3 elephants). A full inventory '
               'of 64-stacks of gold blocks would weigh over 44 MILLION kilograms — heavier than a cruise '
               'ship!'),
              ('How big is a Minecraft world compared to Earth?',
               'A Minecraft Java world is 60,000 km × 60,000 km — a surface area of 3.6 billion square '
               'kilometres, which is roughly 7 TIMES the entire surface area of planet Earth!'),
              ('Why does real TNT explode?',
               'TNT (trinitrotoluene) is a chemical molecule packed with nitrogen and oxygen atoms. When '
               'triggered, it breaks apart in microseconds into super-hot expanding gases!')],
  'deep_dive': [('Turing Completeness in Redstone',
                 'Because Redstone can build NOT and OR gates (plus memory latches), Minecraft is '
                 "mathematically 'Turing complete' — meaning anything a real computer can calculate, a giant "
                 'Redstone machine can theoretically calculate too!'),
                ('Biome Science',
                 "Minecraft's biomes (taiga, savanna, mesa/badlands, mangrove swamp) mirror real climate "
                 "zones driven by latitude, rainfall, and elevation — real 'mesa' stripes are sedimentary "
                 'rock layers millions of years old.')],
  'quiz': [('How was the Minecraft Creeper originally invented?',
            ["A coding typo swapping a pig's height and length",
             'Inspired by a real lizard',
             'Designed for a Halloween contest'],
            0),
           ('What element are real diamonds made of?',
            ['Pure carbon', 'Compressed iron', 'Frozen quartz'],
            0),
           ("Roughly how many times bigger than Earth's surface is a Minecraft world?",
            ['About 7 times bigger', 'About half as big', 'The exact same size'],
            0),
           ('Which real-world property makes real obsidian different from Minecraft obsidian?',
            ['It is super sharp volcanic glass, but brittle', 'It floats on water', 'It is magnetic'],
            0)],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⛏️ Minecraft vs. Real-World Physics Lab</h2>\n'
                          '    <div class="game-controls" id="mcs-blocks" style="margin-bottom:8px"></div>\n'
                          '    <canvas id="mcs-canvas" width="560" height="220" '
                          'style="width:100%;max-width:560px;display:block;margin:0 auto '
                          '10px;border-radius:14px;border:2px solid var(--border)"></canvas>\n'
                          '    <div class="game-controls" id="mcs-tests" style="margin-bottom:8px"></div>\n'
                          '    <div class="fact" id="mcs-info" style="text-align:center;margin-top:8px" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/minecraft-science-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'lego-engineering',
  'emoji': '🧱',
  'title': 'LEGO & Engineering',
  'category': 'builders',
  'tags': 'lego bricks engineering gears technic plastic math combinations space juno',
  'intro_emoji': '🧱',
  'intro_title': 'Tiny bricks, giant engineering!',
  'facts': ['🤯 Six standard 2×4 LEGO bricks of the same colour can be combined in 915,103,765 different ways '
            '— mathematically proven by a computer scientist in 2004!',
            '🔬 LEGO moulds are machined to a precision of 0.002 millimetres (2 micrometres) — thinner than a '
            'human red blood cell — so bricks from 1958 still snap cleanly onto bricks made today!',
            '🧪 Most LEGO bricks are made from ABS plastic (Acrylonitrile Butadiene Styrene), chosen because '
            "it is glossy, tough, non-toxic, and keeps its 'clutch power' for decades.",
            '🚀 Three custom aluminium LEGO minifigures (Galileo, Juno, and Jupiter) actually flew to Jupiter '
            "aboard NASA's Juno spacecraft in 2011!",
            '🏗️ A single 2×2 LEGO brick can support over 420 kilograms (about 950 pounds) before crushing — '
            'you could stack roughly 375,000 bricks on top of one before the bottom brick gives up!',
            '⚙️ LEGO Technic uses real mechanical engineering principles: gear ratios trade speed for torque '
            "(turning power), and triangles brace bridges so they don't wobble."],
  'reveals': [("Where does the name 'LEGO' come from?",
               "From the Danish words 'leg godt', which mean 'play well'! Founder Ole Kirk Christiansen "
               'started making wooden toys in Billund, Denmark in 1932.'),
              ('Why do LEGO minifigure heads have a tiny hole in the top?',
               'Safety engineering! The tiny holes allow air to pass through if a piece were ever '
               'accidentally swallowed.'),
              ('How do gear ratios work in LEGO Technic?',
               'If a small 8-tooth gear turns a big 24-tooth gear, the big gear spins 3 times slower — but '
               'with 3 times MORE turning force (torque) to climb ramps or lift heavy loads!')],
  'deep_dive': [('The 915 Million Brick Proof',
                 'For decades people guessed 6 2×4 bricks had 102,981,500 combinations (counting only towers '
                 'of height 6). Mathematician Søren Eilers wrote a computer program in 2004 that checked all '
                 'shapes and proved the true number is 915,103,765!'),
                ('Why Triangles Beat Squares in Bridges',
                 'A square made of 4 Technic beams can shear into a diamond when pushed from the side. '
                 'Adding one diagonal beam splits it into two triangles, locking the angles completely rigid '
                 "— that's called a truss!")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚙️ LEGO Technic Gear Ratio, Compound Gearbox &amp; Torque Lab v2.0</h2>\n'
                          '    <p style="margin-bottom:10px">Build <strong>Single</strong>, <strong>3-Gear '
                          'Idler</strong>, or <strong>Compound 2-Stage Gearboxes</strong> with real LEGO '
                          'Technic tooth sizes! Test your gearbox on the live Hill Climber, Drag Strip, or '
                          'Crane Winch and complete the 8 engineering missions!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-gear-mode="single">⚙️ '
                          'Single (2 Gears)</button>\n'
                          '      <button class="game-pill" type="button" data-gear-mode="idler">🔁 Idler (3 '
                          'Gears)</button>\n'
                          '      <button class="game-pill" type="button" data-gear-mode="compound">⛓️ '
                          'Compound (2-Stage)</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <label style="font-weight:bold">Driver A:\n'
                          '        <select id="gear-a" class="mini-select"><option value="8" '
                          'selected>8T</option><option value="12">12T</option><option '
                          'value="16">16T</option><option value="20">20T</option><option '
                          'value="24">24T</option><option value="40">40T</option></select>\n'
                          '      </label>\n'
                          '      <label id="gear-m-wrap" style="font-weight:bold" hidden>Idler M:\n'
                          '        <select id="gear-m" class="mini-select"><option '
                          'value="8">8T</option><option value="12">12T</option><option value="16" '
                          'selected>16T</option><option value="20">20T</option><option '
                          'value="24">24T</option><option value="40">40T</option></select>\n'
                          '      </label>\n'
                          '      <label style="font-weight:bold">Driven B:\n'
                          '        <select id="gear-b" class="mini-select"><option '
                          'value="8">8T</option><option value="12">12T</option><option '
                          'value="16">16T</option><option value="20">20T</option><option value="24" '
                          'selected>24T</option><option value="40">40T</option></select>\n'
                          '      </label>\n'
                          '      <span id="gear-s2-wrap" '
                          'style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap" hidden>\n'
                          '        <label style="font-weight:bold">Stage 2 C:\n'
                          '          <select id="gear-c" class="mini-select"><option value="8" '
                          'selected>8T</option><option value="12">12T</option><option '
                          'value="16">16T</option><option value="20">20T</option><option '
                          'value="24">24T</option><option value="40">40T</option></select>\n'
                          '        </label>\n'
                          '        <label style="font-weight:bold">Output D:\n'
                          '          <select id="gear-d" class="mini-select"><option '
                          'value="8">8T</option><option value="12">12T</option><option '
                          'value="16">16T</option><option value="20">20T</option><option value="24" '
                          'selected>24T</option><option value="40">40T</option></select>\n'
                          '        </label>\n'
                          '      </span>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-gear-bench="hill">🏔️ '
                          'Hill Climber</button>\n'
                          '      <button class="game-pill" type="button" data-gear-bench="drag">🏎️ Drag '
                          'Strip</button>\n'
                          '      <button class="game-pill" type="button" data-gear-bench="crane">🏗️ Crane '
                          'Winch</button>\n'
                          '      <button class="mini-btn" type="button" id="gear-rev">↻ Motor: CW</button>\n'
                          '      <button class="mini-btn" type="button" id="gear-pause">⏸️ Pause</button>\n'
                          '      <label style="font-weight:bold;font-size:0.88rem">⚡ <span '
                          'id="gear-rpm-out">60 RPM</span> <input id="gear-rpm" type="range" min="20" '
                          'max="140" value="60" style="width:85px"></label>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:8px 0"><canvas id="gear-canvas" '
                          'width="580" height="255" style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;background:var(--surface-alt)"></canvas></div>\n'
                          '    <div class="fact" id="gear-readout" '
                          'style="text-align:center;font-weight:bold"></div>\n'
                          '    <div class="periodic-detail" id="gear-studs" '
                          'style="text-align:center;margin-top:6px"></div>\n'
                          '    <div class="fact" id="gear-mission" '
                          'style="text-align:center;margin-top:8px"></div>\n'
                          '    <div class="game-controls" style="margin-top:8px">\n'
                          '      <button class="surprise-btn" type="button" id="gear-test">🔧 Test Mission '
                          'Build!</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="gear-score" aria-live="polite" '
                          'style="text-align:center">Missions completed: 0 / 8</div>\n'
                          '    <script src="../../assets/lego-gears.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'redstone-logic',
  'emoji': '⚡',
  'title': 'Logic Gates & Computers',
  'category': 'builders',
  'tags': 'logic gates binary redstone computers coding boolean circuits transistors cpu math',
  'intro_emoji': '⚡',
  'intro_title': 'How 1s, 0s, and Redstone gates think!',
  'facts': ['0️⃣ Computers only speak binary — just two digits: 0 (OFF) and 1 (ON). Every video game, '
            'Minecraft world, song, and photo is secretly billions of 0s and 1s!',
            "🔌 A 'logic gate' is a tiny decision-maker: an AND gate only turns ON if BOTH inputs are ON; an "
            'OR gate turns ON if AT LEAST ONE input is ON!',
            '🔄 A NOT gate (inverter) flips the signal: ON becomes OFF, and OFF becomes ON — just like a '
            'Redstone torch stuck to the side of a block!',
            "🎯 An XOR ('exclusive OR') gate turns ON only when its two inputs are DIFFERENT — it's the "
            'secret ingredient computers use to add numbers together!',
            '🔬 A modern computer processor packs over 10 BILLION microscopic switches called transistors '
            'onto a silicon chip smaller than your fingernail!',
            '🧮 In binary, you count by powers of 2 (1, 2, 4, 8, 16...) instead of 10s. So the binary number '
            '1001 equals 8 + 1 = 9!'],
  'reveals': [('Why did computers choose binary instead of 0–9?',
               'Because electricity is super reliable when it only has to tell the difference between ON '
               '(high voltage) and OFF (low voltage) — no confusion from electrical noise!'),
              ("What is a 'byte'?",
               '8 binary digits (bits) grouped together! One byte can hold 256 different values (0 to 255) — '
               'enough to represent every letter, number, and symbol on your keyboard.'),
              ('How does a computer add 1 + 1 in binary?',
               "With a 'Half Adder' circuit made of just ONE XOR gate and ONE AND gate! 1 + 1 in binary "
               'equals 10 (which means 2 in regular decimal).')],
  'deep_dive': [('NAND: The Universal Gate',
                 'Mind-blowing computer science fact: you can build EVERY other logic gate (NOT, AND, OR, '
                 "XOR) — and therefore an entire computer — using NOTHING except NAND ('NOT-AND') gates!"),
                ('Binary on One Hand',
                 'Using binary, you can count up to 31 on just ONE hand (each finger is 1, 2, 4, 8, 16) — '
                 'and up to 1,023 on two hands!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚡ Logic Gates &amp; CPU Circuit Lab v2.0</h2>\n'
                          '    <div class="game-controls" style="margin-bottom:10px">\n'
                          '      <button class="game-pill active" id="lg-tab-circuit" type="button">⚡ '
                          'Circuit Puzzles (6 Levels)</button>\n'
                          '      <button class="game-pill" id="lg-tab-binary" type="button">🧮 Binary &amp; '
                          'Truth Table</button>\n'
                          '    </div>\n'
                          '    <div id="lg-pane-circuit">\n'
                          '      <div class="game-controls" id="lg-levels" style="margin-bottom:6px"></div>\n'
                          '      <p id="lg-desc" style="text-align:center;margin:4px 0 8px"></p>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="lg-canvas" width="660" height="260" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;cursor:pointer"></canvas>\n'
                          '      </div>\n'
                          '      <p id="lg-tip" '
                          'style="text-align:center;font-size:0.86rem;opacity:0.85;margin:4px 0 8px"></p>\n'
                          '      <div '
                          'style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">\n'
                          '        <strong id="lg-g1-lbl">Gate 1:</strong>\n'
                          '        <div class="game-controls" id="lg-g1-row" style="margin:0"></div>\n'
                          '      </div>\n'
                          '      <div id="lg-g2-wrap" '
                          'style="display:none;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">\n'
                          '        <strong id="lg-g2-lbl">Gate 2:</strong>\n'
                          '        <div class="game-controls" id="lg-g2-row" style="margin:0"></div>\n'
                          '      </div>\n'
                          '      <div class="game-controls" style="margin-top:6px">\n'
                          '        <button class="game-pill active" id="lg-btn-test" type="button">✅ Test '
                          'All Inputs</button>\n'
                          '        <button class="game-pill" id="lg-btn-next" type="button">Next Level '
                          '➡️</button>\n'
                          '      </div>\n'
                          '      <div class="quiz-score" id="lg-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '    <div id="lg-pane-binary" style="display:none">\n'
                          '      <h3 id="lg-bin-title" style="color:#1971c2;margin:8px '
                          '0;text-align:center"></h3>\n'
                          '      <p id="lg-bin-target" class="game-prompt" '
                          'style="font-size:1.45rem;margin:8px 0;text-align:center"></p>\n'
                          '      <div class="bin-bits" id="lg-bin-bits"></div>\n'
                          '      <div class="quiz-score" id="lg-bin-score" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    </div>\n'
                          '    <script src="../../assets/logic-gates-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'minecraft-crafting',
  'emoji': '⚒️',
  'title': 'Crafting & Materials Lab',
  'category': 'builders',
  'tags': 'minecraft crafting grid recipes iron smelting glass compass metallurgy engineering',
  'intro_emoji': '⚒️',
  'intro_title': 'Real-world material science behind crafting!',
  'facts': ['🔥 Real iron smelting works a bit like a Minecraft furnace: you heat iron ore (iron oxide) with '
            'carbon-rich charcoal or coke so the carbon steals the oxygen away, leaving pure liquid iron!',
            '🏜️ Real glass really IS made by melting silica sand — at around 1,700°C! Adding tiny amounts of '
            'metal oxides colours it (cobalt makes blue, gold makes ruby red!).',
            '⚔️ Mixing pure iron with a tiny pinch of carbon (about 0.2%–2%) transforms it into STEEL — way '
            'harder and less brittle than raw iron!',
            "🧭 Real compasses work because Earth's spinning liquid-iron outer core generates a giant "
            'magnetic field that aligns magnetized steel needles north-south!',
            '🧱 Charcoal and diamonds are both carbon — burning wood with almost zero oxygen drives off water '
            'and gases, leaving lightweight black charcoal that burns hotter than wood!',
            '⚙️ Real gears, pistons, and levers convert motion from one direction to another — engineers '
            "call them 'simple machines' and every complex factory is built from them!"],
  'reveals': [("Why can't you craft a diamond pickaxe in real life?",
               'Real diamonds are the hardest natural mineral for scratching, BUT they are brittle along '
               'crystal planes — whack a rock hard with a solid diamond hammer and it would shatter!'),
              ('How hot is a real blast furnace?',
               'Over 1,500°C — hot enough to melt iron into glowing orange liquid!'),
              ('What is an alloy?',
               'A recipe of two or more metals (or a metal + carbon) melted together to invent a brand-new '
               'material stronger than any ingredient alone — like bronze (copper + tin) or steel (iron + '
               'carbon)!')],
  'deep_dive': [('The Bronze Age → Iron Age Leap',
                 'Early humans made bronze by melting copper (melts at 1,085°C) with tin. Iron melts much '
                 'hotter (1,538°C), so humans had to invent better bellows and hotter furnaces before the '
                 'Iron Age could begin around 1200 BCE!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>⚒️ 3×3 Crafting Table Puzzle Lab</h2>\n'
                          '    <p style="margin-bottom:10px">Pick an ingredient below, click squares on the '
                          '3×3 grid, and hit <strong>⚒️ Craft!</strong> Discover 5 recipes to earn a ⭐ '
                          'star!</p>\n'
                          '    <div class="game-controls" id="craft-inv">\n'
                          '      <button class="game-pill active" type="button" data-item="W">🪵 '
                          'Wood</button>\n'
                          '      <button class="game-pill" type="button" data-item="S">🦯 Stick</button>\n'
                          '      <button class="game-pill" type="button" data-item="C">🪨 Stone</button>\n'
                          '      <button class="game-pill" type="button" data-item="I">⚙️ Iron</button>\n'
                          '      <button class="game-pill" type="button" data-item="D">💎 Diamond</button>\n'
                          '      <button class="game-pill" type="button" data-item="R">⚡ Redstone</button>\n'
                          '      <button class="game-pill" type="button" data-item="K">🔥 Coal</button>\n'
                          '      <button class="game-pill" type="button" data-item="">🧽 Erase</button>\n'
                          '    </div>\n'
                          '    <div class="craft-grid" id="craft-grid"></div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="craft-go">⚒️ '
                          'Craft!</button>\n'
                          '      <button class="mini-btn" type="button" id="craft-clear">🗑️ Clear '
                          'Grid</button>\n'
                          '      <button class="mini-btn" type="button" id="craft-hint">📖 Recipe '
                          'Hint</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="craft-status" aria-live="polite">Discovered: 0 / '
                          '8 recipes</div>\n'
                          '    <div class="chem-log" id="craft-log"></div>\n'
                          '  </section>',
                  'js': '(function(){\n'
                        '  var icons={W:"🪵",S:"🦯",C:"🪨",I:"⚙️",D:"💎",R:"⚡",K:"🔥","":""};\n'
                        '  var recipes=[\n'
                        '    {id:"torch",name:"🔥 Torch",grid:".K..S....",alt:"....K..S.",hint:"Put 🔥 Coal '
                        'right above a 🦯 Stick in the middle column!"},\n'
                        '    {id:"sword",name:"💎 Diamond Sword",grid:".D..D..S.",hint:"Middle column '
                        'top-to-bottom: 💎 Diamond, 💎 Diamond, 🦯 Stick!"},\n'
                        '    {id:"pickaxe",name:"⛏️ Iron Pickaxe",grid:"III.S..S.",hint:"Top row all ⚙️ Iron '
                        '(3 across), then two 🦯 Sticks down the middle!"},\n'
                        '    {id:"dpick",name:"⛏️ Diamond Pickaxe",grid:"DDD.S..S.",hint:"Top row all 💎 '
                        'Diamond (3 across), then two 🦯 Sticks down the middle!"},\n'
                        '    {id:"chest",name:"📦 Wooden Chest",grid:"WWWW.WWWW",hint:"Ring of 8 🪵 Wood all '
                        'around the edges with the centre empty!"},\n'
                        '    {id:"furnace",name:"🔥 Stone Furnace",grid:"CCCC.CCCC",hint:"Ring of 8 🪨 Stone '
                        'all around the edges with the centre empty!"},\n'
                        '    {id:"compass",name:"🧭 Compass",grid:".I.IRI.I.",hint:"4 ⚙️ Iron in a plus/cross '
                        'shape (top, bottom, left, right) with ⚡ Redstone in the exact centre!"},\n'
                        '    {id:"dblock",name:"💠 Block of Diamond",grid:"DDDDDDDDD",hint:"Fill all 9 '
                        'squares with 💎 Diamond!"}\n'
                        '  ];\n'
                        '  var cells=["","","","","","","","",""];\n'
                        '  var selected="W",found={},hintIdx=0;\n'
                        '  var '
                        'gridEl=document.getElementById("craft-grid"),statusEl=document.getElementById("craft-status"),logEl=document.getElementById("craft-log");\n'
                        '\n'
                        '  function renderGrid(){\n'
                        '    gridEl.innerHTML="";\n'
                        '    cells.forEach(function(val,i){\n'
                        '      var b=document.createElement("button");\n'
                        '      b.type="button";\n'
                        '      b.className="craft-slot"+(val?" filled":"");\n'
                        '      b.textContent=icons[val]||"";\n'
                        '      b.setAttribute("aria-label","Grid slot "+(i+1));\n'
                        '      b.addEventListener("click",function(){\n'
                        '        cells[i]=selected;\n'
                        '        renderGrid();\n'
                        '      });\n'
                        '      gridEl.appendChild(b);\n'
                        '    });\n'
                        '  }\n'
                        '  function renderLog(){\n'
                        '    logEl.innerHTML=Object.keys(found).map(function(k){\n'
                        '      return \'<div class="fact">✅ Crafted '
                        "<strong>'+found[k].name+'</strong>!</div>';\n"
                        '    }).join("");\n'
                        '  }\n'
                        '  document.getElementById("craft-inv").addEventListener("click",function(e){\n'
                        '    var btn=e.target.closest("[data-item]");\n'
                        '    if(!btn)return;\n'
                        '    selected=btn.dataset.item;\n'
                        '    document.querySelectorAll("#craft-inv '
                        '.game-pill").forEach(function(x){x.classList.remove("active");});\n'
                        '    btn.classList.add("active");\n'
                        '  });\n'
                        '  document.getElementById("craft-clear").addEventListener("click",function(){\n'
                        '    cells=["","","","","","","","",""];\n'
                        '    renderGrid();\n'
                        '  });\n'
                        '  document.getElementById("craft-hint").addEventListener("click",function(){\n'
                        '    var unfound=recipes.filter(function(r){return !found[r.id];});\n'
                        '    var pool=unfound.length?unfound:recipes;\n'
                        '    var r=pool[hintIdx%pool.length];\n'
                        '    hintIdx++;\n'
                        '    statusEl.textContent="📖 Hint for "+r.name+": "+r.hint;\n'
                        '  });\n'
                        '  document.getElementById("craft-go").addEventListener("click",function(){\n'
                        '    var sig=cells.map(function(x){return x||".";}).join("");\n'
                        '    var hit=null;\n'
                        '    recipes.forEach(function(r){if(r.grid===sig||r.alt===sig)hit=r;});\n'
                        '    if(hit){\n'
                        '      var isNew=!found[hit.id];\n'
                        '      found[hit.id]=hit;\n'
                        '      var count=Object.keys(found).length;\n'
                        '      var extra="";\n'
                        '      '
                        'if(count===5&&isNew&&window.HodderNet){window.HodderNet.markStar("minecraft-crafting");window.HodderNet.celebrate();extra=" '
                        '🌟 Star earned!";}\n'
                        '      else '
                        'if(count===recipes.length&&isNew&&window.HodderNet){window.HodderNet.markStar("minecraft-crafting");window.HodderNet.celebrate();extra=" '
                        '🏆 MASTER CRAFTER!";}\n'
                        '      statusEl.textContent=(isNew?"🎉 NEW RECIPE CRAFTED: ":"✨ Crafted again: '
                        '")+hit.name+" ("+count+" / "+recipes.length+")"+extra;\n'
                        '      renderLog();\n'
                        '      cells=["","","","","","","","",""];\n'
                        '      renderGrid();\n'
                        '    }else{\n'
                        '      statusEl.textContent="🤔 Hmm, nothing crafted from that pattern — click 📖 '
                        'Recipe Hint for a clue!";\n'
                        '    }\n'
                        '  });\n'
                        '  renderGrid();\n'
                        '})();'}},
 {'slug': 'robot-maze',
  'emoji': '🤖',
  'title': 'Robot Maze Coding Lab',
  'category': 'builders',
  'tags': 'coding robot maze algorithms loops programming logic minecraft lava diamond game',
  'intro_emoji': '🤖',
  'intro_title': 'Program a robot with algorithms to grab the diamond!',
  'facts': ["🤖 An 'algorithm' is just a step-by-step recipe of clear instructions that a computer or robot "
            'follows in exact order!',
            "🔁 Programmers use 'loops' to repeat actions without writing the same command 100 times — "
            'computers LOVE repeating tasks at lightning speed!',
            '🐛 When a robot bumps into a wall or turns the wrong way, finding and fixing the mistake is '
            "called 'debugging' — every real software engineer debugs every single day!",
            "🚀 NASA's Perseverance rover on Mars can't be steered with a live joystick because radio signals "
            'take up to 22 minutes — instead, engineers upload whole sequences of coded commands!',
            '🧱 LEGO Mindstorms and Spike robots use the exact same coding blocks (Move, Turn, Repeat, Sense) '
            'to navigate real-world obstacle courses!',
            "🧭 Breaking a big maze into tiny single-step moves is called 'decomposition' — one of the "
            'superpowers of computational thinking!'],
  'reveals': [('Why do computers need super exact instructions?',
               "Because computers take everything 100% literally — if you forget one 'Turn Right' command, "
               'the robot happily marches straight into a wall!'),
              ('What is pathfinding?',
               "Algorithms like A* ('A-star') that video games (including Minecraft mobs!) use to calculate "
               'the shortest safe route around obstacles!'),
              ('How do real warehouse robots navigate?',
               'They read tiny QR-code stickers on the floor and follow coded grid coordinates — just like '
               'the grid maze below!')],
  'deep_dive': [('The Left-Hand Maze Rule',
                 'In any simple maze whose walls are all connected to the outer boundary, keeping your left '
                 'hand continuously touching the wall is a guaranteed algorithm that will ALWAYS lead you to '
                 'the exit!')],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🤖 Robot Maze Coder v2.0 (12 Levels · F1 · Loops · IF · Maze Maker!)</h2>\n'
                          '    <p style="margin-bottom:10px">Write step-by-step code (real algorithms!) '
                          'using <strong>MAIN</strong>, a reusable <strong>🧩 F1 Function</strong>, <strong>🔁 '
                          'Loop multipliers</strong>, and <strong>👁️ IF Sensors</strong>! Beat Par for '
                          '<strong>⭐⭐⭐</strong>!</p>\n'
                          '    <div class="card-head" style="margin-bottom:6px">\n'
                          '      <h3 id="maze-lvl-title" style="color:var(--pink-dark);margin:0"></h3>\n'
                          '      <div style="display:flex;gap:6px;flex-wrap:wrap">\n'
                          '        <button class="mini-btn" type="button" id="maze-speed-btn">🐇 '
                          'Normal</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-edit-btn">🛠️ Maze '
                          'Maker</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-prev">⬅️ Prev</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-next">Next ➡️</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <p id="maze-par" '
                          'style="text-align:center;font-weight:bold;color:var(--blue-dark);margin-bottom:8px"></p>\n'
                          '    <div id="maze-edit-bar" class="maze-edit-bar" hidden>\n'
                          '      <div class="game-controls" style="margin-bottom:6px">\n'
                          '        <button class="game-pill active" type="button" data-etile="#">🧱 '
                          'Wall</button>\n'
                          '        <button class="game-pill" type="button" data-etile="L">🌋 Lava</button>\n'
                          '        <button class="game-pill" type="button" data-etile="D">💎 '
                          'Diamond</button>\n'
                          '        <button class="game-pill" type="button" data-etile="K">🗝️ Key</button>\n'
                          '        <button class="game-pill" type="button" data-etile="G">🔒 Door</button>\n'
                          '        <button class="game-pill" type="button" data-etile="P">🟣 Portal</button>\n'
                          '        <button class="game-pill" type="button" data-etile="I">🧊 Ice</button>\n'
                          '        <button class="game-pill" type="button" data-etile="START">🤖 '
                          'Start</button>\n'
                          '        <button class="game-pill" type="button" data-etile=".">🧽 Floor</button>\n'
                          '      </div>\n'
                          '      <div class="game-controls" style="margin-bottom:0">\n'
                          '        <select id="maze-slot" class="mini-select" aria-label="Maze slot">\n'
                          '          <option value="1">Maze Slot 1</option>\n'
                          '          <option value="2">Maze Slot 2</option>\n'
                          '          <option value="3">Maze Slot 3</option>\n'
                          '        </select>\n'
                          '        <button class="mini-btn" type="button" id="maze-slot-save">📥 '
                          'Save</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-slot-load">📤 '
                          'Load</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-share">📋 Copy '
                          'Code</button>\n'
                          '        <button class="mini-btn" type="button" id="maze-import">📥 Paste '
                          'Code</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="maze-grid" class="maze-grid"></div>\n'
                          '    <div class="game-controls" style="margin-top:10px">\n'
                          '      <button class="game-pill" type="button" data-rcmd="F">⬆️ Forward</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="L">↩️ Left</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="R">↪️ Right</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="F1">🧩 Call F1</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="2F1">🔁 2×F1</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="3F1">🔁 3×F1</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="4F1">🔁 4×F1</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="IBR">👁️ IF '
                          'Blocked→R</button>\n'
                          '      <button class="game-pill" type="button" data-rcmd="IBL">👁️ IF '
                          'Blocked→L</button>\n'
                          '    </div>\n'
                          '    <div class="code-track-wrap">\n'
                          '      <div class="code-track-label">▶️ MAIN Program (click box to target · click '
                          'any chip to remove):</div>\n'
                          '      <div id="maze-main-track" class="code-track active-track"></div>\n'
                          '      <div class="code-track-label">🧩 F1 Function (reusable routine called by F1 '
                          '/ 2×F1 / 3×F1 / 4×F1):</div>\n'
                          '      <div id="maze-f1-track" class="code-track"></div>\n'
                          '    </div>\n'
                          '    <div class="game-controls" style="margin-top:10px">\n'
                          '      <button class="surprise-btn" type="button" id="maze-run">▶️ Run!</button>\n'
                          '      <button class="mini-btn" type="button" id="maze-step">👣 Step '
                          '(Debug)</button>\n'
                          '      <button class="mini-btn" type="button" id="maze-reset-bot">🔄 Reset '
                          'Bot</button>\n'
                          '      <button class="mini-btn" type="button" id="maze-clear">🧹 Clear '
                          'Track</button>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="maze-status" aria-live="polite" '
                          'style="text-align:center;margin-top:8px"></div>\n'
                          '    <script src="../../assets/robot-maze.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'game-of-life',
  'emoji': '🦠',
  'title': "Conway's Game of Life",
  'category': 'builders',
  'tags': 'conway game of life cellular automata glider gun math coding simulation emergence patterns',
  'intro_emoji': '🦠',
  'intro_title': 'Four tiny math rules that create living digital creatures!',
  'facts': ['🧬 Invented by British mathematician John Horton Conway in 1970, the Game of Life is a '
            "'zero-player game' — you set up the starting pixels, hit Play, and watch math bring them to "
            'life!',
            '📏 The entire universe runs on just 4 simple rules: a live cell with 2 or 3 neighbours survives; '
            'fewer than 2 dies of loneliness; more than 3 dies of overcrowding; an empty square with EXACTLY '
            '3 live neighbours comes alive!',
            "✈️ One of the most famous discoveries is the 'Glider' — a 5-pixel shape that crawls diagonally "
            'across the grid forever like a tiny digital insect!',
            "🔫 In 1970, programmer Bill Gosper won a $50 prize from Conway by inventing the 'Gosper Glider "
            "Gun' — a flickering pixel factory that fires an infinite stream of gliders forever!",
            "💻 Mind-blowing fact: Conway's Game of Life is 'Turing Complete' — computer scientists have "
            'actually built working digital clocks, logic gates, and even a copy of the Game of Life running '
            'INSIDE the Game of Life!',
            '🌋 Tiny starting shapes that explode into chaotic life for thousands of generations before '
            "settling down are called 'Methuselahs' — the 5-pixel 'R-pentomino' runs for 1,103 generations!",
            "🔄 Some patterns called 'Oscillators' (like the 48-cell Pulsar) pulse back and forth in hypnotic "
            'repeating rhythms forever!',
            "🧊 'Still Lifes' (like a 2×2 Block or a Beehive) are pixel shapes where every cell has 2 or 3 "
            'neighbours, so they stay frozen peacefully forever!',
            "🧠 Scientists call this 'Emergence': when super-simple local rules combine to create "
            'astonishingly complex, lifelike behaviour — just like ant colonies, bird flocks, and real brain '
            'neurons!',
            '🎲 John Conway originally tested patterns by hand on a giant Go board using black and white '
            'stones before computers were fast enough to animate them!'],
  'reveals': [("Why did Conway call it 'Life'?",
               'Because the pixel rules mimic real ecosystems: isolated cells die out, overcrowded cells run '
               'out of resources, and balanced neighbourhoods grow and reproduce!'),
              ('What happens when two Gliders collide?',
               'Depending on the exact angle and timing, they can vanish completely, fuse into a solid 2×2 '
               'block, or even act like a real computer logic gate!'),
              ("What is a 'Spaceship' in the Game of Life?",
               'Any finite pattern that shifts itself across the grid and returns to its exact same shape a '
               'few generations later — like the Glider or Lightweight Spaceship (LWSS)!'),
              ('Why does our grid wrap around the edges?',
               "Wrapping left-to-right and top-to-bottom turns the flat rectangle into a 'torus' (a giant "
               'donut shape!) so gliders zoom cleanly off one side and reappear on the other!'),
              ('Can you invent your own pattern?',
               "YES! Click '🧹 Clear', paint 6–10 random pixels in the middle, and hit ▶️ Play — you might "
               'discover a brand-new oscillator or miniature explosion!')],
  'deep_dive': [('Universal Computation from 4 Rules',
                 'Because Glider streams can collide to build AND, OR, and NOT gates (just like Minecraft '
                 'Redstone!), any algorithm a modern laptop can run could theoretically be computed by '
                 'colliding gliders on a giant Conway grid!'),
                ('The Halting Problem in Life',
                 'Mathematicians proved there is NO shortcut formula that can predict whether an arbitrary '
                 'starting pattern will eventually die out or grow forever — you literally have to run the '
                 'simulation to find out!')],
  'custom_game': {'html': '<section class="card">\n'
                          "    <h2>🦠 Interactive Conway's Game of Life</h2>\n"
                          '    <p style="margin-bottom:10px">Click or drag on the grid to paint living cells '
                          '— or load the famous <strong>🔫 Gosper Glider Gun</strong> and hit <strong>▶️ '
                          'Play!</strong> Reach Generation 30 for a ⭐ star!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="gol-play">▶️ Play</button>\n'
                          '      <button class="mini-btn" type="button" id="gol-step">👣 Step</button>\n'
                          '      <button class="mini-btn" type="button" id="gol-rand">🎲 Random '
                          'Soup</button>\n'
                          '      <button class="mini-btn" type="button" id="gol-clear">🧹 Clear</button>\n'
                          '      <label style="font-weight:bold;font-size:0.9rem">⚡ Speed: <input '
                          'id="gol-speed" type="range" min="40" max="270" value="180" '
                          'style="width:95px"></label>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" type="button" data-gol="gun">🔫 Glider '
                          'Gun</button>\n'
                          '      <button class="game-pill" type="button" data-gol="glider">✈️ '
                          'Glider</button>\n'
                          '      <button class="game-pill" type="button" data-gol="spaceship">🚀 '
                          'Spaceship</button>\n'
                          '      <button class="game-pill" type="button" data-gol="pulsar">💥 '
                          'Pulsar</button>\n'
                          '    </div>\n'
                          '    <div style="text-align:center;margin:8px 0">\n'
                          '      <canvas id="gol-canvas" style="max-width:100%;border:3px solid '
                          'var(--green);border-radius:14px;cursor:crosshair;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="gol-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/game-of-life.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'bridge-builder',
  'emoji': '🌉',
  'title': 'Bridge Builder Physics Lab',
  'category': 'builders',
  'tags': 'bridge engineering truss triangles physics forces tension compression lego architecture building',
  'intro_emoji': '🏗️',
  'intro_title': 'Why Triangles Are the Strongest Shape on Earth!',
  'facts': ['🔺 A triangle is the ONLY simple polygon that CANNOT change its shape without bending or '
            "breaking one of its sides — that's why bridges, cranes, and the Eiffel Tower are packed with "
            'triangles!',
            '🟦 A rectangle or square collapses sideways into a diamond when pushed from the corner — adding '
            'just ONE diagonal brace turns it into two rock-solid triangles!',
            '↔️ Every beam in a bridge experiences either TENSION (being pulled/stretched apart) or '
            'COMPRESSION (being squeezed together)!',
            '🌉 A Warren Truss uses a row of equilateral triangles that alternate up and down, spreading '
            'heavy truck weight evenly all the way to the solid cliffs on both ends!',
            '🏛️ Ancient Roman stone arch bridges work almost purely in compression — the keystone at the '
            'very top locks all the stones tighter the heavier the load gets!',
            '🕷️ Suspension bridges like the Golden Gate Bridge hang their road deck from giant steel cables '
            'that are stretched under colossal tension!',
            "⚙️ Real structural engineers use a 'Factor of Safety' — they build bridges strong enough to "
            'hold 3 to 5 times the heaviest traffic that will ever cross them!',
            '💨 Wind can be even trickier than weight: engineers test bridge models in wind tunnels so gusts '
            "can't make the deck bounce in rhythm (resonance)!",
            '🧱 LEGO Technic builders use the exact same triangle bracing rules — a flat beam bends easily, '
            'while a triangulated truss stays rigid!',
            '🪨 The two red anchor dots on the cliffs are called ABUTMENTS — they transfer the entire weight '
            'of the bridge and truck safely into solid bedrock!'],
  'reveals': [('Why does a flat road with no supports snap in our simulator?',
               'Because downward weight in the middle pulls the middle joints down, creating huge sideways '
               'stretching force on the flat beams with nothing above to redirect that load to the cliffs!'),
              ('What does green, yellow, and red mean when the truck crosses?',
               "It's a live stress map! Green means low stress, yellow means the beam is working hard, and "
               "red means it's right at its breaking point!"),
              ('Why is Steel more expensive than Wood/Road?',
               'Steel handles far more tension and compression before snapping, so smart engineers use Road '
               'only where the truck drives and Steel trusses where forces are highest!'),
              ("What is the world's longest suspension bridge?",
               'The 1915 Çanakkale Bridge in Türkiye, whose main central span stretches an astonishing 2,023 '
               'meters (over 1.25 miles) between two towers!'),
              ('How do engineers know if a bridge will hold before building it?',
               'They run computer physics simulations — just like the Verlet truss solver running right here '
               'in your browser!')],
  'deep_dive': [('Tension vs. Compression in a Truss',
                 'When a heavy truck rolls across the middle of a Warren Truss, the bottom road deck is '
                 'pulled outward in TENSION while the top horizontal beam is squeezed inward in COMPRESSION. '
                 'The diagonal braces alternate between tension and compression, channeling the downward '
                 'weight smoothly into the rocky cliff abutments!'),
                ('Why Triangles Are Statically Determinate',
                 "By Euclid's Side-Side-Side (SSS) theorem in geometry, once you fix the lengths of a "
                 "triangle's three sides, its three angles are mathematically locked forever. That geometric "
                 'theorem is literally the reason real steel bridges, radio towers, and spacecraft frames '
                 "don't fold up under gravity!")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🌉 Interactive Bridge Builder Physics Lab v2.0</h2>\n'
                          '    <p style="margin-bottom:10px">Tap two dots to connect beams! An unbraced flat '
                          'road will snap — add <strong>🪵 Wood</strong>, <strong>🏗️ Steel '
                          'Triangles</strong>, under-deck arches, or <strong>🔗 Tension Cables</strong>, then '
                          'hit <strong>🚚 Test Truck!</strong></p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-br-lvl="0">1️⃣ '
                          'Creek</button>\n'
                          '      <button class="game-pill" type="button" data-br-lvl="1">2️⃣ Gorge</button>\n'
                          '      <button class="game-pill" type="button" data-br-lvl="2">3️⃣ Center '
                          'Pier</button>\n'
                          '      <button class="game-pill" type="button" data-br-lvl="3">4️⃣ '
                          'Suspension</button>\n'
                          '      <button class="game-pill" type="button" data-br-lvl="4">5️⃣ Convoy '
                          'Boss</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill" type="button" data-br-mat="road">🛣️ Road '
                          '($25)</button>\n'
                          '      <button class="game-pill" type="button" data-br-mat="wood">🪵 Wood '
                          '($15)</button>\n'
                          '      <button class="game-pill active" type="button" data-br-mat="steel">🏗️ Steel '
                          '($35)</button>\n'
                          '      <button class="game-pill" type="button" data-br-mat="cable">🔗 Cable '
                          '($20)</button>\n'
                          '      <button class="game-pill" type="button" data-br-mat="erase">🗑️ '
                          'Erase</button>\n'
                          '    </div>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="surprise-btn" type="button" id="br-test">🚚 Test '
                          'Truck!</button>\n'
                          '      <button class="mini-btn" type="button" id="br-undo">↩️ Undo</button>\n'
                          '      <button class="mini-btn" type="button" id="br-hint">💡 Truss Hint</button>\n'
                          '      <button class="mini-btn" type="button" id="br-clear">🔄 Reset</button>\n'
                          '    </div>\n'
                          '    <div id="br-hud" class="periodic-detail" '
                          'style="text-align:center;margin-bottom:8px"></div>\n'
                          '    <div style="text-align:center;margin:6px 0">\n'
                          '      <canvas id="bridge-canvas" width="640" height="345" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:16px;cursor:pointer;touch-action:none"></canvas>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="br-status" style="text-align:center" '
                          'aria-live="polite"></div>\n'
                          '    <script src="../../assets/bridge-builder.js"></script>\n'
                          '  </section>',
                  'js': ''}},
 {'slug': 'ai-how-it-works',
  'emoji': '🧠',
  'title': 'AI',
  'category': 'builders',
  'tags': 'ai artificial intelligence machine learning neural networks history turing llm chatbot coding '
          'tech',
  'intro_emoji': '🤖',
  'intro_title': 'From 1950s Codebreakers to Modern Neural Networks!',
  'facts': ["🕰️ In 1950, British mathematician Alan Turing asked 'Can machines think?' and invented the "
            'famous Turing Test to see if a computer could hold a convincing conversation!',
            "🎓 The name 'Artificial Intelligence' was officially invented in 1956 at a summer workshop at "
            'Dartmouth College where scientists dreamed of teaching computers to solve puzzles and learn!',
            "♟️ In 1997, IBM's supercomputer Deep Blue became the first AI to beat a reigning world chess "
            'champion (Garry Kasparov) by evaluating 200 million board positions every second!',
            "⚫⚪ In 2016, Google DeepMind's AlphaGo shocked the world by defeating Go champion Lee Sedol — Go "
            'has more possible board positions than there are atoms in the observable universe!',
            "⚡ In 2017, researchers invented the 'Transformer' architecture (the 'T' in GPT!), which lets AI "
            'look at all the words in a sentence at once using a math trick called Attention!',
            "🔢 Modern AI doesn't read words like humans do — it chops text into tiny chunks called TOKENS "
            'and converts every token into a list of numbers!',
            "🧠 Inside an AI is a 'Neural Network' made of billions of adjustable number dials called WEIGHTS "
            '— during training, the AI tweaks those dials millions of times to get better at spotting '
            'patterns!',
            '🎲 When a chatbot answers a question, it is actually predicting the most likely NEXT TOKEN one '
            'piece at a time — super fast, based on patterns from its training data!',
            "🤔 Because AI predicts likely patterns rather than truly 'knowing' facts like a human, it can "
            'sometimes invent confident-sounding mistakes called HALLUCINATIONS — always double-check '
            'important facts!',
            '🤝 AI has no feelings, consciousness, or personal goals — it is a powerful math tool built by '
            'humans to help with science, medicine, coding, translation, and creativity!'],
  'reveals': [("Does AI actually 'think' or have feelings like a human?",
               'No! Even though modern AI can write stories and answer tricky questions, underneath it is '
               'doing lightning-fast matrix multiplication and probability math — it has zero feelings or '
               'awareness.'),
              ("How does an AI learn during 'training'?",
               'Just like practicing free throws! The AI makes a guess, compares its guess to the right '
               'answer, measures the error, and nudges its internal number weights slightly so it does '
               'better next time — billions of times!'),
              ("What is 'Temperature' in an AI language model?",
               "Temperature controls how adventurous the AI's word choices are: low temperature always picks "
               'the safest, most predictable next word; high temperature lets rarer, wilder, more creative '
               'words win!'),
              ('Why did early 1960s–1980s AI struggle with recognizing a cat in a photo?',
               "Because early 'rule-based' AI tried to hand-code rules like 'pointy ears + whiskers = cat'. "
               'Modern Machine Learning instead shows a neural network thousands of cat photos and lets it '
               'discover the visual patterns itself!'),
              ('How is AI helping real scientists today?',
               'AI models like AlphaFold predicted the 3D shapes of over 200 million proteins in a single '
               'year — a puzzle that used to take biologists months or years for just ONE protein!')],
  'deep_dive': [('Gradient Descent: Walking Downhill in a Billion Dimensions',
                 'Imagine being blindfolded on a foggy mountain and wanting to reach the lowest valley (the '
                 'lowest error). You feel which way the ground slopes under your feet and take a step '
                 'downhill. Neural networks do the exact same calculus trick — called Backpropagation & '
                 'Gradient Descent — across billions of weights at once!'),
                ('Attention & Transformers: Why Context Matters',
                 "In the sentence 'The bat flew out of the cave' vs. 'He swung the baseball bat', the word "
                 "'bat' means two totally different things! A Transformer's Self-Attention mechanism "
                 "calculates math links between 'bat' and surrounding words ('flew'/'cave' vs. "
                 "'swung'/'baseball') so the AI understands the exact meaning in context.")],
  'custom_game': {'html': '<section class="card">\n'
                          '    <h2>🧠 Interactive AI Lab v2.0 (Neural Net, LLM, Vision AI &amp; '
                          'Fact-Checker!)</h2>\n'
                          '    <p style="margin-bottom:10px">Explore 4 real AI superpowers offline: watch '
                          'synapses grow on a live <strong>Neural Net</strong>, generate multi-word stories '
                          '+ <strong>Tokens</strong>, train a <strong>7×7 Vision AI</strong>, and catch '
                          '<strong>AI Hallucinations</strong>!</p>\n'
                          '    <div class="game-controls">\n'
                          '      <button class="game-pill active" type="button" data-ai-tab="train">🧠 Neural '
                          'Net</button>\n'
                          '      <button class="game-pill" type="button" data-ai-tab="llm">💬 LLM &amp; '
                          'Tokens</button>\n'
                          '      <button class="game-pill" type="button" data-ai-tab="vision">👁️ Vision '
                          'AI</button>\n'
                          '      <button class="game-pill" type="button" data-ai-tab="hallu">🕵️ '
                          'Hallucinations</button>\n'
                          '    </div>\n'
                          '    <div id="ai-tab-train">\n'
                          '      <div class="game-controls" id="ai-feat-btns"></div>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="ai-net-canvas" width="540" height="210" '
                          'style="max-width:100%;border:3px solid '
                          'var(--blue);border-radius:14px;background:#0f172a"></canvas>\n'
                          '      </div>\n'
                          '      <div class="fact" id="ai-train-out" '
                          'style="text-align:center;font-weight:bold"></div>\n'
                          '      <div class="game-controls" style="margin-top:8px">\n'
                          '        <button class="surprise-btn" type="button" id="ai-train-rocket">🚀 Train '
                          'Rocket</button>\n'
                          '        <button class="surprise-btn" type="button" id="ai-train-dino">🦖 Train '
                          'Dinosaur</button>\n'
                          '        <button class="mini-btn" type="button" id="ai-train-mystery">🧪 Mystery '
                          'Test</button>\n'
                          '        <button class="mini-btn" type="button" id="ai-train-reset">🧹 '
                          'Reset</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="ai-tab-llm" hidden>\n'
                          '      <div class="game-controls">\n'
                          '        <select id="ai-llm-prompt" class="mini-select" aria-label="Story '
                          'prompt">\n'
                          '          <option value="space">🚀 Space Adventure</option>\n'
                          '          <option value="minecraft">⛏️ Underground Mine</option>\n'
                          '        </select>\n'
                          '        <label style="font-weight:bold;font-size:0.9rem">🌡️ Temp: <span '
                          'id="ai-llm-temp-out">Predictable (0.2)</span>\n'
                          '          <input id="ai-llm-temp" type="range" min="1" max="3" step="1" value="1" '
                          'style="width:85px">\n'
                          '        </label>\n'
                          '        <button class="surprise-btn" type="button" id="ai-llm-roll">🎲 Auto-Roll '
                          'Token</button>\n'
                          '        <button class="mini-btn" type="button" id="ai-llm-reset">🔄 '
                          'Reset</button>\n'
                          '      </div>\n'
                          '      <div class="fact" id="ai-llm-sentence" '
                          'style="text-align:center;font-size:1.12rem"></div>\n'
                          '      <div class="game-controls" id="ai-llm-choices" '
                          'style="margin-top:8px"></div>\n'
                          '      <hr class="soft-hr">\n'
                          '      <div '
                          'style="font-weight:bold;font-size:0.92rem;text-align:center;margin-bottom:6px">🔢 '
                          'Live Tokenizer — See how AI chops text into chunks:</div>\n'
                          '      <input id="ai-tok-input" class="timer-quest" type="text" value="Astronauts '
                          'build extraordinary spaceships!" aria-label="Text to tokenize" '
                          'style="margin-bottom:8px">\n'
                          '      <div id="ai-tok-output" style="text-align:center"></div>\n'
                          '    </div>\n'
                          '    <div id="ai-tab-vision" hidden>\n'
                          '      <div style="text-align:center;margin:6px 0">\n'
                          '        <canvas id="ai-vis-canvas" width="210" height="210" style="border:3px '
                          'solid '
                          'var(--purple);border-radius:14px;cursor:crosshair;touch-action:none"></canvas>\n'
                          '      </div>\n'
                          '      <div class="fact" id="ai-vis-out" '
                          'style="text-align:center;font-weight:bold"></div>\n'
                          '      <div class="game-controls" style="margin-top:8px">\n'
                          '        <button class="game-pill" type="button" data-vis-train="O">⭕ Train '
                          'O</button>\n'
                          '        <button class="game-pill" type="button" data-vis-train="X">❌ Train '
                          'X</button>\n'
                          '        <button class="game-pill" type="button" data-vis-train="P">➕ Train '
                          '+</button>\n'
                          '        <button class="mini-btn" type="button" id="ai-vis-heat">👁️ Brain '
                          'Map</button>\n'
                          '        <button class="mini-btn" type="button" id="ai-vis-clear">🧹 '
                          'Clear</button>\n'
                          '      </div>\n'
                          '    </div>\n'
                          '    <div id="ai-tab-hallu" hidden>\n'
                          '      <div id="ai-hallu-box"></div>\n'
                          '    </div>\n'
                          '    <div class="quiz-score" id="ai-status" '
                          'style="text-align:center;margin-top:8px" aria-live="polite"></div>\n'
                          '    <script src="../../assets/ai-trainer-lab.js"></script>\n'
                          '  </section>',
                  'js': ''}}]
